<script lang="ts">
  let { data } = $props();
  let selectedCategory = $state("Semua");

  // Ambil daftar mapel unik dari kuis yang tersedia
  let categories = [
    "Semua",
    ...new Set(data.quizzes.map((k) => k.subject_name)),
  ];

  // Filter kuis berdasarkan tab yang dipilih
  let filteredQuizzes = $derived(
    selectedCategory === "Semua"
      ? data.quizzes
      : data.quizzes.filter((k) => k.subject_name === selectedCategory)
  );
</script>

<div class="max-w-5xl mx-auto p-6">
  <header class="mb-8">
    <h1 class="text-3xl font-black text-slate-800">Uji Kompetensi</h1>
    <p class="text-slate-500 font-medium">
      Pilih kategori mapel untuk mulai berlatih.
    </p>
  </header>

  <div class="flex gap-2 overflow-x-auto pb-6 mb-4 no-scrollbar">
    {#each categories as cat}
      <button
        onclick={() => (selectedCategory = cat)}
        class="px-6 py-2.5 rounded-full font-bold transition-all whitespace-nowrap border-2
                {selectedCategory === cat
          ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-100'
          : 'bg-white border-slate-100 text-slate-500 hover:border-indigo-200'}"
      >
        {cat}
      </button>
    {/each}
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
    {#each filteredQuizzes as kuis}
      {@const attempt = kuis.quiz_attempts?.[0]}
      <div
        class="bg-white p-6 rounded-[2.5rem] border-2 border-slate-50 shadow-sm flex flex-col justify-between hover:border-indigo-100 transition-all"
      >
        <div>
          <div class="flex justify-between mb-4">
            <span
              class="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-[10px] font-black uppercase tracking-widest"
            >
              {kuis.subject_name}
            </span>
            {#if attempt}
              <span
                class="text-green-600 font-bold text-xs flex items-center gap-1"
              >
                ✅ Skor: {attempt.score}
              </span>
            {/if}
          </div>
          <h3 class="text-xl font-black text-slate-800 leading-tight mb-2">
            {kuis.title}
          </h3>
        </div>

        <div class="flex items-center justify-between mt-6">
          <span class="text-xs text-slate-400 font-bold"
            >⏱ {kuis.duration_minutes} Menit</span
          >
          {#if attempt}
            <span class="text-slate-400 font-bold text-sm">Sudah Selesai</span>
          {:else}
            <a
              href="/dashboard-siswa/kuis/{kuis.id}"
              class="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-indigo-700"
              >Mulai</a
            >
          {/if}
        </div>
      </div>
    {:else}
      <div
        class="col-span-full py-20 text-center opacity-50 font-bold text-slate-400"
      >
        Belum ada kuis untuk kategori {selectedCategory}.
      </div>
    {/each}
  </div>
</div>
