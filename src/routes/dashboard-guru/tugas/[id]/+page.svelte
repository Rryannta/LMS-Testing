<script lang="ts">
  import { enhance } from "$app/forms";
  let { data, form } = $props();
</script>

<div class="max-w-5xl mx-auto p-6">
  <header class="mb-8 flex justify-between items-center">
    <div>
      <a
        href="/dashboard-guru/kelas/{data.assignment?.class_id}"
        class="text-blue-600 font-bold text-sm hover:underline"
      >
        ← Kembali ke Detail Kelas
      </a>
      <h1 class="text-3xl font-bold mt-2 text-slate-800">
        Hasil Tugas: {data.assignment?.title}
      </h1>
      <p class="text-slate-500">Daftar pengumpulan siswa untuk kelas ini.</p>
    </div>
  </header>

  {#if form?.success}
    <div
      class="p-3 bg-green-100 text-green-700 rounded-xl mb-6 font-bold border border-green-200"
    >
      ✅ Nilai berhasil disimpan!
    </div>
  {/if}

  <div class="grid gap-4">
    {#each data.submissions as sub}
      <div
        class="bg-white p-6 rounded-3xl border border-slate-200 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow"
      >
        <div class="flex items-center gap-4">
          <div
            class="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center font-bold text-white"
          >
            {sub.profiles?.full_name[0]}
          </div>
          <div>
            <h3 class="font-bold text-slate-800">{sub.profiles?.full_name}</h3>
            <p class="text-xs text-slate-500">
              Dikumpulkan: {new Date(sub.created_at).toLocaleString("id-ID")}
            </p>
          </div>
        </div>

        <div class="flex items-center gap-4">
          <a
            href="https://{data.project_id}.supabase.co/storage/v1/object/public/assignments/{sub.file_path}"
            target="_blank"
            class="bg-slate-100 text-slate-700 px-4 py-2 rounded-xl text-sm font-bold hover:bg-slate-200"
          >
            📁 Lihat File
          </a>

          <form
            method="POST"
            action="?/giveGrade"
            use:enhance
            class="flex items-center gap-2 bg-slate-50 p-2 rounded-2xl border"
          >
            <input type="hidden" name="submissionId" value={sub.id} />
            <div class="flex flex-col">
              <label
                class="text-[10px] uppercase font-black text-slate-400 ml-2"
                >Nilai</label
              >
              <input
                type="number"
                name="grade"
                value={sub.grade}
                placeholder="0"
                min="0"
                max="100"
                class="w-16 bg-transparent border-none focus:ring-0 font-bold text-lg text-center"
                required
              />
            </div>
            <button
              type="submit"
              class="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-blue-700 shadow-sm"
            >
              Simpan
            </button>
          </form>
        </div>
      </div>
    {:else}
      <div
        class="p-20 border-2 border-dashed rounded-3xl text-center text-slate-400 bg-slate-50"
      >
        <p>Belum ada siswa yang mengumpulkan tugas ini.</p>
      </div>
    {/each}
  </div>
</div>
