import { error, redirect, fail } from "@sveltejs/kit";
import type { PageServerLoad, Actions } from "./$types";

export const load: PageServerLoad = async ({ params, locals }) => {
  const { session, user } = await locals.safeGetSession();
  if (!session) throw redirect(303, "/login");

  // 1. Ambil detail kuis
  const { data: quiz } = await locals.supabase
    .from("quizzes")
    .select("*, classes(name)")
    .eq("id", params.id)
    .single();

  if (!quiz) throw error(404, "Kuis tidak ditemukan");

  // 2. Ambil daftar soal yang sudah ada
  const { data: questions } = await locals.supabase
    .from("quiz_questions")
    .select("*")
    .eq("quiz_id", params.id)
    .order("id", { ascending: true });

  return { quiz, questions: questions ?? [] };
};

export const actions: Actions = {
  addQuestion: async ({ request, params, locals }) => {
    const formData = await request.formData();
    const question_text = formData.get("question_text") as string;
    const option_a = formData.get("option_a") as string;
    const option_b = formData.get("option_b") as string;
    const option_c = formData.get("option_c") as string;
    const option_d = formData.get("option_d") as string;
    const correct_option = formData.get("correct_option") as string;

    const { error } = await locals.supabase.from("quiz_questions").insert({
      quiz_id: parseInt(params.id),
      question_text,
      option_a,
      option_b,
      option_c,
      option_d,
      correct_option,
    });

    if (error)
      return fail(400, { message: "Gagal menambah soal: " + error.message });
    return { success: true };
  },

  deleteQuestion: async ({ request, locals }) => {
    const formData = await request.formData();
    const id = formData.get("id");
    await locals.supabase.from("quiz_questions").delete().eq("id", id);
    return { success: true };
  },

  togglePublish: async ({ params, locals }) => {
    // Ambil status saat ini dahulu
    const { data: quiz } = await locals.supabase
      .from("quizzes")
      .select("is_active")
      .eq("id", params.id)
      .single();

    // Balikkan statusnya
    const { error } = await locals.supabase
      .from("quizzes")
      .update({ is_active: !quiz?.is_active })
      .eq("id", params.id);

    return { success: true };
  },
};
