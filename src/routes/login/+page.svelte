<script lang="ts">
  import { enhance } from "$app/forms";
  let { form } = $props();
</script>

<div class="min-h-screen bg-slate-50 flex items-center justify-center p-4">
  <div
    class="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-slate-200"
  >
    <h2 class="text-3xl font-bold text-slate-800 text-center mb-2">
      TKJ Skill Hub
    </h2>
    <p class="text-slate-500 text-center mb-8 text-sm">
      Gunakan akun yang telah didaftarkan
    </p>

    {#if form?.message}
      <div
        class="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-sm border border-red-200"
      >
        {form.message}
      </div>
    {/if}

    <form method="POST" use:enhance class="space-y-4">
      <div>
        <label class="block text-sm font-medium text-slate-700 mb-1" for="email"
          >Email Sekolah</label
        >
        <input
          name="email"
          id="email"
          type="email"
          required
          placeholder="nama@sekolah.sch.id"
          class="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
        />
      </div>

      <div>
        <label
          class="block text-sm font-medium text-slate-700 mb-1"
          for="password">Password</label
        >
        <input
          name="password"
          id="password"
          type="password"
          required
          placeholder="••••••••"
          class="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
        />
      </div>

      <button
        type="submit"
        class="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all"
      >
        Masuk ke Dashboard
      </button>
    </form>

    <p class="mt-6 text-center text-sm text-slate-500">
      Belum punya akun? <a href="/register" class="text-blue-600 font-semibold"
        >Daftar di sini</a
      >
    </p>
  </div>
</div>
