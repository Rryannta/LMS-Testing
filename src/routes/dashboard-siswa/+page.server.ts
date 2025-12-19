import { redirect } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ locals }) => {
  const { session, user } = await locals.safeGetSession();
  if (!session || !user) throw redirect(303, "/login");

  // 1. Ambil profil siswa untuk tahu ID kelasnya
  const { data: profile } = await locals.supabase
    .from("profiles")
    .select("*, classes(name)")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "siswa") throw redirect(303, "/dashboard-guru");

  // 2. Ambil tugas khusus untuk kelas siswa ini
  const { data: assignments } = await locals.supabase
    .from("assignments")
    .select("*, profiles(full_name)") // Ambil nama guru pembuat tugas
    .eq("class_id", profile.class_id)
    .order("id", { ascending: false });

  return {
    profile,
    assignments: assignments ?? [],
    project_id: "ncfsszqdxmanpfjripon",
  };
};
