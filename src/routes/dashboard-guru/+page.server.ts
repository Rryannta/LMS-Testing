import { redirect, fail } from "@sveltejs/kit";
import type { PageServerLoad, Actions } from "./$types";

export const load: PageServerLoad = async ({ locals }) => {
  const { session, user } = await locals.safeGetSession();
  if (!session || !user) throw redirect(303, "/login");

  const { data: profile } = await locals.supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "guru") throw redirect(303, "/dashboard-siswa");

  // Mengambil semua daftar kelas untuk dropdown
  const { data: allClasses } = await locals.supabase
    .from("classes")
    .select("*");

  // Mengambil data kelas yang sudah pernah diklaim oleh guru ini
  const { data: myMappings } = await locals.supabase
    .from("teacher_mappings")
    .select("*, classes(name)")
    .eq("teacher_id", user.id)

  return { profile, allClasses, myMappings };
};

export const actions: Actions = {
  claimClass: async ({ request, locals }) => {
    const { user } = await locals.safeGetSession();
    const formData = await request.formData();

    const classId = formData.get("classId");
    const subjectName = formData.get("subjectName") as string;

    if (!classId || !subjectName) {
      return fail(400, { message: "Kelas dan Mapel wajib diisi" });
    }

    // Simpan ke tabel teacher_mappings
    const { error } = await locals.supabase.from("teacher_mappings").insert({
      teacher_id: user?.id,
      class_id: parseInt(classId as string),
      subject_name: subjectName,
    });

    if (error) {
      return fail(400, { message: "Gagal klaim: " + error.message });
    }

    return { success: true };
  },

  
};
