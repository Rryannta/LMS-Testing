import { error, redirect, fail } from "@sveltejs/kit";
import type { PageServerLoad, Actions } from "./$types";

export const load: PageServerLoad = async ({ params, locals }) => {
  const { session, user } = await locals.safeGetSession();
  if (!session) throw redirect(303, "/login");

  const classId = params.id;

  // 1. Ambil info kelas
  const { data: classInfo } = await locals.supabase
    .from("classes")
    .select("*")
    .eq("id", classId)
    .single();

  // 2. Ambil daftar siswa
  const { data: students } = await locals.supabase
    .from("profiles")
    .select("full_name, nisn_nip")
    .eq("class_id", classId)
    .eq("role", "siswa");

  // 3. Ambil daftar tugas yang sudah dibuat
  const { data: assignments, error: assignError } = await locals.supabase
    .from("assignments")
    .select("*")
    .eq("class_id", classId)
    .order("id", { ascending: false });

  if (assignError) console.error("Error ambil tugas:", assignError.message);

  return {
    classInfo,
    students,
    assignments: assignments ?? [],
    project_id: "ncfsszqdxmanpfjripon",
  };
};

export const actions: Actions = {
  createAssignment: async ({ request, params, locals }) => {
    const { user } = await locals.safeGetSession();
    const formData = await request.formData();

    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const dueDate = formData.get("dueDate") as string;
    const file = formData.get("assignmentFile") as File;
    let uploadedPath = null;

    if (!title || !description) {
      return fail(400, { message: "Judul dan deskripsi harus diisi" });
    }

    // 1. Upload ke Storage
    if (file && file.size > 0) {
      const fileExt = file.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random()
        .toString(36)
        .substring(2, 7)}.${fileExt}`;
      const path = `teacher-files/${fileName}`;

      const { data, error: uploadError } = await locals.supabase.storage
        .from("assignments")
        .upload(path, file);

      if (uploadError) {
        return fail(400, {
          message: "Gagal upload file: " + uploadError.message,
        });
      }
      uploadedPath = data.path;
    }

    // 2. Simpan ke Database
    const { error: insertError } = await locals.supabase
      .from("assignments")
      .insert({
        teacher_id: user?.id,
        class_id: parseInt(params.id),
        title,
        description,
        file_path: uploadedPath,
        due_date: dueDate || null,
      });

    if (insertError) {
      console.error("DATABASE INSERT ERROR:", insertError.message);
      return fail(400, {
        message: "Gagal simpan ke database: " + insertError.message,
      });
    }

    return { success: true };
  },
};
