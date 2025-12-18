import { fail, redirect } from "@sveltejs/kit";
import type { Actions } from "./$types";

export const actions: Actions = {
  default: async ({ request, locals }) => {
    // Gunakan locals di sini
    const formData = await request.formData();
    const email = formData.get("email")?.toString();
    const password = formData.get("password")?.toString();

    if (!email || !password) {
      return fail(400, { message: "Email dan Password wajib diisi" });
    }

    // Gunakan locals.supabase agar cookies tertangani oleh hooks
    const { data: authData, error: authError } =
      await locals.supabase.auth.signInWithPassword({
        email,
        password,
      });

    if (authError) {
      return fail(401, { message: "Login Gagal: " + authError.message });
    }

    // Ambil Role
    const { data: profile } = await locals.supabase
      .from("profiles")
      .select("role")
      .eq("id", authData.user.id)
      .single();

    console.log("Login sukses, role:", profile?.role);
    if (profile?.role === "guru") {
      console.log("Mengarahkan ke Guru...");
      throw redirect(303, "/dashboard-guru");
    } else {
      console.log("Mengarahkan ke Siswa...");
      throw redirect(303, "/dashboard-siswa");
    }
  },
};
