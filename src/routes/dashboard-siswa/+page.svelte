<script lang="ts">
  import {
    BookOpen,
    MoreVertical,
    Clock,
    Calendar,
    ChevronRight,
    LayoutGrid,
    CheckCircle2,
  } from "lucide-svelte";

  // Definisikan Interface Data
  interface Subject {
    subject_name: string;
    teacher_id: string;
    profiles: { full_name: string };
    task_count: number;
    latest_task: string | null;
  }

  let { data } = $props<{
    data: {
      profile: any;
      subjects: Subject[];
      user: any;
    };
  }>();

  // Helper untuk mendapatkan warna acak/konsisten untuk mapel
  // Agar setiap mapel punya identitas warna visual
  function getSubjectColor(name: string) {
    const colors = [
      "bg-blue-600",
      "bg-indigo-600",
      "bg-purple-600",
      "bg-rose-600",
      "bg-orange-600",
      "bg-teal-600",
    ];
    // Hash sederhana dari string nama mapel
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  }
</script>

<div class="max-w-7xl mx-auto space-y-8">
  <div
    class="relative bg-white p-8 md:p-10 rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden group"
  >
    <div
      class="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform duration-1000"
    ></div>

    <div
      class="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
    >
      <div>
        <div class="flex items-center gap-2 mb-2">
          <span
            class="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-indigo-100"
          >
            Siswa Aktif
          </span>
          <span
            class="px-3 py-1 bg-slate-50 text-slate-500 rounded-full text-[10px] font-black uppercase tracking-widest border border-slate-100"
          >
            {data.profile?.classes?.name ?? "Kelas Belum Diatur"}
          </span>
        </div>
        <h1
          class="text-3xl md:text-4xl font-extrabold text-slate-800 leading-tight"
        >
          Halo, <span class="text-indigo-600"
            >{data.profile?.full_name?.split(" ")[0]}!</span
          > 👋
        </h1>
        <p class="text-slate-500 font-medium mt-2 max-w-lg">
          Siap untuk belajar hari ini? Kamu memiliki <span
            class="font-bold text-slate-800"
            >{data.subjects.length} mata pelajaran</span
          > aktif.
        </p>
      </div>

      <a
        href="/dashboard-siswa/profile"
        class="flex items-center gap-4 bg-white/80 backdrop-blur-sm p-2 pr-6 rounded-full border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all group/btn"
      >
        <div
          class="w-12 h-12 rounded-full bg-slate-100 overflow-hidden border-2 border-white shadow-sm flex items-center justify-center shrink-0"
        >
          {#if data.profile?.avatar_url || data.user?.user_metadata?.avatar_url}
            <img
              src={data.profile?.avatar_url ||
                data.user?.user_metadata?.avatar_url}
              alt="Avatar"
              class="w-full h-full object-cover"
            />
          {:else}
            <span class="text-xl">👤</span>
          {/if}
        </div>
        <div class="text-left">
          <p
            class="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-0.5"
          >
            Profile Saya
          </p>
          <p
            class="text-sm font-bold text-slate-700 group-hover/btn:text-indigo-600 transition-colors"
          >
            Kelola Akun
          </p>
        </div>
        <div
          class="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover/btn:bg-indigo-600 group-hover/btn:text-white transition-all"
        >
          <ChevronRight size={16} />
        </div>
      </a>
    </div>
  </div>

  <div class="flex items-center justify-between px-2">
    <h2 class="text-xl font-black text-slate-800 flex items-center gap-2">
      <LayoutGrid class="text-indigo-600" size={24} />
      Ruang Kelas & Mapel
    </h2>
  </div>

  <div
    class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6"
  >
    {#each data.subjects as mapel}
      {@const colorClass = getSubjectColor(mapel.subject_name || "")}

      <div
        class="group bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden relative"
      >
        <div class="{colorClass} h-32 p-6 relative overflow-hidden">
          <div
            class="absolute -right-4 -bottom-8 text-white opacity-10 rotate-12 transform scale-150"
          >
            <BookOpen size={120} />
          </div>

          <div class="absolute top-6 right-6 flex items-center gap-2">
            <span
              class="bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/10"
            >
              {mapel.task_count} Tugas
            </span>
          </div>

          <div class="absolute bottom-6 left-6 right-6">
            <h3
              class="text-white font-black text-2xl leading-tight tracking-tight drop-shadow-sm truncate"
            >
              {mapel.subject_name || "Mata Pelajaran"}
            </h3>
          </div>
        </div>

        <div class="p-6 flex-1 flex flex-col justify-between">
          <div class="space-y-4">
            <div class="flex items-center gap-3">
              <div
                class="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-500 font-bold shrink-0 shadow-sm"
              >
                {(mapel.profiles?.full_name ?? "G")[0]}
              </div>
              <div>
                <p
                  class="text-[10px] font-black text-slate-400 uppercase tracking-widest"
                >
                  Pengampu
                </p>
                <p class="font-bold text-slate-700 text-sm line-clamp-1">
                  {mapel.profiles?.full_name ?? "Belum Diatur"}
                </p>
              </div>
            </div>

            <div class="h-px bg-slate-50 w-full"></div>

            <div>
              <p
                class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-1"
              >
                <Clock size={10} />
                Aktivitas Terbaru
              </p>
              {#if mapel.latest_task}
                <div class="bg-slate-50 rounded-xl p-3 border border-slate-100">
                  <p class="text-xs font-bold text-slate-700 line-clamp-2">
                    {mapel.latest_task}
                  </p>
                </div>
              {:else}
                <p class="text-xs text-slate-400 italic pl-1">
                  Belum ada tugas.
                </p>
              {/if}
            </div>
          </div>

          <div class="mt-6">
            <a
              href="/dashboard-siswa/tugas?subject={encodeURIComponent(
                mapel.subject_name
              )}"
              class="flex items-center justify-center gap-2 w-full {colorClass} text-white py-3.5 rounded-2xl font-bold hover:brightness-110 transition-all shadow-lg shadow-indigo-100 group-hover:shadow-indigo-200"
            >
              <span>Buka Kelas</span>
              <ChevronRight size={18} />
            </a>
          </div>
        </div>
      </div>
    {:else}
      <div
        class="col-span-full py-20 bg-slate-50 border-2 border-dashed border-slate-200 rounded-[3rem] text-center flex flex-col items-center justify-center"
      >
        <div
          class="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-sm mb-4"
        >
          <BookOpen size={32} class="text-slate-300" />
        </div>
        <h3 class="text-lg font-bold text-slate-700">
          Belum Ada Mata Pelajaran
        </h3>
        <p class="text-slate-400 text-sm mt-1 max-w-md mx-auto">
          Sepertinya kamu belum terdaftar di mata pelajaran apapun. Hubungi
          gurumu jika ini kesalahan.
        </p>
      </div>
    {/each}
  </div>
</div>
