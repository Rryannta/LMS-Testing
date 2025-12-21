import { redirect, fail } from "@sveltejs/kit";
import type { PageServerLoad, Actions } from "./$types";

export const load: PageServerLoad = async ({ url, locals }) => {
  const { session } = await locals.safeGetSession();
  if (!session) throw redirect(303, "/login");

  const class_id = url.searchParams.get("class_id");

  // Definisikan struktur data yang kita harapkan
  const { data: mapping } = await locals.supabase
    .from("teacher_mappings")
    .select(
      `
            subject_name,
            classes (
                name
            )
        `
    )
    .eq("class_id", class_id)
    .single();

  // Gunakan type casting (as any) untuk menghilangkan error merah dengan cepat
  const mappingData = mapping as any;

  return {
    class_id,
    subject_name: mappingData?.subject_name ?? "Umum",
    class_name: mappingData?.classes?.name ?? "Kelas",
  };
};

export const actions: Actions = {
  default: async ({ request, locals }) => {
    const { user } = await locals.safeGetSession();
    const formData = await request.formData();

    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const duration = parseInt(formData.get("duration") as string);
    const class_id = parseInt(formData.get("class_id") as string);
    const subject_name = formData.get("subject_name") as string;

    const { data, error } = await locals.supabase
      .from("quizzes")
      .insert({
        teacher_id: user?.id,
        class_id,
        subject_name,
        title,
        description,
        duration_minutes: duration,
      })
      .select()
      .single();

    if (error) return fail(400, { message: error.message });

    // Setelah kuis dibuat, arahkan ke halaman input soal
    throw redirect(303, `/dashboard-guru/kuis/${data.id}`);
  },
};
