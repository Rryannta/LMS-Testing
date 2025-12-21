import { redirect } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ locals }) => {
  const { session, user } = await locals.safeGetSession();
  if (!session || !user) throw redirect(303, "/login");

  // 1. Ambil data profil siswa untuk tahu kelasnya
  const { data: profile } = await locals.supabase
    .from("profiles")
    .select("class_id")
    .eq("id", user.id)
    .single();

  // 2. Ambil kuis yang tersedia untuk kelas tersebut
  // Kita juga join dengan quiz_attempts untuk tahu apakah sudah dikerjakan
  const { data: quizzes } = await locals.supabase
    .from("quizzes")
    .select(
      `
            *,
            profiles:teacher_id (full_name),
            quiz_attempts (score)
        `
    )
    .eq("class_id", profile?.class_id)
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  return { quizzes: quizzes ?? [] };
};
