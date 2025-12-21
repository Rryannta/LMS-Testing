<script lang="ts">
  let { form } = $props();
  let isSubmitting = $state(false);
</script>

<div class="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6">
  <div
    class="max-w-xl w-full bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100"
  >
    <div class="text-center mb-10">
      <div
        class="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4"
      >
        📤
      </div>
      <h1 class="text-2xl font-black text-slate-800">Upload Materi Baru</h1>
      <p class="text-slate-400 text-sm font-bold mt-2">
        Bagikan E-Book atau Video tutorial untuk siswa.
      </p>
    </div>

    <form
      method="POST"
      class="space-y-6"
      onsubmit={() => (isSubmitting = true)}
    >
      <div class="space-y-2">
        <label
          class="text-xs font-black uppercase text-slate-400 tracking-widest ml-1"
          >Judul Materi</label
        >
        <input
          name="title"
          type="text"
          placeholder="Contoh: Modul Administrasi Server Bab 1"
          class="w-full p-4 bg-slate-50 border-2 border-transparent focus:border-indigo-500 rounded-2xl outline-none font-bold text-slate-700 transition-all placeholder:font-normal"
          required
        />
      </div>

      <div class="space-y-2">
        <label
          class="text-xs font-black uppercase text-slate-400 tracking-widest ml-1"
          >Kategori</label
        >
        <div class="relative">
          <select
            name="category"
            class="w-full p-4 bg-slate-50 border-2 border-transparent focus:border-indigo-500 rounded-2xl outline-none font-bold text-slate-700 appearance-none cursor-pointer"
          >
            <option value="E-Book">📚 E-Book (PDF/Dokumen)</option>
            <option value="Video">🎬 Video Tutorial</option>
            <option value="Materi">🏫 Materi Praktik</option>
          </select>
          <span
            class="absolute right-4 top-4 text-slate-400 pointer-events-none"
            >▼</span
          >
        </div>
      </div>

      <div class="space-y-2">
        <label
          class="text-xs font-black uppercase text-slate-400 tracking-widest ml-1"
          >Link File / Video</label
        >
        <input
          name="file_url"
          type="url"
          placeholder="https://youtube.com/... atau Link Google Drive"
          class="w-full p-4 bg-slate-50 border-2 border-transparent focus:border-indigo-500 rounded-2xl outline-none font-bold text-slate-700 transition-all text-sm font-mono placeholder:font-sans placeholder:text-base"
          required
        />
        <p class="text-[10px] text-slate-400 font-bold ml-1">
          *Tips: Gunakan link "Share" dari Google Drive atau YouTube.
        </p>
      </div>

      {#if form?.message}
        <div
          class="bg-red-50 text-red-500 p-4 rounded-xl text-sm font-bold text-center border border-red-100"
        >
          ⚠️ {form.message}
        </div>
      {/if}

      <button
        type="submit"
        disabled={isSubmitting}
        class="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black shadow-lg shadow-indigo-200 transition-all transform hover:scale-[1.02] active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
      >
        {#if isSubmitting}
          <span class="animate-spin text-xl">⏳</span> Menyimpan...
        {:else}
          <span>🚀</span> Terbitkan Materi
        {/if}
      </button>

      <a
        href="/dashboard-guru"
        class="block text-center text-slate-400 text-xs font-bold hover:text-slate-600 py-2"
      >
        Batal & Kembali
      </a>
    </form>
  </div>
</div>
