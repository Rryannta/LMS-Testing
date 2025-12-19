import { error, redirect, fail } from "@sveltejs/kit";
import type { PageServerLoad, Actions } from "./$types";

export const load: PageServerLoad = async ({ params, locals }) => {
  const { session, user } = await locals.safeGetSession();

  // Pastikan user ada, jika tidak arahkan ke login
  if (!session || !user) throw redirect(303, "/login");

  // 1. Ambil detail tugas
  const { data: assignment } = await locals.supabase
    .from("assignments")
    .select("*, profiles(full_name)")
    .eq("id", params.id)
    .single();

  // 2. Cek apakah siswa ini sudah pernah mengumpulkan tugas ini
  // Tambahkan pengecekan eksplisit user.id agar tidak merah
  const { data: submission } = await locals.supabase
    .from("submissions")
    .select("*")
    .eq("assignment_id", params.id)
    .eq("student_id", user.id) // Sekarang harusnya sudah tidak merah
    .maybeSingle(); // Gunakan maybeSingle agar tidak error jika belum ada data

  return {
    assignment,
    submission,
    project_id: "ncfsszqdxmanpfjripon",
  };
};

export const actions: Actions = {
  submitTask: async ({ request, params, locals }) => {
    const { user } = await locals.safeGetSession();
    const formData = await request.formData();
    const file = formData.get("submissionFile") as File;

    if (!file || file.size === 0)
      return fail(400, { message: "File jawaban wajib diunggah" });

    // 1. Upload ke Storage (Folder student-submissions)
    const fileExt = file.name.split(".").pop();
    const fileName = `${user?.id}-${Date.now()}.${fileExt}`;
    const path = `student-submissions/${fileName}`;

    const { data: uploadData, error: uploadError } =
      await locals.supabase.storage.from("assignments").upload(path, file);

    if (uploadError) return fail(400, { message: uploadError.message });

    // 2. Simpan ke tabel submissions
    const { error: insertError } = await locals.supabase
      .from("submissions")
      .insert({
        assignment_id: parseInt(params.id),
        student_id: user?.id,
        file_path: uploadData.path,
        status: "Diserahkan",
      });

    if (insertError) return fail(400, { message: insertError.message });
    return { success: true };
  },
};
