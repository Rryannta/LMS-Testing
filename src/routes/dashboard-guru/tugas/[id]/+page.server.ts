import { error, redirect, fail } from "@sveltejs/kit";
import type { PageServerLoad, Actions } from "./$types";

export const load: PageServerLoad = async ({ params, locals }) => {
  const { session } = await locals.safeGetSession();
  if (!session) throw redirect(303, "/login");

  // 1. Ambil detail tugas
  const { data: assignment } = await locals.supabase
    .from("assignments")
    .select("*, classes(name)")
    .eq("id", params.id)
    .single();

  // 2. Ambil semua siswa yang sudah mengumpulkan
  const { data: submissions } = await locals.supabase
    .from("submissions")
    .select("*, profiles(full_name, nisn_nip)")
    .eq("assignment_id", params.id);

  return {
    assignment,
    submissions: submissions ?? [],
    project_id: "ncfsszqdxmanpfjripon",
  };
};

export const actions: Actions = {
  giveGrade: async ({ request, locals }) => {
    const formData = await request.formData();
    const submissionId = formData.get("submissionId");
    const grade = formData.get("grade");

    const { error: err } = await locals.supabase
      .from("submissions")
      .update({ grade: parseInt(grade as string) })
      .eq("id", submissionId);

    if (err) return fail(400, { message: err.message });
    return { success: true };
  },
};
