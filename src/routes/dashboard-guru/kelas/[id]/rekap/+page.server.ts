import { error, redirect } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ params, locals }) => {
  const { session } = await locals.safeGetSession();
  if (!session) throw redirect(303, "/login");

  const classId = params.id;

  // 1. Ambil info kelas
  const { data: classInfo } = await locals.supabase
    .from("classes")
    .select("*")
    .eq("id", classId)
    .single();

  // 2. Ambil semua siswa di kelas ini
  const { data: students } = await locals.supabase
    .from("profiles")
    .select("id, full_name, nisn_nip")
    .eq("class_id", classId)
    .eq("role", "siswa")
    .order("full_name");

  // 3. Ambil semua tugas & kuis di kelas ini
  const { data: assignments } = await locals.supabase
    .from("assignments")
    .select("id, title")
    .eq("class_id", classId)
    .order("id");

  const { data: quizzes } = await locals.supabase
    .from("quizzes")
    .select("id, title")
    .eq("class_id", classId)
    .order("id");

  // 4. Ambil semua nilai (Tugas dari 'submissions', Kuis dari 'quiz_attempts')
  const { data: submissions } = await locals.supabase
    .from("submissions")
    .select("assignment_id, student_id, grade")
    .in("assignment_id", assignments?.map((a) => a.id) ?? []);

  const { data: quizAttempts } = await locals.supabase
    .from("quiz_attempts")
    .select("quiz_id, student_id, score")
    .in("quiz_id", quizzes?.map((q) => q.id) ?? []);

  return {
    classInfo,
    students: students ?? [],
    assignments: assignments ?? [],
    quizzes: quizzes ?? [],
    submissions: submissions ?? [],
    quizAttempts: quizAttempts ?? [],
  };
};
