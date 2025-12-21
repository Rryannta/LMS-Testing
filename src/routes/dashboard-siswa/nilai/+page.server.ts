import { error } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ locals }) => {
  const { user } = await locals.safeGetSession();
  if (!user) throw error(401, "Unauthorized");

  // Ambil data nilai kuis milik siswa ini
  const { data: attempts } = await locals.supabase
    .from("quiz_attempts")
    .select(
      `
            score,
            completed_at,
            quizzes (title)
        `
    )
    .eq("student_id", user.id)
    .order("completed_at", { ascending: false });

  // Ambil info total kuis yang tersedia untuk menghitung progres
  const { count: totalQuizzes } = await locals.supabase
    .from("quizzes")
    .select("*", { count: "exact", head: true })
    .eq("is_active", true);

  return {
    attempts: attempts ?? [],
    totalQuizzes: totalQuizzes ?? 0,
  };
};
