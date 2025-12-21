<script lang="ts">
  import { enhance } from "$app/forms";
  let { data, form } = $props();
</script>

<div class="max-w-2xl mx-auto p-6">
  <div class="mb-8">
    <h1 class="text-3xl font-black text-slate-800">Buat Kuis Baru</h1>
    <p class="text-slate-500 font-medium">
      Kelas: {data.class_name} • Mapel: {data.subject_name}
    </p>
  </div>

  <form
    method="POST"
    use:enhance
    class="space-y-6 bg-white p-8 rounded-[2.5rem] border-2 border-slate-100 shadow-sm"
  >
    <input type="hidden" name="class_id" value={data.class_id} />
    <input type="hidden" name="subject_name" value={data.subject_name} />

    <div>
      <label class="block text-sm font-bold text-slate-700 mb-2"
        >Judul Kuis</label
      >
      <input
        name="title"
        type="text"
        placeholder="Contoh: Kuis Dasar Jaringan ASJ"
        class="w-full p-4 border rounded-2xl bg-slate-50 focus:ring-2 focus:ring-indigo-500 outline-none"
        required
      />
    </div>

    <div>
      <label class="block text-sm font-bold text-slate-700 mb-2"
        >Deskripsi/Instruksi</label
      >
      <textarea
        name="description"
        placeholder="Berikan instruksi pengerjaan..."
        class="w-full p-4 border rounded-2xl bg-slate-50"
        rows="3"
      ></textarea>
    </div>

    <div>
      <label class="block text-sm font-bold text-slate-700 mb-2"
        >Durasi Waktu (Menit)</label
      >
      <div class="flex items-center gap-3">
        <input
          name="duration"
          type="number"
          value="30"
          class="w-24 p-4 border rounded-2xl bg-slate-50 text-center font-bold"
          required
        />
        <span class="text-slate-500 font-medium">Menit</span>
      </div>
      <p class="text-xs text-slate-400 mt-2">
        *Waktu akan otomatis berjalan mundur saat siswa memulai kuis.
      </p>
    </div>

    {#if form?.message}
      <p class="text-red-500 text-sm font-bold">{form.message}</p>
    {/if}

    <button
      type="submit"
      class="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
    >
      Lanjut: Masukkan Butir Soal →
    </button>
  </form>
</div>
