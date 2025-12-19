<script lang="ts">
  import { enhance } from "$app/forms";
  let { data, form } = $props();
</script>

<div class="max-w-4xl mx-auto p-6">
  <h1 class="text-2xl font-bold mb-6 text-slate-800">
    Panel Guru: {data.profile?.full_name}
  </h1>

  {#if form?.message}
    <div class="p-3 bg-red-100 text-red-700 rounded-lg mb-4">
      {form.message}
    </div>
  {/if}

  <form method="POST" action="/logout">
    <button
      class="text-red-600 font-bold text-sm bg-red-50 px-4 py-2 rounded-xl"
      >Keluar</button
    >
  </form>

  <section
    class="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-10"
  >
    <h2 class="font-bold mb-4 text-blue-600">Form Klaim Kelas Baru</h2>

    <form
      method="POST"
      action="?/claimClass"
      use:enhance
      class="flex flex-col md:flex-row gap-4"
    >
      <select name="classId" class="flex-1 p-2 border rounded-xl" required>
        <option value="">-- Pilih Kelas --</option>
        {#each data.allClasses ?? [] as kls}
          <option value={kls.id}>{kls.name}</option>
        {/each}
      </select>

      <input
        name="subjectName"
        type="text"
        placeholder="Nama Mapel (Contoh: AIJ)"
        class="flex-1 p-2 border rounded-xl"
        required
      />

      <button
        type="submit"
        class="bg-blue-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-blue-700"
      >
        Klaim Kelas
      </button>
    </form>
  </section>

  <section>
    <h2 class="font-bold mb-4">Kelas yang Saya Ajar:</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      {#each data.myMappings ?? [] as map}
        <a
          href="/dashboard-guru/kelas/{map.class_id}"
          class="group bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-blue-500 hover:shadow-md transition-all flex justify-between items-center"
        >
          <div>
            <p
              class="font-bold text-lg text-slate-800 group-hover:text-blue-600"
            >
              {(map as any).classes?.name}
            </p>
            <p class="text-slate-500 text-sm">{map.subject_name}</p>
          </div>
          <div
            class="bg-blue-50 p-2 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-all text-blue-600"
          >
            <span class="text-sm font-bold">Kelola →</span>
          </div>
        </a>
      {:else}
        <p class="text-slate-400 italic">Belum ada kelas yang diklaim.</p>
      {/each}
    </div>
  </section>
</div>
