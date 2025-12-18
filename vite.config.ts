import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite"; // Tambahkan ini

export default defineConfig({
  plugins: [
    sveltekit(),
    tailwindcss(), // Tambahkan ini
  ],
});
