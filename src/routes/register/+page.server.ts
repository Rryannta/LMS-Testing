import { supabase } from "$lib/supabaseClient";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async () => {
  // Mengambil daftar kelas dari database untuk dropdown
  const { data: classes } = await supabase
    .from("classes")
    .select("*")
    .order("name", { ascending: true });

  return { classes: classes ?? [] };
};
