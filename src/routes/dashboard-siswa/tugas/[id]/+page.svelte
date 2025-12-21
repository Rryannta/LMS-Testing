<script lang="ts">
  import { enhance } from "$app/forms";
  let { data, form } = $props();

  // Variabel untuk menyimpan nama file yang dipilih
  let selectedFileName = $state("");

  function handleFileChange(e: Event) {
    const target = e.target as HTMLInputElement;
    if (target.files && target.files.length > 0) {
      selectedFileName = target.files[0].name;
    }
  }
</script>

<div class="max-w-3xl mx-auto p-6">
  <a href="/dashboard-siswa/tugas" class="text-blue-600 text-sm font-bold"
    >← Kembali</a
  >

  <div class="mt-6 bg-white p-8 rounded-3xl border shadow-sm">
    <h1 class="text-3xl font-bold text-slate-800">{data.assignment?.title}</h1>
    <p class="text-slate-500 mt-2 whitespace-pre-line">
      {data.assignment?.description}
    </p>

    {#if data.submission}
      <div
        class="mt-8 p-6 bg-green-50 border-2 border-green-200 rounded-2xl text-center"
      >
        <span class="text-4xl">✅</span>
        <h2 class="font-bold text-green-700 mt-2">Tugas Sudah Dikumpulkan</h2>
        <p class="text-green-600 text-sm">Status: {data.submission.status}</p>
      </div>
      <div
        class="mt-8 p-8 bg-white border-2 border-blue-100 rounded-3xl shadow-sm text-center"
      >
        {#if data.submission.grade !== null}
          <p class="text-sm font-bold text-slate-400 uppercase tracking-widest">
            Nilai Tugas Anda
          </p>
          <h2 class="text-7xl font-black text-blue-600 my-4">
            {data.submission.grade}
          </h2>
          <div
            class="inline-block px-4 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold"
          >
            Sudah Dinilai oleh Guru
          </div>
        {:else}
          <span class="text-4xl">⏳</span>
          <h2 class="font-bold text-slate-700 mt-2">Menunggu Penilaian</h2>
          <p class="text-slate-500 text-sm">
            Jawaban Anda sudah terkirim, mohon tunggu guru memberikan nilai.
          </p>
        {/if}
      </div>
    {:else}
      <form
        method="POST"
        action="?/submitTask"
        use:enhance
        enctype="multipart/form-data"
        class="mt-8 space-y-4"
      >
        <div
          class="p-8 border-2 border-dashed {selectedFileName
            ? 'border-blue-400 bg-blue-50'
            : 'border-slate-200'} rounded-2xl text-center transition-all"
        >
          <label class="block cursor-pointer">
            {#if selectedFileName}
              <div class="flex flex-col items-center">
                <span class="text-4xl mb-2">📄</span>
                <span class="text-blue-700 font-bold text-sm"
                  >{selectedFileName}</span
                >
                <span class="text-blue-500 text-xs mt-1"
                  >Klik untuk mengganti file</span
                >
              </div>
            {:else}
              <span class="text-slate-400 block mb-4"
                >Pilih file jawaban (PDF/DOCX/JPG)</span
              >
              <div
                class="bg-blue-600 text-white px-6 py-2 rounded-xl font-bold inline-block hover:bg-blue-700"
              >
                Pilih File
              </div>
            {/if}

            <input
              name="submissionFile"
              type="file"
              class="hidden"
              onchange={handleFileChange}
              required
            />
          </label>
        </div>

        {#if form?.message}
          <p class="text-red-500 text-xs font-bold text-center">
            {form.message}
          </p>
        {/if}

        <button
          type="submit"
          class="w-full bg-slate-800 text-white py-4 rounded-2xl font-bold hover:bg-black transition-all"
        >
          Kumpulkan Sekarang
        </button>
      </form>
    {/if}
  </div>
</div>
