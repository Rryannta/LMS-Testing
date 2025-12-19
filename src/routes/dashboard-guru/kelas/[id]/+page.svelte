<script lang="ts">
  import { enhance } from "$app/forms";
  let { data, form } = $props();
</script>

<div class="max-w-6xl mx-auto p-6">
  <header class="mb-8">
    <a href="/dashboard-guru" class="text-blue-600 font-medium">← Kembali</a>
    <h1 class="text-3xl font-bold mt-2">Kelas {data.classInfo?.name}</h1>
  </header>

  <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
    <div class="lg:col-span-2 space-y-6">
      <section class="bg-white p-6 rounded-2xl border shadow-sm">
        <h2 class="text-xl font-bold mb-4">Buat Tugas Baru</h2>

        {#if form?.message}
          <div
            class="p-3 bg-red-100 text-red-700 rounded-xl mb-4 font-bold border border-red-200"
          >
            Error: {form.message}
          </div>
        {/if}

        {#if form?.success}
          <div
            class="p-3 bg-green-100 text-green-700 rounded-xl mb-4 font-bold border border-green-200"
          >
            Tugas Berhasil Terposting!
          </div>
        {/if}

        <form
          method="POST"
          action="?/createAssignment"
          use:enhance
          enctype="multipart/form-data"
          class="space-y-4"
        >
          <input
            name="title"
            type="text"
            placeholder="Judul Tugas"
            class="w-full p-3 border rounded-xl"
            required
          />
          <textarea
            name="description"
            placeholder="Instruksi tugas..."
            class="w-full p-3 border rounded-xl"
            rows="4"
            required
          ></textarea>

          <div class="flex flex-col">
            <label class="text-sm font-medium mb-1 text-slate-600"
              >Tenggat Waktu (Opsional)</label
            >
            <input
              name="dueDate"
              type="datetime-local"
              class="p-3 border rounded-xl"
            />
          </div>

          <div
            class="p-4 bg-blue-50 border-2 border-dashed border-blue-200 rounded-2xl"
          >
            <label class="block text-sm font-bold text-blue-700 mb-2"
              >Lampirkan File Materi/Soal</label
            >
            <input name="assignmentFile" type="file" class="text-sm" />
            <p class="text-xs text-blue-500 mt-1">
              *Bisa berupa PDF, Gambar, atau Dokumen.
            </p>
          </div>

          <button
            type="submit"
            class="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all"
          >
            Kirim Tugas ke Siswa
          </button>
        </form>
      </section>

      <section class="space-y-4">
        <h2 class="text-xl font-bold italic text-slate-700">
          Tugas Terposting ({data.assignments?.length ?? 0})
        </h2>

        {#each data.assignments as task}
          <div
            class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm border-l-4 border-l-blue-600"
          >
            <h4 class="font-bold text-lg text-slate-800">{task.title}</h4>
            <p class="text-slate-600 text-sm mt-2 whitespace-pre-line">
              {task.description}
            </p>

            {#if task.file_path}
              <div
                class="mt-4 p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between"
              >
                <div class="flex items-center gap-2">
                  <span class="text-xl">📄</span>
                  <span class="text-sm font-medium text-slate-700"
                    >Lampiran Materi</span
                  >
                </div>
                <a
                  href="https://{data.project_id}.supabase.co/storage/v1/object/public/assignments/{task.file_path}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg font-bold hover:bg-blue-700"
                >
                  Buka File
                </a>
              </div>
            {/if}

            <a
              href="/dashboard-guru/tugas/{task.id}"
              class="text-xs bg-slate-800 text-white px-3 py-1.5 rounded-lg font-bold hover:bg-black"
            >
              Lihat Hasil & Nilai ({task.submissions?.[0]?.count ?? 0})
            </a>

            {#if task.due_date}
              <div
                class="mt-4 flex items-center gap-2 text-red-600 text-xs font-bold bg-red-50 w-fit px-3 py-1 rounded-full"
              >
                <span
                  >⏰ Deadline: {new Date(task.due_date).toLocaleString(
                    "id-ID"
                  )}</span
                >
              </div>
            {/if}
          </div>
        {:else}
          <div
            class="p-10 border-2 border-dashed rounded-2xl text-center text-slate-400"
          >
            <p>Belum ada tugas yang diposting untuk kelas ini.</p>
          </div>
        {/each}
      </section>
    </div>

    <div class="bg-slate-50 p-6 rounded-2xl border h-fit">
      <h2 class="font-bold text-lg mb-4">
        Peserta Didik ({data.students?.length})
      </h2>
      <div class="space-y-3">
        {#each data.students ?? [] as siswa}
          <div class="bg-white p-3 rounded-xl border flex items-center gap-3">
            <div
              class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center font-bold text-blue-600"
            >
              {siswa.full_name[0]}
            </div>
            <div>
              <p class="font-bold text-sm">{siswa.full_name}</p>
              <p class="text-slate-500 text-xs">NISN: {siswa.nisn_nip}</p>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </div>
</div>
