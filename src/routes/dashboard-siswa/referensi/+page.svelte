<script lang="ts">
  import { goto } from "$app/navigation";
  let { data } = $props();
  let activeFilter = $state("All");
  let searchText = $state("");

  // 1. Definisi Tipe agar tidak error merah
  interface YouTubeVideo {
    id: { videoId: string };
    snippet: {
      title: string;
      channelTitle: string;
      thumbnails: { medium: { url: string } };
    };
  }

  interface GoogleBook {
    id: string;
    volumeInfo: {
      title: string;
      authors?: string[];
      imageLinks?: { thumbnail: string };
      previewLink: string;
    };
  }

  // 2. Menggabungkan semua data ke dalam satu array "Cerdas"
  let allMaterials = $derived([
    // Data dari Guru (Supabase)
    ...(data.localMaterials || []).map((m: any) => ({
      id: m.id,
      title: m.title,
      category: m.category, // 'E-Book' atau 'Video'
      type: "Guru",
      icon: "🏫",
      url: m.file_url,
      thumb: null,
    })),
    // Data dari YouTube API
    ...((data.youtubeVideos as YouTubeVideo[]) || []).map((v) => ({
      id: v.id.videoId,
      title: v.snippet.title,
      category: "Video",
      type: "YouTube",
      icon: "📺",
      url: `https://www.youtube.com/watch?v=${v.id.videoId}`,
      thumb: v.snippet.thumbnails.medium.url,
    })),
    // Data dari Google Books API
    ...((data.googleBooks as GoogleBook[]) || []).map((b) => ({
      id: b.id,
      title: b.volumeInfo.title,
      category: "E-Book",
      type: "Books",
      icon: "📖",
      url: b.volumeInfo.previewLink,
      thumb: b.volumeInfo.imageLinks?.thumbnail,
    })),
  ]);

  // 3. Fungsi filter
  let filteredItems = $derived(
    activeFilter === "All"
      ? allMaterials
      : allMaterials.filter((m) => m.category === activeFilter)
  );

  function handleSearch() {
    if (searchText.trim()) {
      // Arahkan ke URL dengan parameter ?q=keyword
      goto(`/dashboard-siswa/referensi?q=${encodeURIComponent(searchText)}`);
    }
  }
</script>

<div class="max-w-7xl mx-auto p-6 space-y-10 bg-[#F8FAFC] min-h-screen">
  <header
    class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
  >
    <div>
      <h1 class="text-2xl font-black text-slate-800 tracking-tight">
        Pusat Referensi & Wawasan
      </h1>

      <div
        class="mt-2 flex items-center gap-2 text-sm font-bold text-slate-500"
      >
        <span>Rekomendasi Topik Hari Ini:</span>
        <span
          class="bg-indigo-600 text-white px-3 py-1 rounded-full text-xs uppercase tracking-wide"
        >
          {data.currentTopic}
        </span>
      </div>
    </div>

    <div class="relative w-full md:w-96">
      <span class="absolute left-4 top-3 text-slate-400">🔍</span>

      <input
        type="text"
        bind:value={searchText}
        onkeydown={(e) => e.key === "Enter" && handleSearch()}
        placeholder="Cari materi lalu tekan Enter..."
        class="w-full pl-12 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl shadow-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
      />
    </div>
  </header>

  <section>
    <h2 class="text-lg font-black text-slate-800 mb-4">Materi Utama</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      {#each data.localMaterials.slice(0, 2) as item}
        <div
          class="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex gap-5 group"
        >
          <div
            class="w-32 h-32 bg-indigo-50 rounded-2xl flex items-center justify-center text-4xl shrink-0 group-hover:scale-105 transition-transform"
          >
            {item.category === "Video" ? "🎬" : "📚"}
          </div>
          <div class="flex flex-col justify-between py-1">
            <div>
              <span
                class="text-[10px] font-black uppercase tracking-widest text-indigo-500"
                >{item.category} • Guru</span
              >
              <h3 class="font-bold text-slate-800 mt-1 line-clamp-2">
                {item.title}
              </h3>
            </div>
            <a
              href={item.file_url}
              target="_blank"
              class="bg-slate-900 text-white text-xs font-bold px-4 py-2 rounded-xl w-fit hover:bg-indigo-600 transition-colors"
              >Buka Sekarang</a
            >
          </div>
        </div>
      {/each}
    </div>
  </section>

  <section>
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-lg font-black text-slate-800">Semua Referensi</h2>
      <div class="flex gap-2">
        {#each ["All", "E-Book", "Video"] as filter}
          <button
            onclick={() => (activeFilter = filter)}
            class="px-4 py-1.5 rounded-full text-xs font-bold transition-all
                        {activeFilter === filter
              ? 'bg-indigo-600 text-white shadow-lg'
              : 'bg-white text-slate-500 border border-slate-200 hover:border-indigo-200'}"
          >
            {filter === "All" ? "Semua Status" : filter}
          </button>
        {/each}
      </div>
    </div>

    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {#each filteredItems as item}
        <div
          class="bg-white rounded-[2rem] border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col group h-full"
        >
          <div
            class="relative w-full bg-slate-100 overflow-hidden shrink-0 group"
            style="aspect-ratio: 16/9;"
          >
            {#if item.thumb}
              <img
                src={item.thumb}
                alt={item.title}
                class="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
              />
            {:else}
              <div
                class="w-full h-full flex flex-col items-center justify-center p-6 text-center transition-transform duration-500 group-hover:scale-105
            {item.category === 'Video'
                  ? 'bg-gradient-to-br from-purple-500 to-indigo-600'
                  : 'bg-gradient-to-br from-teal-400 to-emerald-600'}"
              >
                <span class="text-5xl mb-2 drop-shadow-md">
                  {item.category === "Video" ? "▶️" : "📚"}
                </span>

                <p
                  class="text-white font-black text-[10px] uppercase tracking-widest opacity-80 line-clamp-2 px-4"
                >
                  {item.title}
                </p>
              </div>
            {/if}

            <div
              class="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2 py-1 rounded-lg text-[8px] font-black uppercase shadow-sm z-10"
            >
              {item.type}
            </div>
          </div>

          <div class="p-5 flex flex-col flex-1">
            <div class="mb-4">
              <p
                class="text-[9px] font-black text-indigo-500 uppercase tracking-widest mb-1"
              >
                {item.category}
              </p>

              <h3
                class="font-bold text-slate-800 text-[11px] leading-snug line-clamp-2 h-8"
                title={item.title}
              >
                {item.title}
              </h3>
            </div>

            <div class="mt-auto">
              <a
                href={item.url}
                target="_blank"
                class="block w-full py-2.5 bg-slate-50 text-slate-600 rounded-xl font-bold text-[10px] text-center hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
              >
                Buka Referensi
              </a>
            </div>
          </div>
        </div>
      {/each}
    </div>
  </section>
</div>
