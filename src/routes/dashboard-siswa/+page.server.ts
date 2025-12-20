import { redirect } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ locals }) => {
  const { session, user } = await locals.safeGetSession();
  if (!session || !user) throw redirect(303, "/login");

  // 1. Ambil Profil & Nama Kelas untuk di Header
  const { data: profile } = await locals.supabase
    .from("profiles")
    .select("full_name, class_id, classes(name)")
    .eq("id", user.id)
    .single();

  // 2. Ambil daftar tugas, dikelompokkan berdasarkan Mapel
  // Note: Pastikan tabel assignments Anda punya kolom 'subject_name'
  const { data: subjects } = await locals.supabase
    .from("assignments")
    .select(
      `
            subject_name,
            teacher_id,
            profiles:teacher_id (full_name)
        `
    )
    .eq("class_id", profile?.class_id);

  // Menghilangkan duplikasi agar satu mapel hanya muncul satu card
  const uniqueSubjects = Array.from(
    new Map(subjects?.map((item) => [item.subject_name, item])).values()
  );

  return {
    profile,
    subjects: uniqueSubjects ?? [],
  };
};
