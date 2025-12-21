<script lang="ts">
  import { enhance } from "$app/forms";

  let { data, form } = $props(); // 'form' untuk menangkap pesan error dari server

  // URL default dari database
  let currentAvatarUrl = $state(data.profile?.avatar_url || "");
  // URL preview (untuk tampilan saat user pilih file baru)
  let previewUrl = $state(currentAvatarUrl);
  let isSubmitting = $state(false);

  // Fungsi: Saat user pilih file, tampilkan previewnya saja (Belum upload)
  function handleFileSelect(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      // Buat URL sementara agar bisa dilihat di layar
      previewUrl = URL.createObjectURL(file);
    }
  }
</script>

<div class="max-w-4xl mx-auto p-6 space-y-10">
  <a
    href="/dashboard-siswa"
    class="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full text-slate-500 font-bold text-xs shadow-sm border border-slate-200 hover:border-indigo-200 hover:text-indigo-600 transition-all w-fit group"
  >
    <span class="group-hover:-translate-x-1 transition-transform">⬅️</span>
    Kembali ke Beranda
  </a>
  
  <header>
    <h1 class="text-2xl font-black text-slate-800">Pengaturan Profil</h1>
    <p class="text-slate-500 font-bold">
      Kelola identitas digitalmu di platform ini.
    </p>
  </header>

  <form
    method="POST"
    action="?/updateProfile"
    enctype="multipart/form-data"
    use:enhance={() => {
      isSubmitting = true;
      return async ({ update }) => {
        await update();
        isSubmitting = false;
      };
    }}
    class="grid grid-cols-1 md:grid-cols-3 gap-10"
  >
    <div class="flex flex-col items-center space-y-4">
      <div class="relative group">
        <div
          class="w-40 h-40 rounded-[3rem] bg-indigo-100 border-4 border-white shadow-xl overflow-hidden"
        >
          {#if previewUrl}
            <img
              src={previewUrl}
              alt="Avatar"
              class="w-full h-full object-cover"
            />
          {:else}
            <div
              class="w-full h-full flex items-center justify-center text-5xl opacity-50"
            >
              👤
            </div>
          {/if}
        </div>

        <label
          class="absolute inset-0 flex items-center justify-center bg-black/40 text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer rounded-[3rem]"
        >
          <span class="text-xs font-black uppercase tracking-widest"
            >📸 Ganti Foto</span
          >

          <input
            type="file"
            name="avatar"
            accept="image/*"
            class="hidden"
            onchange={handleFileSelect}
          />
        </label>
      </div>
      <p class="text-[10px] font-black text-slate-400 uppercase text-center">
        Klik foto untuk mengganti<br />Maksimal 2MB
      </p>
    </div>

    <div
      class="md:col-span-2 space-y-6 bg-white p-8 rounded-[2.5rem] border-2 border-slate-100 shadow-sm"
    >
      <input type="hidden" name="currentAvatarUrl" value={currentAvatarUrl} />

      <div class="space-y-1">
        <label class="text-[10px] font-black uppercase text-slate-400 ml-1"
          >Nama Lengkap</label
        >
        <input
          name="fullName"
          type="text"
          value={data.profile?.full_name}
          class="w-full p-3 bg-slate-50 rounded-2xl outline-none border-2 border-transparent focus:border-indigo-500 font-bold"
        />
      </div>

      <div class="space-y-1 opacity-50">
        <label class="text-[10px] font-black uppercase text-slate-400 ml-1"
          >Email</label
        >
        <input
          type="email"
          value={data.profile?.email}
          disabled
          class="w-full p-3 bg-slate-100 rounded-2xl cursor-not-allowed font-medium"
        />
      </div>

      {#if form?.message}
        <div
          class="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-bold border border-red-100 text-center"
        >
          ⚠️ {form.message}
        </div>
      {/if}
      {#if form?.success}
        <div
          class="p-4 bg-green-50 text-green-600 rounded-xl text-sm font-bold border border-green-100 text-center"
        >
          ✅ Profil berhasil diperbarui!
        </div>
      {/if}

      <button
        type="submit"
        disabled={isSubmitting}
        class="w-full bg-slate-900 text-white py-4 rounded-2xl font-black hover:bg-indigo-600 transition-all disabled:opacity-50 flex justify-center items-center gap-2"
      >
        {#if isSubmitting}
          <span>⏳</span> Menyimpan...
        {:else}
          <span>💾</span> Simpan Perubahan
        {/if}
      </button>
    </div>
  </form>
</div>
