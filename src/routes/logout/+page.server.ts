import { redirect } from "@sveltejs/kit";
import type { RequestHandler } from "@sveltejs/kit";

// Menggunakan tipe data generic jika $types tetap bermasalah
export const actions = {
  default: async ({ locals }: { locals: any }) => {
    // Memastikan logout terjadi di sisi server Supabase
    await locals.supabase.auth.signOut();

    // Melempar kembali ke halaman login
    throw redirect(303, "/login");
  },
};
