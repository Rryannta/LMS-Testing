import { redirect, error, fail } from "@sveltejs/kit";
import type { PageServerLoad, Actions } from "./$types";

export const load: PageServerLoad = async ({ params, locals }) => {
  const { session, user } = await locals.safeGetSession();
  if (!session || !user) throw redirect(303, "/login");

  // 1. Ambil data kuis dan soal-soalnya
  const { data: quiz } = await locals.supabase
    .from("quizzes")
    .select(`*, quiz_questions (*)`)
    .eq("id", params.id)
    .eq("is_active", true)
    .single();

  if (!quiz) throw error(404, "Kuis tidak ditemukan atau belum dipublikasikan");

  // 2. Cek apakah sudah pernah mengerjakan
  const { data: attempt } = await locals.supabase
    .from("quiz_attempts")
    .select("*")
    .eq("quiz_id", params.id)
    .eq("student_id", user.id)
    .single();

  if (attempt) throw redirect(303, "/dashboard-siswa/kuis");

  return { quiz };
};

export const actions: Actions = {
  submitKuis: async ({ request, params, locals }) => {
    const { user } = await locals.safeGetSession();
    const formData = await request.formData();

    // 1. Ambil data kuis dan soal untuk kunci jawaban
    const { data: quiz } = await locals.supabase
      .from("quizzes")
      .select(`*, quiz_questions (*)`)
      .eq("id", params.id)
      .single();

    const questions = quiz?.quiz_questions || [];
    let correctAnswers = 0;

    // 2. Loop soal dan bandingkan jawaban
    questions.forEach((q: any) => {
      const userAnswer = formData.get(`question-${q.id}`);

      // TELITI DISINI: Pastikan membandingkan dengan 'correct_option'
      // dan gunakan .toUpperCase() untuk menghindari error beda huruf besar/kecil
      if (
        userAnswer &&
        userAnswer.toString().toUpperCase() === q.correct_option.toUpperCase()
      ) {
        correctAnswers++;
      }
    });

    // 3. Hitung skor (Skala 0-100)
    const totalQuestions = questions.length;
    const score =
      totalQuestions > 0
        ? Math.round((correctAnswers / totalQuestions) * 100)
        : 0;

    // 4. Simpan ke database
    const { error: insertError } = await locals.supabase
      .from("quiz_attempts")
      .insert({
        quiz_id: parseInt(params.id),
        student_id: user?.id,
        score: score,
      });

    if (insertError) {
      console.error("Gagal simpan skor:", insertError.message);
      return fail(400, { message: insertError.message });
    }

    throw redirect(303, "/dashboard-siswa/kuis");
  },
};
