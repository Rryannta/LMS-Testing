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
    .from("teacher_mappings")
    .select("subject_name")
    .eq("class_id", classId)
    .eq("teacher_id", user.id)
    .single();

  // Tambahkan pengambilan data pengumuman agar Daftar Pengumuman tidak kosong
  const { data: announcements } = await locals.supabase
    .from("announcements")
    .select("*")
    .eq("class_id", classId) // Filter berdasarkan ID kelas saat ini
    .order("created_at", { ascending: false });

  const { data: quizzes } = await locals.supabase
    .from("quizzes")
    .select(
      `
        *,
        quiz_questions(count)
    `
    )
    .eq("class_id", classId)
    .order("created_at", { ascending: false });

  return {
    classInfo,
    students,
    assignments: assignments ?? [],
    announcements: announcements ?? [],
    quizzes: quizzes ?? [],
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
    const type = formData.get("type") as string; // 'all' atau nama mapel
    const link_url = formData.get("link_url") as string;
    const file = formData.get("announcementMedia") as File;

    let media_url = link_url || null;
    let media_type = link_url ? "link" : null;

    // 1. Logika Upload Media jika ada file (Max 50MB di Supabase)
    if (file && file.size > 0) {
      const fileExt = file.name.split(".").pop();
      const fileName = `announcement-${Date.now()}.${fileExt}`;
      const path = `announcements/${fileName}`;

      const { data: uploadData, error: uploadError } =
        await locals.supabase.storage
          .from("assignments") // Kita gunakan bucket yang sama agar praktis
          .upload(path, file);

      if (!uploadError) {
        // Ambil URL Publik
        const { data: urlData } = locals.supabase.storage
          .from("assignments")
          .getPublicUrl(path);

        media_url = urlData.publicUrl;
        media_type = file.type.startsWith("image/") ? "image" : "video";
      }
    }

    // 2. Simpan ke Database
    const { error } = await locals.supabase.from("announcements").insert({
      teacher_id: user?.id,
      class_id: parseInt(params.id),
      title,
      content,
      type,
      media_url,
      media_type,
    });

    if (error) return fail(400, { message: "Gagal: " + error.message });
    return { success: true };
  },

  // ACTION HAPUS PENGUMUMAN
  deleteAnnouncement: async ({ request, locals }) => {
    const { session } = await locals.safeGetSession();
    if (!session) return fail(401);

    const formData = await request.formData();
    const id = formData.get("id"); // Mengambil ID dari input hidden

    if (!id) return fail(400, { message: "ID pengumuman tidak ditemukan" });

    const { error } = await locals.supabase
      .from("announcements")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("Gagal hapus pengumuman:", error.message);
      return fail(400, { message: "Gagal menghapus: " + error.message });
    }

    return { success: true };
  },
};
