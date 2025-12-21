<script lang="ts">
  let { data } = $props();
  let selectedCategory = $state("all");

  // Filter pengumuman berdasarkan tab yang dipilih
  let filteredAnnouncements = $derived(
    selectedCategory === "all"
      ? data.announcements
      : data.announcements.filter((a) => a.type === selectedCategory)
  );

  // Ambil daftar mapel unik dari pengumuman yang ada
  let categories = [
    "all",
    ...new Set(
      data.announcements.map((a) => a.type).filter((t) => t !== "all")
    ),
  ];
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
      <div class="bg-white p-6 rounded-[2rem] border-2 shadow-sm">
        {#if info.media_url}
          <div class="mb-4 rounded-2xl overflow-hidden border">
            {#if info.media_type === "image"}
              <img
                src={info.media_url}
                alt="media"
                class="w-full object-cover"
              />
            {:else if info.media_type === "video"}
              <video src={info.media_url} controls class="w-full"></video>
            {:else}
              <a
                href={info.media_url}
                target="_blank"
                class="p-4 bg-slate-50 block text-blue-600 underline"
                >🔗 Buka Link Lampiran</a
              >
            {/if}
          </div>
        {/if}

        <h3 class="text-xl font-black">{info.title}</h3>
        <p class="text-slate-600 whitespace-pre-line">{info.content}</p>
      </div>
    {/each}
  </div>
</div>
