<script lang="ts">
  import { page } from "$app/stores";
  import { goto } from "$app/navigation"; // Import untuk redirect search
  import {
    LayoutGrid,
    BookOpen,
    ClipboardList,
    Trophy,
    ChartPie,
    Bell,
    LogOut,
    Search,
    User,
    Menu,
    X,
  } from "lucide-svelte";

  // Ambil data dari server (termasuk notifCount tadi)
  let { children, data } = $props();

  let isMobileMenuOpen = $state(false);
  let searchQuery = $state(""); // Variable untuk input search

  function toggleMobileMenu() {
    isMobileMenuOpen = !isMobileMenuOpen;
  }
  function closeMobileMenu() {
    isMobileMenuOpen = false;
  }

  // --- 1. LOGIKA JUDUL HALAMAN OTOMATIS (BREADCRUMBS) ---
  // Kita buat kamus (Dictionary) untuk menerjemahkan URL ke Judul
  const pageTitles: Record<string, string> = {
    "/dashboard-siswa": "Dashboard Utama",
    "/dashboard-siswa/referensi": "Pusat Materi Belajar",
    "/dashboard-siswa/tugas": "Daftar Tugas Sekolah",
    "/dashboard-siswa/kuis": "Uji Kompetensi & Kuis",
    "/dashboard-siswa/nilai": "Rekapitulasi Nilai",
    "/dashboard-siswa/pengumuman": "Papan Pengumuman",
    "/dashboard-siswa/profil": "Profil Saya",
  };

  // Gunakan $derived agar reaktif (berubah saat URL berubah)
  // Jika URL tidak ada di kamus, default ke "Halaman Siswa"
  let currentTitle = $derived(
    pageTitles[$page.url.pathname] || "Halaman Siswa"
  );

  // --- 2. LOGIKA SEARCH ---
  function handleSearch(e: Event) {
    e.preventDefault(); // Mencegah reload halaman
    if (searchQuery.trim()) {
      // Arahkan ke halaman materi dengan query pencarian
      // Contoh: /dashboard-siswa/referensi?q=jaringan
      goto(`/dashboard-siswa/referensi?q=${encodeURIComponent(searchQuery)}`);
      searchQuery = ""; // Reset input setelah search
    }
  }

  function isMenuItemActive(menuHref: string, currentPath: string) {
    if (menuHref === "/dashboard-siswa") {
      return (
        currentPath === menuHref ||
        currentPath.startsWith("/dashboard-siswa/tugas")
      );
    }
    return currentPath.startsWith(menuHref);
  }
</script>

