import { fail, redirect } from "@sveltejs/kit";
import type { Actions, PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ locals }) => {
  const { user } = await locals.safeGetSession();
  if (!user) throw redirect(303, "/auth/login");

  // Ambil data user dari tabel profiles
  const { data: profile } = await locals.supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return { profile };
};

export const actions: Actions = {
  updateProfile: async ({ request, locals }) => {
    const formData = await request.formData();
    const fullName = formData.get("fullName") as string;

    // Ambil file foto dari form
    const avatarFile = formData.get("avatar") as File;

    const { user } = await locals.safeGetSession();
    if (!user) return fail(401);

    let avatarUrl = formData.get("currentAvatarUrl") as string; // Pakai URL lama sebagai default

    // 1. JIKA ADA FOTO BARU DIUPLOAD
    if (avatarFile && avatarFile.size > 0) {
      // Validasi ukuran (misal max 2MB)
      if (avatarFile.size > 2 * 1024 * 1024) {
        return fail(400, { message: "Ukuran foto terlalu besar (Max 2MB)" });
      }

      const fileExt = avatarFile.name.split(".").pop();
      const filePath = `${user.id}/avatar-${Date.now()}.${fileExt}`; // Tambah timestamp agar tidak cache

      // Upload ke Supabase Storage via Server
      const { error: uploadError } = await locals.supabase.storage
        .from("avatars")
        .upload(filePath, avatarFile, { upsert: true });

      if (uploadError) {
        return fail(500, {
          message: "Gagal upload ke server: " + uploadError.message,
        });
      }

      // Dapatkan URL publik baru
      const { data: urlData } = locals.supabase.storage
        .from("avatars")
        .getPublicUrl(filePath);

      avatarUrl = urlData.publicUrl;
    }

    const { error: updateError } = await locals.supabase
      .from("profiles")
      .upsert({
        id: user.id, // WAJIB ADA untuk upsert
        full_name: fullName,
        avatar_url: avatarUrl,

        // Pastikan kolom 'updated_at' benar-benar ada di tabel Supabase Anda.
        // Jika error berlanjut, coba hapus baris updated_at ini.
        updated_at: new Date(),
        role: "siswa",
      });

    if (updateError) {
      // Tampilkan pesan error ASLI dari Supabase agar kita tahu penyebab pastinya
      return fail(500, { message: "Gagal: " + updateError.message });
    }

    return { success: true };
  },
};
