<script lang="ts">
  let { data } = $props();
  let searchQuery = $state("");

  // Filter siswa berdasarkan pencarian
  let filteredStudents = $derived(
    data.students.filter((s) =>
      s.full_name.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  // Fungsi helper nilai (sama seperti sebelumnya namun dengan pewarnaan)
  function getScoreColor(score: string | number) {
    if (score === "-") return "text-slate-300";
    const num = Number(score);
    if (num < 75) return "bg-red-50 text-red-600 border-red-100";
    if (num >= 90) return "bg-green-50 text-green-600 border-green-100";
    return "bg-blue-50 text-blue-600 border-blue-100";
  }

  // 1. Logika Mencari Siswa yang Belum Mengerjakan (Smart Logic)
  let studentsNotDone = $derived(
    data.students.filter((siswa) => {
      // Siswa dianggap belum mengerjakan jika jumlah kuis yang diikutinya
      // lebih sedikit dari total kuis yang sudah dipublikasikan (is_active)
      const attemptsCount = data.quizAttempts.filter(
        (a) => a.student_id === siswa.id
      ).length;
      return attemptsCount < data.quizzes.length;
    })
  );

  // 2. Persentase Kepatuhan Kelas
  let completionRate = $derived(
    data.students.length > 0
      ? Math.round(
          ((data.students.length - studentsNotDone.length) /
            data.students.length) *
            100
        )
      : 0
  );

  // Fungsi cerdas untuk mengonversi tabel menjadi file Excel
  // GANTI function exportToExcel() yang lama dengan ini:

  function exportToExcel() {
    const table = document.querySelector("table");

    // PERBAIKAN: Cek apakah tabel ada. Jika tidak, berhenti (return).
    // Ini menghilangkan garis merah pada 'table.outerHTML'
    if (!table) return;

    const html = table.outerHTML;

    const url = "data:application/vnd.ms-excel," + encodeURIComponent(html);
    const link = document.createElement("a");
    // Gunakan optional chaining (?.) pada classInfo jaga-jaga jika data belum load
    link.download = `Rekap_Nilai_${data.classInfo?.name ?? "Kelas"}_${new Date().toLocaleDateString()}.xls`;
    link.href = url;
    link.click();
  }
</script>

<div class="max-w-7xl mx-auto p-6 space-y-8">
  <a
    href="/dashboard-guru/kelas/{data.classInfo?.id}"
    class="inline-flex items-center gap-2 text-indigo-600 text-sm font-bold hover:underline mb-4"
  >
    <span>←</span> Kembali ke Halaman Kelas
  </a>

  <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
    <div
      class="bg-white p-6 rounded-[2.5rem] border-2 border-red-100 shadow-sm relative overflow-hidden group"
    >
      <div class="relative z-10">
        <p
          class="text-red-500 text-[10px] font-black uppercase tracking-widest"
        >
          Belum Lengkap (Kuis)
        </p>
        <h3 class="text-5xl font-black text-red-600 mt-2">
          {studentsNotDone.length}
          <span class="text-sm text-slate-400">Siswa</span>
        </h3>
        <p class="text-xs text-slate-500 mt-2 font-medium">
          Dari {data.students.length} total peserta didik
        </p>
      </div>
      <span
        class="absolute -right-4 -bottom-4 text-8xl opacity-5 group-hover:scale-110 transition-transform"
        >⚠️</span
      >
    </div>

    <div
      class="bg-white p-6 rounded-[2.5rem] border-2 border-slate-100 shadow-sm"
    >
      <p
        class="text-slate-500 text-[10px] font-black uppercase tracking-widest"
      >
        Tingkat Partisipasi
      </p>
      <h3 class="text-5xl font-black text-indigo-600 mt-2">
        {completionRate}%
      </h3>
      <div class="w-full bg-slate-100 h-2 rounded-full mt-4 overflow-hidden">
        <div
          class="bg-indigo-600 h-full transition-all duration-1000"
          style="width: {completionRate}%"
        ></div>
      </div>
    </div>

    <div class="bg-slate-900 p-6 rounded-[2.5rem] shadow-xl text-white">
      <p class="opacity-60 text-[10px] font-black uppercase tracking-widest">
        Kelas & Mapel
      </p>
      <h3 class="text-2xl font-black mt-2 leading-tight">
        {data.classInfo?.name}
      </h3>
      <p class="text-indigo-400 font-bold text-sm">
        ASJ (Administrasi Sistem Jaringan)
      </p>
    </div>
  </div>

  <div
    class="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-3xl border-2 border-slate-100"
  >
    <div class="relative w-full md:w-96">
      <span class="absolute left-4 top-3.5 text-slate-400">🔍</span>
      <input
        bind:value={searchQuery}
        type="text"
        placeholder="Cari nama siswa..."
        class="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none font-medium"
      />
    </div>
    <button
      onclick={exportToExcel}
      class="bg-slate-800 text-white px-6 py-3 rounded-2xl font-bold text-sm hover:bg-black transition-all flex items-center gap-2"
    >
      <span>📥</span> Ekspor ke Excel
    </button>
  </div>

  <div
    class="bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-sm overflow-hidden"
  >
    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="bg-slate-50 border-b-2 border-slate-100">
            <th
              rowspan="2"
              class="p-6 font-black text-slate-700 border-r w-64 bg-slate-50 sticky left-0 z-20"
              >Daftar Siswa</th
            >
            <th
              colspan={data.assignments.length}
              class="p-3 text-center text-[10px] font-black uppercase tracking-[0.2em] text-blue-500 border-b"
              >Penilaian Tugas</th
            >
            <th
              colspan={data.quizzes.length}
              class="p-3 text-center text-[10px] font-black uppercase tracking-[0.2em] text-indigo-500 border-b"
              >Penilaian Kuis</th
            >
          </tr>
          <tr class="bg-white border-b-2 border-slate-100 text-xs">
            {#each data.assignments as task}
              <th class="p-4 text-center font-bold text-slate-500 min-w-[120px]"
                >{task.title}</th
              >
            {/each}
            {#each data.quizzes as kuis}
              <th class="p-4 text-center font-bold text-slate-500 min-w-[120px]"
                >{kuis.title}</th
              >
            {/each}
          </tr>
        </thead>
        <tbody>
          {#each filteredStudents as siswa}
            <tr
              class="border-b transition-all {studentsNotDone.some(
                (s) => s.id === siswa.id
              )
                ? 'bg-amber-50/30'
                : 'hover:bg-slate-50'}"
            >
              <td
                class="p-5 border-r font-bold text-slate-800 bg-white sticky left-0 z-10 flex items-center gap-3"
              >
                {#if studentsNotDone.some((s) => s.id === siswa.id)}
                  <span
                    class="w-2 h-2 bg-red-500 rounded-full animate-pulse"
                    title="Belum Lengkap"
                  ></span>
                {/if}
                {siswa.full_name}
              </td>

              {#each data.assignments as task}
                {@const n =
                  data.submissions.find(
                    (s) =>
                      s.student_id === siswa.id && s.assignment_id === task.id
                  )?.grade ?? "-"}
                <td class="p-4 text-center">
                  <span
                    class="inline-block px-3 py-1.5 rounded-xl font-black border-2 {getScoreColor(
                      n
                    )}"
                  >
                    {n}
                  </span>
                </td>
              {/each}

              {#each data.quizzes as kuis}
                {@const s =
                  data.quizAttempts.find(
                    (q) => q.student_id === siswa.id && q.quiz_id === kuis.id
                  )?.score ?? "-"}
                <td class="p-4 text-center">
                  <span
                    class="inline-block px-3 py-1.5 rounded-xl font-black border-2 {getScoreColor(
                      s
                    )}"
                  >
                    {s}
                  </span>
                </td>
              {/each}
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>
</div>