<div class="flex min-h-screen bg-[#F4F7FE] font-[Plus_Jakarta_Sans]">
  {#if isMobileMenuOpen}
    <div
      class="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm transition-opacity"
      onclick={closeMobileMenu}
      aria-hidden="true"
    ></div>
  {/if}

  <aside
    class="w-72 bg-white flex flex-col fixed top-0 bottom-0 z-50 shadow-[4px_0px_24px_rgba(0,0,0,0.02)] transition-transform duration-300 ease-in-out
    {isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} 
    lg:translate-x-0"
  >
    <div class="p-6 lg:p-8 pb-4 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div
          class="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-indigo-200 shadow-lg"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            class="w-5 h-5"
          >
            <path
              d="M11.7 2.805a.75.75 0 0 1 .6 0A60.65 60.65 0 0 1 22.83 8.72a.75.75 0 0 1-.231 1.337 49.949 49.949 0 0 0-9.902 3.912l-.003.002-.34.18a.75.75 0 0 1-.707 0A50.009 50.009 0 0 0 7.5 2.174v-.224c0-.131.067-.248.182-.305l9.996-3.95ZM3.3 12.286a.75.75 0 0 0 .653-.143A48.884 48.884 0 0 1 12 8.25a48.884 48.884 0 0 1 8.047 3.893.75.75 0 1 0 .707-1.344A50.369 50.369 0 0 0 12 6.75a50.369 50.369 0 0 0-8.754 4.049.75.75 0 0 0 .054 1.487Z"
            />
          </svg>
        </div>
        <h2 class="text-2xl font-extrabold text-slate-800 tracking-tight">
          TKJ CLASS<span class="text-indigo-600">.</span>
        </h2>
      </div>

      <button
        onclick={closeMobileMenu}
        class="lg:hidden text-slate-400 hover:text-red-500"
      >
        <X size={24} />
      </button>
    </div>

    <nav class="flex-1 px-6 space-y-2 mt-4 overflow-y-auto">
      <p
        class="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4 mb-2"
      >
        Menu Utama
      </p>

      {@render navItem("/dashboard-siswa", "home", "Beranda")}
      {@render navItem("/dashboard-siswa/referensi", "course", "Pusat Materi")}
      {@render navItem("/dashboard-siswa/tugas", "task", "Daftar Tugas")}
      {@render navItem(
        "/dashboard-siswa/kuis",
        "competition",
        "Uji Kompetensi"
      )}
      {@render navItem("/dashboard-siswa/nilai", "report", "Rekap Nilai")}
      {@render navItem("/dashboard-siswa/pengumuman", "notif", "Pengumuman")}
    </nav>

    <div class="p-6 border-t border-slate-50">
      <a
        href="/dashboard-siswa/profil"
        class="bg-slate-50 p-4 rounded-2xl flex items-center gap-3 border border-slate-100 group hover:border-indigo-100 hover:bg-white transition-all shadow-sm"
      >
        <div
          class="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600"
        >
          <User size={20} strokeWidth={2.5} />
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-bold text-slate-800 truncate">Siswa TKJ</p>
          <p
            class="text-[10px] text-slate-400 font-medium truncate text-green-600"
          >
            ● Status Aktif
          </p>
        </div>
        <form method="POST" action="/logout">
          <button
            class="text-slate-400 hover:text-red-500 transition-colors p-2"
            title="Keluar Aplikasi"
          >
            <LogOut size={18} />
          </button>
        </form>
      </a>
    </div>
  </aside>

  <main class="flex-1 lg:ml-72 p-6 md:p-8 pt-6 transition-all duration-300">
    <header
      class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8"
    >
      <div class="flex items-center gap-4 w-full md:w-auto">
        <button
          onclick={toggleMobileMenu}
          class="lg:hidden p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
        >
          <Menu size={28} />
        </button>

        <div>
          <p class="hidden md:block text-slate-500 text-xs font-bold mb-1">
            Halaman / <span class="text-slate-800 capitalize"
              >{$page.url.pathname.split("/").pop()}</span
            >
          </p>
          <h1 class="text-2xl md:text-3xl font-extrabold text-slate-800">
            {currentTitle}
          </h1>
        </div>
      </div>

      <div
        class="bg-white p-2 rounded-full shadow-sm flex items-center gap-2 w-full md:w-auto"
      >
        <form
          onsubmit={handleSearch}
          class="bg-slate-50 px-4 py-2.5 rounded-full flex items-center gap-2 text-slate-400 flex-1 md:w-64 border border-transparent focus-within:border-indigo-200 focus-within:bg-white transition-all"
        >
          <Search size={18} />
          <input
            type="text"
            bind:value={searchQuery}
            placeholder="Cari materi..."
            class="bg-transparent text-sm font-bold outline-none w-full text-slate-700 placeholder:text-slate-400 placeholder:font-normal"
          />
        </form>

        <a
          href="/dashboard-siswa/pengumuman"
          class="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-all relative shrink-0"
          title="Lihat Pengumuman"
        >
          <Bell size={20} />

          {#if data.notifCount > 0}
            <span class="absolute top-2 right-2 flex h-2.5 w-2.5">
              <span
                class="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"
              ></span>
              <span
                class="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500 border border-white"
              ></span>
            </span>
          {/if}
        </a>
      </div>
    </header>

    <div class="animate-in fade-in slide-in-from-bottom-4 duration-500">
      {@render children()}
    </div>
  </main>
</div>

{#snippet navItem(href: string, iconId: string, label: string)}
  {@const isActive = isMenuItemActive(href, $page.url.pathname)}

  <a
    {href}
    onclick={closeMobileMenu}
    class="flex items-center gap-4 px-4 py-3.5 rounded-2xl font-bold transition-all group relative
      {isActive
      ? 'text-white shadow-lg shadow-indigo-200'
      : 'text-slate-500 hover:bg-slate-50 hover:text-indigo-600'}"
  >
    {#if isActive}
      <div class="absolute inset-0 bg-indigo-600 rounded-2xl -z-10"></div>
    {/if}

    <span
      class={isActive
        ? "text-white"
        : "text-slate-400 group-hover:text-indigo-600"}
    >
      {#if iconId === "home"}
        <LayoutGrid size={20} strokeWidth={2.5} />
      {:else if iconId === "course"}
        <BookOpen size={20} strokeWidth={2.5} />
      {:else if iconId === "task"}
        <ClipboardList size={20} strokeWidth={2.5} />
      {:else if iconId === "competition"}
        <Trophy size={20} strokeWidth={2.5} />
      {:else if iconId === "report"}
        <ChartPie size={20} strokeWidth={2.5} />
      {:else if iconId === "notif"}
        <Bell size={20} strokeWidth={2.5} />
      {/if}
    </span>

    <span class="text-sm tracking-wide">{label}</span>

    {#if isActive}
      <span class="ml-auto text-xs opacity-80">●</span>
    {/if}
  </a>
{/snippet}
