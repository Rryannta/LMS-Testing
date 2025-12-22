import { redirect } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ locals }) => {
  const { session, user } = await locals.safeGetSession();
  if (!session || !user) throw redirect(303, "/login");

  // 1. Ambil Profil & Nama Kelas
  const { data: profile } = await locals.supabase
    .from("profiles")
    .select("full_name, avatar_url, class_id, classes(name)")
    .eq("id", user.id)
    .single();

  if (!profile?.class_id) {
    return { profile, subjects: [] };
  }

  // 2. Ambil Semua Tugas di Kelas Ini
  // Kita ambil ID tugas juga untuk dihitung
  const { data: assignments } = await locals.supabase
    .from("assignments")
    .select(
      `
        id,
        title,
        subject_name,
        due_date,
        teacher_id,
        profiles:teacher_id (full_name)
    `
    )
    .eq("class_id", profile.class_id)
    .order("created_at", { ascending: false });

  // 3. Kelompokkan Tugas per Mata Pelajaran & Hitung Statistik
  // Struktur: { "Matematika": { subject_name, teacher, taskCount, latestTask } }
  const subjectsMap = new Map();

  if (assignments) {
    for (const task of assignments) {
      if (!subjectsMap.has(task.subject_name)) {
        subjectsMap.set(task.subject_name, {
          subject_name: task.subject_name,
          teacher_id: task.teacher_id,
          profiles: task.profiles,
          task_count: 0,
          latest_task: null,
        });
      }

      const subject = subjectsMap.get(task.subject_name);
      subject.task_count += 1;

      // Simpan tugas terbaru untuk ditampilkan cuplikannya
      if (!subject.latest_task) {
        subject.latest_task = task.title;
      }
    }
  }

  const uniqueSubjects = Array.from(subjectsMap.values());

  return {
    profile,
    subjects: uniqueSubjects,
    user, // kirim user object untuk fallback avatar
  };
};
