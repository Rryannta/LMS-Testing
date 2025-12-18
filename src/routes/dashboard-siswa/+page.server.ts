import { redirect } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ locals }) => {
  // 1. Pastikan session ada (Lapis keamanan kedua)
  const { session, user } = await locals.safeGetSession();
  if (!session || !user) {
    throw redirect(303, "/login");
  }

  // 2. Ambil profil lengkap beserta nama kelas dari tabel 'classes'
  // Kita menggunakan join query (classes(name))
  const { data: profile, error } = await locals.supabase
    .from("profiles")
    .select(
      `
            full_name,
            nisn_nip,
            classes ( name )
        `
    )
    .eq("id", user.id)
    .single();

  if (error) {
    console.error("Gagal mengambil profil:", error.message);
  }

  return {
    profile,
  };
};
