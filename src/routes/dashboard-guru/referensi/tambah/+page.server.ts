import { fail, redirect } from "@sveltejs/kit";
import type { Actions } from "./$types";

export const actions: Actions = {
  default: async ({ request, locals }) => {
    const session = await locals.safeGetSession();

    // Cek apakah user login dan benar-benar Guru
    if (!session.user || session.user.user_metadata.role !== "guru") {
      return fail(403, {
        message: "Akses ditolak. Hanya guru yang bisa upload.",
      });
    }

    const formData = await request.formData();
    const title = formData.get("title") as string;
    const category = formData.get("category") as string;
    const file_url = formData.get("file_url") as string;

    // Validasi sederhana
    if (!title || !file_url) {
      return fail(400, { message: "Judul dan Link wajib diisi." });
    }

    // Simpan ke Supabase
    // ... kode validasi dan insert database di atas tetap sama ...

    const { error } = await locals.supabase.from("references_tkj").insert({
      title,
      category,
      file_url,
      source_type: "local",
      teacher_id: session.user.id,
    });

    if (error) {
      return fail(500, { message: "Gagal menyimpan: " + error.message });
    }

    // PERBAIKAN DISINI:
    // Ubah tujuan redirect kembali ke Dashboard Guru
    throw redirect(303, "/dashboard-guru");
  },
};
