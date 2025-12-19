<script lang="ts">
  let { data } = $props();
</script>

<div class="max-w-4xl mx-auto p-6">
  <div class="flex justify-between items-center mb-8">
    <div>
      <h1 class="text-2xl font-bold text-slate-800">
        Halo, {data.profile?.full_name}! 👋
      </h1>
      <p class="text-slate-500">Kelas: {data.profile?.classes?.name}</p>
    </div>
    <form method="POST" action="/logout">
      <button
        class="text-red-600 font-bold text-sm bg-red-50 px-4 py-2 rounded-xl"
        >Keluar</button
      >
    </form>
  </div>

  <h2 class="font-bold text-xl mb-4 text-slate-700">Tugas Baru Untukmu 📝</h2>

  <div class="space-y-4">
    {#each data.assignments as task}
      <div
        class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm border-l-4 border-l-blue-600"
      >
        <div class="flex justify-between items-start">
          <div>
            <h3 class="font-bold text-lg text-slate-800">{task.title}</h3>
            <p class="text-xs text-blue-600 font-medium mb-2">
              Guru: {task.profiles?.full_name}
            </p>
          </div>
          {#if task.due_date}
            <span
              class="text-[10px] bg-red-50 text-red-600 px-2 py-1 rounded-full font-bold"
            >
              Deadline: {new Date(task.due_date).toLocaleDateString()}
            </span>
          {/if}
        </div>

        <p class="text-slate-600 text-sm mb-4 line-clamp-2">
          {task.description}
        </p>

        <div class="flex gap-3">
          {#if task.file_path}
            <a
              href="https://{data.project_id}.supabase.co/storage/v1/object/public/assignments/{task.file_path}"
              target="_blank"
              class="flex-1 text-center bg-slate-100 text-slate-700 py-2 rounded-xl text-sm font-bold hover:bg-slate-200"
            >
              📁 Lihat Materi
            </a>
          {/if}
          <a
            href="/dashboard-siswa/tugas/{task.id}"
            class="flex-1 bg-blue-600 text-white py-2 rounded-xl text-sm font-bold hover:bg-blue-700 text-center"
          >
            Kerjakan Tugas
          </a>
        </div>
      </div>
    {:else}
      <div
        class="text-center p-10 bg-slate-50 rounded-2xl border-2 border-dashed"
      >
        <p class="text-slate-400">Belum ada tugas untuk kelasmu saat ini.</p>
      </div>
    {/each}
  </div>
</div>
