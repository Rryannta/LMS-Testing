<script lang="ts">
  import { enhance } from "$app/forms";
  let { data, form } = $props();

  function confirmDelete(e: Event) {
    if (
      !confirm(
        "Apakah Anda yakin ingin menghapus tugas ini? Semua jawaban siswa juga akan terhapus."
      )
    ) {
      e.preventDefault();
    }
  }

  // Fungsi konfirmasi hapus pengumuman agar tidak merah
  function confirmDeleteAnnouncement(e: Event) {
    if (!confirm("Apakah Anda yakin ingin menghapus pengumuman ini?")) {
      e.preventDefault();
    }
  }
</script>

<div class="max-w-6xl mx-auto p-6">
  <header class="mb-8 flex justify-between items-end">
    <div>
      <a href="/dashboard-guru" class="text-blue-600 font-medium">← Kembali</a>
      <h1 class="text-3xl font-bold mt-2">Kelas {data.classInfo?.name}</h1>
    </div>
    <a
      href="/dashboard-guru/kelas/{data.classInfo?.id}/rekap"
      class="bg-slate-800 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-black transition-all shadow-sm"
    >
      📊 Lihat Rekap Nilai
    </a>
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

          <input type="hidden" name="subject_name" value={data.subject_name} />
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

      <section
        class="bg-amber-50 p-6 rounded-2xl border border-amber-200 shadow-sm mb-6"
      >
        <h2
          class="text-xl font-bold mb-4 text-amber-800 flex items-center gap-2"
        >
          <span>📢</span> Buat Pengumuman Kelas
        </h2>

        <form
          method="POST"
          action="?/createAnnouncement"
          use:enhance
          enctype="multipart/form-data"
          class="space-y-3"
        >
          <div class="flex gap-2">
            <select
              name="type"
              class="p-3 border rounded-xl bg-white font-bold"
            >
              <option value="all">📢 Pengumuman Umum</option>
              <option value={data.subject_name}
                >📚 Mapel: {data.subject_name}</option
              >
            </select>
          </div>

          <input
            name="title"
            type="text"
            placeholder="Judul Pengumuman"
            class="w-full p-3 border rounded-xl"
            required
          />
          <textarea
            name="content"
            placeholder="Isi pengumuman..."
            class="w-full p-3 border rounded-xl"
            rows="3"
            required
          ></textarea>

          <div class="p-4 bg-white border-2 border-dashed rounded-2xl">
            <label class="block text-sm font-bold text-slate-600 mb-2"
              >Lampiran Media (Gambar/Video/Link)</label
            >
            <input
              name="announcementMedia"
              type="file"
              accept="image/*,video/*"
              class="text-sm mb-2"
            />
            <input
              name="link_url"
              type="url"
              placeholder="Atau tempel link URL di sini..."
              class="w-full p-2 border-b text-sm"
            />
          </div>

          <button
            type="submit"
            class="bg-amber-600 text-white px-6 py-2 rounded-xl font-bold"
            >Posting</button
          >
        </form>
      </section>

      <section class="space-y-4">
        <h2 class="text-xl font-bold italic text-slate-700">
          Tugas Terposting ({data.assignments?.length ?? 0})
        </h2>

        {#each data.assignments as task}
          <div
            class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm border-l-4 border-l-blue-600 relative"
          >
            <form
              method="POST"
              action="?/deleteAssignment"
              use:enhance={() => {
                // Fungsi ini berjalan saat tombol diklik
                return async ({ result, update }) => {
                  // update() akan memberitahu SvelteKit untuk menjalankan kembali fungsi 'load'
                  // sehingga tampilan otomatis sinkron dengan database tanpa refresh manual
                  await update();

                  if (result.type === "success") {
                    console.log("Tugas berhasil dihapus");
                  }
                };
              }}
              onsubmit={confirmDelete}
              class="absolute top-4 right-4"
            >
              <input type="hidden" name="id" value={task.id} />
              <button
                type="submit"
                class="p-2 text-slate-400 hover:text-red-600 transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path
                    d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2m-6 0h4"
                  ></path>
                </svg>
              </button>
            </form>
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

      <section class="mt-10 space-y-4">
        <h2 class="text-xl font-bold text-slate-700">
          Daftar Pengumuman Kelas
        </h2>

        {#each data.announcements as info}
          <div
            class="bg-white p-5 rounded-2xl border flex justify-between items-start"
          >
            <div>
              <span
                class="text-[10px] bg-slate-100 px-2 py-1 rounded-lg font-bold uppercase"
                >{info.type}</span
              >
              <h4 class="font-bold text-lg mt-1">{info.title}</h4>
              <p class="text-slate-500 text-sm line-clamp-1">{info.content}</p>
            </div>

            <form
              method="POST"
              action="?/deleteAnnouncement"
              use:enhance={() => {
                return async ({ result, update }) => {
                  await update(); // Menjalankan ulang fungsi load() agar daftar terupdate
                  if (result.type === "success") {
                    alert("Pengumuman berhasil dihapus!");
                  }
                };
              }}
              onsubmit={confirmDeleteAnnouncement}
            >
              <input type="hidden" name="id" value={info.id} />
              <button
                type="submit"
                class="p-2 text-slate-400 hover:text-red-600 transition-all text-xl"
                title="Hapus Pengumuman"
              >
                🗑️
              </button>
            </form>
          </div>
        {:else}
          <p class="text-slate-400 italic text-sm">Belum ada pengumuman.</p>
        {/each}
      </section>

      <section
        class="bg-indigo-50 p-6 rounded-2xl border border-indigo-200 shadow-sm mb-6"
      >
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-xl font-bold text-indigo-800 flex items-center gap-2">
            <span>⚡</span> Uji Kompetensi (Kuis)
          </h2>
          <a
            href="/dashboard-guru/kuis/baru?class_id={data.classInfo.id}"
            class="bg-indigo-600 text-white px-4 py-2 rounded-xl font-bold text-sm hover:bg-indigo-700 shadow-md transition-all"
          >
            + Buat Kuis Baru
          </a>
        </div>

        <div class="space-y-3">
          {#each data.quizzes as kuis}
            <div
              class="p-5 rounded-2xl border-2 transition-all flex justify-between items-center
        {kuis.is_active
                ? 'bg-white border-green-100 shadow-sm'
                : 'bg-slate-50 border-slate-200 opacity-80'}"
            >
              <div class="flex items-center gap-4">
                <div class="flex flex-col items-center">
                  <span
                    class="text-xs font-black uppercase tracking-tighter {kuis.is_active
                      ? 'text-green-500'
                      : 'text-slate-400'}"
                  >
                    {kuis.is_active ? "LIVE" : "DRAFT"}
                  </span>
                  <div
                    class="w-3 h-3 rounded-full {kuis.is_active
                      ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]'
                      : 'bg-slate-300'}"
                  ></div>
                </div>

                <div>
                  <h4 class="font-bold text-slate-800 text-lg leading-tight">
                    {kuis.title}
                  </h4>
                  <div class="flex gap-3 mt-1">
                    <span
                      class="text-[10px] font-bold text-slate-400 uppercase tracking-widest"
                      >⏱ {kuis.duration_minutes} Menit</span
                    >
                    <span
                      class="text-[10px] font-bold text-slate-400 uppercase tracking-widest"
                      >📝 {kuis.quiz_questions?.[0]?.count ?? 0} Soal</span
                    >
                  </div>
                </div>
              </div>

              <div class="flex items-center gap-3">
                {#if kuis.is_active}
                  <span
                    class="hidden md:block text-[10px] bg-green-100 text-green-700 px-2 py-1 rounded-md font-black uppercase"
                    >Siswa Bisa Melihat</span
                  >
                {/if}

                <a
                  href="/dashboard-guru/kuis/{kuis.id}"
                  class="bg-white border-2 border-indigo-600 text-indigo-600 px-4 py-2 rounded-xl font-bold text-sm hover:bg-indigo-600 hover:text-white transition-all"
                >
                  Kelola & Edit →
                </a>
              </div>
            </div>
          {:else}
            <div
              class="py-10 text-center border-2 border-dashed border-indigo-200 rounded-2xl"
            >
              <p class="text-indigo-300 font-bold italic">
                Belum ada kuis yang dibuat untuk kelas ini.
              </p>
            </div>
          {/each}
        </div>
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
