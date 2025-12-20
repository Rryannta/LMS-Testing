import { redirect } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ locals }) => {
  const { session, user } = await locals.safeGetSession();
  if (!session || !user) throw redirect(303, "/login");

  // 1. Ambil profil untuk class_id
  const { data: profile } = await locals.supabase
    .from("profiles")
    .select("class_id")
    .eq("id", user.id)
    .single();

  // 2. Ambil tugas sekaligus status pengumpulan milik user ini
  const { data: assignments } = await locals.supabase
    .from("assignments")
    .select(
      `
            *,
            profiles(full_name),
            submissions!left(*) 
        `
    )
    .eq("class_id", profile?.class_id)
    .eq("submissions.student_id", user.id) // Hanya ambil submission milik user ini
    .order("id", { ascending: false });

  return {
    assignments: assignments ?? [],
    project_id: "ncfsszqdxmanpfjripon",
  };
};
