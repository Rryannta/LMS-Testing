import { redirect } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ locals }) => {
  const { session, user } = await locals.safeGetSession();
  if (!session || !user) throw redirect(303, "/login");

  // 1. Ambil info kelas siswa
  const { data: profile } = await locals.supabase
    .from("profiles")
    .select("class_id, classes(name)")
    .eq("id", user.id)
    .single();

  // 2. Ambil pengumuman yang ditujukan untuk kelas siswa tersebut
  const { data: announcements } = await locals.supabase
    .from("announcements")
    .select(
      `
            *,
            profiles:teacher_id (full_name)
        `
    )
    .eq("class_id", profile?.class_id)
    .order("created_at", { ascending: false });

  return {
    profile,
    announcements: announcements ?? [],
  };
};
