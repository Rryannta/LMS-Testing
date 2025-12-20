<script lang="ts">
  let { data } = $props();

  // Pisahkan tugas berdasarkan keberadaan data submission
  let tugasBelum = $derived(
    data.assignments.filter((a) => a.submissions.length === 0)
  );
  let tugasSelesai = $derived(
    data.assignments.filter((a) => a.submissions.length > 0)
  );
</script>

<div class="max-w-5xl mx-auto p-6">
  <header class="mb-8">
    <a href="/dashboard-siswa" class="text-blue-600 font-medium"
      >← Kembali ke Dashboard</a
    >
    <h1 class="text-3xl font-bold mt-2">Daftar Tugas Anda</h1>
  </header>

  <div class="space-y-10">
    <section>
      <h2 class="text-lg font-bold text-red-600 mb-4 flex items-center gap-2">
        <span class="w-2 h-2 bg-red-600 rounded-full"></span>
        Belum Dikerjakan ({tugasBelum.length})
      </h2>
      <div class="grid gap-4">
        {#each tugasBelum as task}
          <a
            href="/dashboard-siswa/tugas/{task.id}"
            class="block bg-white p-5 rounded-2xl border-2 border-slate-100 hover:border-blue-500 transition-all shadow-sm"
          >
            <h4 class="font-bold text-slate-800">{task.title}</h4>
            <p class="text-slate-500 text-sm line-clamp-1 mt-1">
              {task.description}
            </p>
          </a>
        {:else}
          <p class="text-slate-400 italic text-sm">
            Semua tugas sudah dikerjakan! 🎉
          </p>
        {/each}
      </div>
    </section>

    <section>
      <h2 class="text-lg font-bold text-green-600 mb-4 flex items-center gap-2">
        <span class="w-2 h-2 bg-green-600 rounded-full"></span>
        Selesai ({tugasSelesai.length})
      </h2>
      <div class="grid gap-4 opacity-75">
        {#each tugasSelesai as task}
          <a
            href="/dashboard-siswa/tugas/{task.id}"
            class="block bg-slate-50 p-5 rounded-2xl border border-slate-200"
          >
            <div class="flex justify-between items-center">
              <h4 class="font-bold text-slate-600">{task.title}</h4>
              <span
                class="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-bold"
              >
                {task.submissions[0].grade !== null
                  ? `Nilai: ${task.submissions[0].grade}`
                  : "Sudah Dikumpul"}
              </span>
            </div>
          </a>
        {/each}
      </div>
    </section>
  </div>
</div>
