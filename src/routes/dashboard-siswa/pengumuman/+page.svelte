<script lang="ts">
  let { data } = $props();
  let selectedCategory = $state("all");

  // Filter pengumuman berdasarkan tab yang dipilih
  let filteredAnnouncements = $derived(
    selectedCategory === "all"
      ? data.announcements
      : data.announcements.filter((a) => a.type === selectedCategory)
  );

  // Ambil daftar mapel unik
  let categories = [
    "all",
    ...new Set(
      data.announcements.map((a) => a.type).filter((t) => t !== "all")
    ),
  ];

  // Fungsi Deteksi Link & Ambil Gambar
  function getLinkPreview(url: string) {
    if (!url) return null;
    try {
      const urlObj = new URL(url);
      const hostname = urlObj.hostname.replace("www.", "");

      // 1. YouTube (Thumbnail Video Full)
      const ytMatch = url.match(
        /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/
      );
      if (ytMatch) {
        return {
          type: "youtube",
          thumbnail: `https://img.youtube.com/vi/${ytMatch[1]}/mqdefault.jpg`,
          domain: "youtube.com",
        };
      }

      // 2. Google Drive / Docs (Pakai Icon Gambar)
      if (
        hostname.includes("google.com") &&
        (url.includes("drive") || url.includes("docs"))
      ) {
        return {
          type: "drive",
          // Kita pakai gambar icon statis agar lebih bagus dari emoji
          thumbnail:
            "https://upload.wikimedia.org/wikipedia/commons/d/da/Google_Drive_logo_%282020%29.png",
          domain: "Google Drive",
        };
      }

      // 3. File PDF (Pakai Icon Gambar PDF)
      if (url.toLowerCase().endsWith(".pdf")) {
        return {
          type: "pdf",
          thumbnail:
            "https://upload.wikimedia.org/wikipedia/commons/8/87/PDF_file_icon.svg",
          domain: hostname,
        };
      }

      // 4. Default Website (Ambil Logo/Favicon Website via Google)
      return {
        type: "link",
        // Trik: Ambil logo website resolusi 128px
        thumbnail: `https://www.google.com/s2/favicons?domain=${hostname}&sz=128`,
        domain: hostname,
      };
    } catch (e) {
      return { type: "link", thumbnail: null, domain: "Link" };
    }
  }
</script>

<div class="max-w-4xl mx-auto">
  <div class="flex gap-2 overflow-x-auto pb-4 mb-6">
    {#each categories as cat}
      <button
        onclick={() => (selectedCategory = cat)}
        class="px-6 py-2 rounded-full font-bold transition-all border-2
        {selectedCategory === cat
          ? 'bg-blue-600 border-blue-600 text-white'
          : 'bg-white border-slate-200 text-slate-500'}"
      >
        {cat === "all" ? "Semua Info" : cat}
      </button>
    {/each}
  </div>

  <div class="space-y-6">
    {#each filteredAnnouncements as info}
      <div
        class="bg-white p-6 rounded-[2rem] border-2 shadow-sm hover:shadow-md transition-shadow"
      >
        <div class="mb-4">
          <h3 class="text-xl font-black text-slate-800">
            {info.title}
          </h3>
          <div class="flex items-center gap-2 mt-1">
            <span
              class="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-lg uppercase tracking-wider"
            >
              {info.type || "Umum"}
            </span>
            {#if info.profiles?.full_name}
              <span class="text-xs text-slate-400 font-bold">
                • Oleh {info.profiles.full_name}
              </span>
            {/if}
          </div>
        </div>

        <p class="text-slate-600 whitespace-pre-line mb-6 leading-relaxed">
          {info.content}
        </p>

        {#if info.media_url}
          <div class="mt-4">
            {#if info.media_type === "image"}
              <div class="rounded-2xl overflow-hidden border border-slate-100">
                <img
                  src={info.media_url}
                  alt="Lampiran"
                  class="w-full h-auto max-h-96 object-cover"
                />
              </div>
            {:else if info.media_type === "video"}
              <div class="rounded-2xl overflow-hidden border border-slate-100">
                <video src={info.media_url} controls class="w-full"></video>
              </div>
            {:else}
              {@const preview = getLinkPreview(info.media_url)}

              <a href={info.media_url} target="_blank" class="block group">
                <div
                  class="flex items-center bg-slate-50 border-2 border-slate-100 rounded-2xl overflow-hidden hover:border-blue-200 hover:bg-blue-50/50 transition-all"
                >
                  <div
                    class="w-24 h-24 bg-white border-r border-slate-100 flex items-center justify-center shrink-0 relative overflow-hidden"
                  >
                    {#if preview?.thumbnail}
                      <img
                        src={preview.thumbnail}
                        alt="Preview"
                        class="w-full h-full transition-transform duration-500 group-hover:scale-110
                        {preview.type === 'youtube'
                          ? 'object-cover'
                          : 'object-contain p-5'}"
                      />
                    {:else}
                      <span class="text-3xl">🔗</span>
                    {/if}

                    {#if preview?.type === "youtube"}
                      <div
                        class="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition-all"
                      >
                        <span
                          class="w-8 h-8 bg-white rounded-full flex items-center justify-center text-red-600 shadow-md"
                          >▶️</span
                        >
                      </div>
                    {/if}
                  </div>

                  <div class="p-4 overflow-hidden min-w-0">
                    <p
                      class="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1 truncate"
                    >
                      {preview?.domain}
                    </p>
                    <h4
                      class="font-bold text-slate-700 truncate group-hover:text-blue-600 transition-colors text-sm"
                    >
                      {info.media_url}
                    </h4>
                    <p
                      class="text-xs text-slate-500 mt-1 flex items-center gap-1 opacity-80"
                    >
                      Klik untuk membuka tautan ↗
                    </p>
                  </div>
                </div>
              </a>
            {/if}
          </div>
        {/if}
      </div>
    {/each}
  </div>
</div>
