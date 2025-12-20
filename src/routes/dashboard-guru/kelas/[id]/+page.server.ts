import { error, redirect, fail } from "@sveltejs/kit";
import type { PageServerLoad, Actions } from "./$types";

export const load: PageServerLoad = async ({ params, locals }) => {
  const { session, user } = await locals.safeGetSession();
  if (!session || !user) throw redirect(303, "/login");

  const classId = params.id;

  // 1. Ambil info kelas
  const { data: classInfo } = await locals.supabase
    .from("classes")
    .select("*")
    .eq("id", classId)
    .single();

  // 2. Ambil daftar siswa di kelas tersebut
  const { data: students } = await locals.supabase
    .from("profiles")
    .select("full_name, nisn_nip")
    .eq("class_id", classId)
    .eq("role", "siswa");

  // 3. Ambil daftar tugas dengan jumlah pengumpulan
  const { data: assignments, error: assignError } = await locals.supabase
    .from("assignments")
    .select(
      `
        *,
        submissions(count)
    `
    )
    .eq("class_id", classId)
    .order("id", { ascending: false });

  if (assignError) console.error("Error ambil tugas:", assignError.message);

  // 4. Ambil nama mata pelajaran yang diklaim guru untuk kelas ini
  const { data: mapping } = await locals.supabase
    .from("class_teacher_mapping")
    .select("subject_name")
    .eq("class_id", classId)
    .eq("teacher_id", user.id)
    .single();

  return {
    classInfo,
    students,
    assignments: assignments ?? [],
    project_id: "ncfsszqdxmanpfjripon",
    subject_name: mapping?.subject_name ?? "Umum",
  };
};

export const actions: Actions = {
  createAssignment: async ({ request, params, locals }) => {
    const { user } = await locals.safeGetSession();
    if (!user) return fail(401);

    const formData = await request.formData();
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const dueDate = formData.get("dueDate") as string;
    const file = formData.get("assignmentFile") as File;

    if (!title || !description) {
      return fail(400, { message: "Judul dan deskripsi harus diisi" });
    }

    // --- SOLUSI NOMOR 3: AMBIL MAPEL LANGSUNG DI SERVER ---
    const { data: mapping } = await locals.supabase
      .from("teacher_mappings")
      .select("subject_name")
      .eq("class_id", params.id)
      .eq("teacher_id", user.id)
      .single();

    console.log("DATA DITEMUKAN:", mapping);
    // -----------------------------------------------------

    let uploadedPath = null;

    // 1. Proses Upload File jika ada
    if (file && file.size > 0) {
      const fileExt = file.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random()
        .toString(36)
        .substring(2, 7)}.${fileExt}`;
      const path = `teacher-files/${fileName}`;

      const { data: uploadData, error: uploadError } =
        await locals.supabase.storage.from("assignments").upload(path, file);

      if (uploadError) {
        return fail(400, {
          message: "Gagal upload file: " + uploadError.message,
        });
      }
      uploadedPath = uploadData.path;
    }

    // 2. Simpan ke Database dengan subject_name dari mapping
    const { error: insertError } = await locals.supabase
      .from("assignments")
      .insert({
        teacher_id: user.id,
        class_id: parseInt(params.id),
        title,
        description,
        subject_name: mapping?.subject_name ?? "Umum", // Menggunakan data mapping
        file_path: uploadedPath,
        due_date: dueDate || null,
      });

    if (insertError) {
      return fail(400, {
        message: "Gagal simpan ke database: " + insertError.message,
      });
    }

    return { success: true };
  },

  deleteAssignment: async ({ request, locals }) => {
    const { session } = await locals.safeGetSession();
    if (!session) return fail(401);

    const formData = await request.formData();
    const id = formData.get("id");

    if (!id) return fail(400, { message: "ID tugas tidak ditemukan" });

    const { error } = await locals.supabase
      .from("assignments")
      .delete()
      .eq("id", id);

    if (error)
      return fail(400, { message: "Gagal menghapus: " + error.message });

    return { success: true };
  },

  createAnnouncement: async ({ request, params, locals }) => {
    const { user } = await locals.safeGetSession();
    const formData = await request.formData();

    const title = formData.get("title") as string;
    const content = formData.get("content") as string;
    const is_urgent = formData.get("is_urgent") === "on";

    const { error } = await locals.supabase.from("announcements").insert({
      teacher_id: user?.id,
      class_id: parseInt(params.id),
      title,
      content,
      is_urgent,
    });

    if (error) return fail(400, { message: "Gagal posting: " + error.message });
    return { success: true };
  },
};
