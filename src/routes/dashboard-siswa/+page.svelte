<script lang="ts">
  import { enhance } from "$app/forms";

  // Gunakan interface untuk mendefinisikan struktur data agar tidak merah
  interface Subject {
    subject_name: string;
    teacher_id: string;
    profiles: {
      full_name: string;
    };
  }

  // Beritahu Svelte bahwa data.subjects adalah array dari Subject
  let { data } = $props<{
    data: {
      profile: any;
      subjects: Subject[];
    };
  }>();
</script>

<div class="max-w-6xl mx-auto p-6">
  <header
    class="mb-10 p-8 bg-white border-2 border-slate-100 rounded-[2.5rem] flex justify-between items-center shadow-sm"
  >
    <div>
      <p
        class="text-blue-600 font-black uppercase tracking-widest text-xs mb-1"
      >
        Ruang Kelas
      </p>
      <h1 class="text-3xl font-black text-slate-800">
        {data.profile?.classes?.name ?? "Kelas Belum Diatur"}
      </h1>
      <p class="text-slate-500 font-medium">
        Selamat datang, {data.profile?.full_name}!
      </p>
    </div>
    <a
      href="/dashboard-siswa/profile"
      class="flex items-center gap-3 bg-white border border-slate-200 pl-1.5 pr-4 py-1.5 rounded-full hover:shadow-md hover:border-indigo-200 transition-all group"
    >
      <div
        class="w-9 h-9 rounded-full bg-slate-100 overflow-hidden border border-slate-100 flex items-center justify-center shrink-0"
      >
        {#if data.user?.user_metadata?.avatar_url || data.profile?.avatar_url}
          <img
            src={data.profile?.avatar_url ||
              data.user?.user_metadata?.avatar_url}
            alt="Avatar"
            class="w-full h-full object-cover"
          />
        {:else}
          <span class="text-lg">👤</span>
        {/if}
      </div>

      <div class="text-left hidden md:block">
        <p
          class="text-[10px] text-slate-400 font-bold uppercase tracking-wider leading-none mb-0.5"
        >
          Akun Saya
        </p>
        <p
          class="text-xs font-black text-slate-700 group-hover:text-indigo-600 transition-colors"
        >
          Kelola Profil
        </p>
      </div>
    </a>
  </header>

  <h2 class="text-xl font-bold text-slate-700 mb-6 ml-2">
    Mata Pelajaran Kamu
  </h2>

  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {#each data.subjects as mapel}
      <div
        class="bg-white rounded-[2rem] border-2 border-slate-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
      >
        <div class="h-24 bg-slate-800 p-6 flex items-end">
          <h3
            class="text-white font-black text-xl leading-tight uppercase tracking-tight"
          >
            {mapel.subject_name || "Mata Pelajaran"}
          </h3>
        </div>

        <div class="p-6">
          <div class="flex items-center gap-3 mb-6">
            <div
              class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center font-bold text-blue-600 shadow-inner"
            >
              {(mapel.profiles?.full_name ?? "G")[0]}
            </div>
            <div>
              <p
                class="text-[10px] font-black text-slate-400 uppercase tracking-widest"
              >
                Pengampu
              </p>
              <p class="font-bold text-slate-700 text-sm">
                {mapel.profiles?.full_name ?? "Nama Guru Tidak Tersedia"}
              </p>
            </div>
          </div>

          <a
            href="/dashboard-siswa/tugas"
            class="block w-full text-center bg-blue-600 text-white py-3 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
          >
            Lihat Tugas
          </a>
        </div>
      </div>
    {:else}
      <div
        class="col-span-full p-20 border-4 border-dashed border-slate-100 rounded-[3rem] text-center"
      >
        <p class="text-slate-300 font-bold text-lg">
          Belum ada mata pelajaran yang tersedia.
        </p>
      </div>
    {/each}
  </div>
</div>
