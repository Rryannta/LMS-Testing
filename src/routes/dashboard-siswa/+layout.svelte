<script lang="ts">
  import { page } from "$app/stores"; // Gunakan stores agar reaktif otomatis
  let { children } = $props();

  // Fungsi Logika Navigasi Pintar
  function isMenuItemActive(menuHref: string, currentPath: string) {
    // 1. Khusus Menu "Beranda" (/dashboard-siswa)
    if (menuHref === "/dashboard-siswa") {
      // Menyala jika URL sama persis, ATAU jika sedang membuka halaman Tugas
      return (
        currentPath === menuHref ||
        currentPath.startsWith("/dashboard-siswa/tugas")
      );
    }

    // 2. Untuk Menu Lainnya (Referensi, Profil, Nilai, dll)
    // Menyala jika URL diawali dengan link menu tersebut
    return currentPath.startsWith(menuHref);
  }
</script>

<div class="flex min-h-screen bg-slate-50">
  <aside
    class="w-64 bg-white border-r border-slate-200 flex flex-col sticky top-0 h-screen"
  >
    <div class="p-6">
      <h2 class="text-2xl font-black text-blue-600 tracking-tighter">
        TKJ CLASS
      </h2>
    </div>

    <nav class="flex-1 px-4 space-y-2">
      {@render navItem("/dashboard-siswa", "🏠", "Beranda")}
      {@render navItem("/dashboard-siswa/kuis", "⚡", "Uji Kompetensi")}
      {@render navItem("/dashboard-siswa/pengumuman", "📢", "Pengumuman")}
      {@render navItem("/dashboard-siswa/referensi", "📚", "Pusat Referensi")}
      {@render navItem("/dashboard-siswa/nilai", "📊", "Nilai")}
    </nav>

    <div class="p-4 border-t border-slate-100">
      <form method="POST" action="/logout">
        <button
          class="w-full bg-red-50 text-red-600 px-6 py-2 rounded-2xl font-bold hover:bg-red-100 transition-all flex items-center justify-center gap-2"
        >
          <span>🚪</span> Keluar
        </button>
      </form>
    </div>
  </aside>

  <main class="flex-1 p-8">
    {@render children()}
  </main>
</div>

{#snippet navItem(href: string, icon: string, label: string)}
  <a
    {href}
    class="flex items-center gap-3 px-4 py-3 rounded-2xl font-bold transition-all
      {isMenuItemActive(href, $page.url.pathname)
      ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
      : 'text-slate-500 hover:bg-slate-50'}"
  >
    <span class="text-xl">{icon}</span>
    <span>{label}</span>
  </a>
{/snippet}
