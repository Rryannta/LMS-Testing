import { redirect } from "@sveltejs/kit";
import type { LayoutServerLoad } from "./$types";

export const load: LayoutServerLoad = async ({ locals }) => {
  // 1. Ambil session dan user
  const { session, user } = await locals.safeGetSession();

  // PERBAIKAN DISINI:
  // Tambahkan "|| !user" agar TypeScript yakin user TIDAK null di baris bawahnya
  if (!session || !user) {
    throw redirect(303, "/login");
  }

  // 2. Ambil Profil Siswa
  // Sekarang user.id tidak akan merah lagi karena sudah di-filter di atas
  const { data: profile } = await locals.supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  // 3. HITUNG NOTIFIKASI
  const threeDaysAgo = new Date();
  threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);

  const { count: notifCount } = await locals.supabase
    .from("announcements")
    .select("*", { count: "exact", head: true })
    .gt("created_at", threeDaysAgo.toISOString());

  return {
    profile,
    user,
    notifCount: notifCount || 0,
  };
};
