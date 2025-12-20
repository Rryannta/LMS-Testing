<script lang="ts">
  let { data } = $props();

  // Fungsi pembantu untuk mencari nilai siswa pada tugas tertentu
  function getGrade(studentId: string, assignmentId: number) {
    const entry = data.submissions?.find(
      (s) => s.student_id === studentId && s.assignment_id === assignmentId
    );
    return entry?.grade ?? "-"; // Tampilkan strip jika belum dinilai
  }
</script>

<div class="max-w-7xl mx-auto p-6">
  <header class="mb-8">
    <a
      href="/dashboard-guru/kelas/{data.classInfo?.id}"
      class="text-blue-600 font-medium">← Kembali ke Kelas</a
    >
    <h1 class="text-3xl font-bold mt-2">Rekap Nilai: {data.classInfo?.name}</h1>
  </header>

  <div class="bg-white rounded-3xl border shadow-sm overflow-hidden">
    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="bg-slate-50 border-b">
            <th class="p-5 font-bold text-slate-700 border-r w-64"
              >Nama Siswa / Tugas</th
            >
            {#each data.assignments as task}
              <th
                class="p-5 font-bold text-slate-700 text-center min-w-[150px]"
              >
                <span class="block text-xs uppercase text-slate-400 mb-1"
                  >Tugas</span
                >
                {task.title}
              </th>
            {/each}
          </tr>
        </thead>
        <tbody>
          {#each data.students as siswa}
            <tr class="border-b hover:bg-slate-50 transition-colors">
              <td class="p-5 border-r">
                <p class="font-bold text-slate-800">{siswa.full_name}</p>
                <p class="text-xs text-slate-500">NISN: {siswa.nisn_nip}</p>
              </td>
              {#each data.assignments as task}
                <td class="p-5 text-center">
                  <span
                    class="inline-block px-4 py-2 rounded-xl font-black text-lg
                    {getGrade(siswa.id, task.id) === '-'
                      ? 'text-slate-300'
                      : 'text-blue-600 bg-blue-50'}"
                  >
                    {getGrade(siswa.id, task.id)}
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
