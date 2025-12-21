<script lang="ts">
  let { data } = $props();

  // Definisikan tipe data untuk attempts
  interface QuizAttempt {
    score: number;
    completed_at: string;
    quizzes: {
      title: string;
    };
  }

  // Lakukan type-casting pada data yang datang dari server
  let attempts = $derived(data.attempts as unknown as QuizAttempt[]);

  // Gunakan variabel 'attempts' yang sudah punya tipe data untuk menghitung rata-rata
  let averageScore = $derived(
    attempts.length > 0
      ? Math.round(
          attempts.reduce((acc, curr) => acc + curr.score, 0) / attempts.length
        )
      : 0
  );
</script>

<div class="max-w-6xl mx-auto p-6 space-y-8">
  <header>
    <h1 class="text-2xl font-black text-slate-800">Transkrip Nilai Saya</h1>
    <p
      class="text-slate-400 font-bold text-sm text-indigo-500 uppercase tracking-widest mt-1"
    >
      Pantau Progres Belajarmu
    </p>
  </header>

  <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
    <div
      class="bg-white p-6 rounded-[2.5rem] border-2 border-slate-100 shadow-sm"
    >
      <p
        class="text-[10px] font-black text-slate-400 uppercase tracking-widest"
      >
        Rata-rata Skor
      </p>
      <h3 class="text-5xl font-black text-indigo-600 mt-2">{averageScore}</h3>
    </div>
    <div class="bg-indigo-600 p-6 rounded-[2.5rem] shadow-xl text-white">
      <p class="opacity-70 text-[10px] font-black uppercase tracking-widest">
        Kuis Selesai
      </p>
      <h3 class="text-5xl font-black mt-2">
        {data.attempts.length}
        <span class="text-sm opacity-50">/ {data.totalQuizzes}</span>
      </h3>
    </div>
  </div>

  <div
    class="bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-sm overflow-hidden"
  >
    <table class="w-full text-left">
      <thead>
        <tr
          class="bg-slate-50 border-b-2 border-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-500"
        >
          <th class="p-6">Nama Kuis</th>
          <th class="p-6 text-center">Tanggal Selesai</th>
          <th class="p-6 text-center">Skor</th>
          <th class="p-6 text-center">Status</th>
        </tr>
      </thead>
      <tbody>
        {#each attempts as item}
          <tr
            class="border-b border-slate-50 hover:bg-slate-50 transition-colors font-bold text-slate-700"
          >
            <td class="p-6">{item.quizzes?.title ?? "Kuis Tidak Diketahui"}</td>

            <td class="p-6 text-center text-slate-400 text-sm">
              {new Date(item.completed_at).toLocaleDateString()}
            </td>
            <td class="p-6 text-center">
              <span
                class="text-lg {item.score >= 75
                  ? 'text-emerald-500'
                  : 'text-red-500'}"
              >
                {item.score}
              </span>
            </td>
            <td class="p-6 text-center">
              <span
                class="px-3 py-1 rounded-full text-[10px] {item.score >= 75
                  ? 'bg-emerald-50 text-emerald-600'
                  : 'bg-red-50 text-red-600'}"
              >
                {item.score >= 75 ? "LULUS KKM" : "REMIDIAL"}
              </span>
            </td>
          </tr>
        {:else}
          <tr>
            <td
              colspan="4"
              class="p-20 text-center text-slate-400 font-bold italic"
              >Belum ada nilai kuis yang terekam.</td
            >
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
