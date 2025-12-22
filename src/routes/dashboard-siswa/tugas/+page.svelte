<script lang="ts">
  import {
    ClipboardList,
    CheckCircle2,
    AlertCircle,
    ChevronRight,
    Clock,
    FileText,
  } from "lucide-svelte";

  let { data } = $props();

  // STATE: Filter Status (all | pending | submitted)
  let filterStatus = $state("all");

  // --- LOGIKA DATA (Sesuai struktur nested Anda) ---

  // 1. Hitung Statistik untuk Bento Grid
  let stats = $derived({
    total: data.assignments.length,
    // Dianggap belum jika array submissions kosong
    pending: data.assignments.filter((a) => a.submissions.length === 0).length,
    // Dianggap selesai jika array submissions ada isinya
    submitted: data.assignments.filter((a) => a.submissions.length > 0).length,
  });

  // 2. Filter Daftar Tugas untuk Ditampilkan
  let filteredTasks = $derived(
    filterStatus === "all"
      ? data.assignments
      : filterStatus === "pending"
        ? data.assignments.filter((a) => a.submissions.length === 0)
        : data.assignments.filter((a) => a.submissions.length > 0)
  );

  // Helper: Cek Nilai / Status Text
  function getTaskStatus(task: any) {
    if (task.submissions.length === 0) {
      return {
        label: "Belum Dikerjakan",
        color: "bg-orange-100 text-orange-600",
        icon: Clock,
      };
    }

    const sub = task.submissions[0]; // Ambil submission pertama
    if (sub.grade) {
      return {
        label: `Nilai: ${sub.grade}`,
        color: "bg-green-100 text-green-700",
        icon: CheckCircle2,
      };
    }

    return {
      label: "Menunggu Dinilai",
      color: "bg-blue-100 text-blue-700",
      icon: FileText,
    };
  }

  // Helper: Format Tanggal
  function formatDate(dateStr: string) {
    if (!dateStr) return "-";
    return new Date(dateStr).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
    });
  }
</script>

<div class="space-y-8 max-w-5xl mx-auto">
  <div>
    <a
      href="/dashboard-siswa"
      class="inline-flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors font-bold text-sm group"
    >
      <span
        class="p-2 bg-white rounded-full border border-slate-200 group-hover:border-indigo-200 group-hover:bg-indigo-50 transition-all"
      >
        <ChevronRight class="rotate-180" size={16} />
      </span>
      Kembali ke Dashboard
    </a>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
    <div
      class="bg-indigo-600 rounded-[2rem] p-6 text-white relative overflow-hidden shadow-lg shadow-indigo-200 group"
    >
      <div class="relative z-10">
        <p class="text-indigo-200 text-xs font-bold uppercase tracking-widest">
          Total Tugas
        </p>
        <h2 class="text-4xl font-extrabold mt-1">{stats.total}</h2>
      </div>
      <ClipboardList
        class="absolute -right-4 -bottom-4 text-indigo-500 w-24 h-24 opacity-50 rotate-12 group-hover:scale-110 transition-transform"
      />
    </div>

    <div
      class="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm relative overflow-hidden group hover:border-orange-200 transition-colors"
    >
      <div>
        <p
          class="text-slate-400 text-xs font-bold uppercase tracking-widest group-hover:text-orange-500 transition-colors"
        >
          Perlu Dikerjakan
        </p>
        <h2 class="text-4xl font-extrabold mt-1 text-slate-800">
          {stats.pending}
        </h2>
      </div>
      <div
        class="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center text-orange-500"
      >
        <AlertCircle size={24} />
      </div>
    </div>

    <div
      class="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm relative overflow-hidden group hover:border-green-200 transition-colors"
    >
      <div>
        <p
          class="text-slate-400 text-xs font-bold uppercase tracking-widest group-hover:text-green-600 transition-colors"
        >
          Selesai
        </p>
        <h2 class="text-4xl font-extrabold mt-1 text-slate-800">
          {stats.submitted}
        </h2>
      </div>
      <div
        class="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-500"
      >
        <CheckCircle2 size={24} />
      </div>
    </div>
  </div>

  <div class="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
    <button
      onclick={() => (filterStatus = "all")}
      class="px-5 py-2.5 rounded-full text-sm font-bold transition-all border whitespace-nowrap
            {filterStatus === 'all'
        ? 'bg-slate-800 text-white border-slate-800 shadow-lg shadow-slate-200'
        : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300'}"
    >
      Semua Tugas
    </button>
    <button
      onclick={() => (filterStatus = "pending")}
      class="px-5 py-2.5 rounded-full text-sm font-bold transition-all border flex items-center gap-2 whitespace-nowrap
            {filterStatus === 'pending'
        ? 'bg-orange-500 text-white border-orange-500 shadow-lg shadow-orange-200'
        : 'bg-white text-slate-500 border-slate-200 hover:border-orange-200 hover:text-orange-500'}"
    >
      ⏳ Belum Dikerjakan ({stats.pending})
    </button>
    <button
      onclick={() => (filterStatus = "submitted")}
      class="px-5 py-2.5 rounded-full text-sm font-bold transition-all border flex items-center gap-2 whitespace-nowrap
            {filterStatus === 'submitted'
        ? 'bg-green-600 text-white border-green-600 shadow-lg shadow-green-200'
        : 'bg-white text-slate-500 border-slate-200 hover:border-green-200 hover:text-green-600'}"
    >
      ✅ Selesai ({stats.submitted})
    </button>
  </div>

  <div class="grid grid-cols-1 gap-4">
    {#each filteredTasks as task}
      {@const isDone = task.submissions.length > 0}
      {@const statusInfo = getTaskStatus(task)}

      <div
        class="group bg-white p-5 rounded-[1.5rem] border border-slate-100 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all relative overflow-hidden"
      >
        <div
          class="absolute left-0 top-0 bottom-0 w-1.5 {isDone
            ? 'bg-green-500'
            : 'bg-orange-500'}"
        ></div>

        <div class="flex flex-col md:flex-row md:items-center gap-5 pl-3">
          <div
            class="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0
                        {isDone
              ? 'bg-green-50 text-green-600'
              : 'bg-orange-50 text-orange-500'}"
          >
            <ClipboardList size={28} strokeWidth={1.5} />
          </div>

          <div class="flex-1 min-w-0">
            <div class="flex flex-wrap items-center gap-2 mb-1">
              <span
                class="text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-lg bg-slate-100 text-slate-500"
              >
                {task.profiles?.full_name || "Guru"}
              </span>
              {#if !isDone}
                <span
                  class="flex items-center gap-1 text-[10px] font-bold text-red-500 bg-red-50 px-2 py-1 rounded-lg"
                >
                  <Clock size={10} /> Deadline: {formatDate(task.due_date)}
                </span>
              {/if}
            </div>
            <h3
              class="text-lg font-extrabold text-slate-800 truncate group-hover:text-indigo-600 transition-colors"
            >
              {task.title}
            </h3>
            <p class="text-sm text-slate-400 font-medium truncate mt-0.5">
              {task.description || "Tidak ada deskripsi tambahan."}
            </p>
          </div>

          <div
            class="flex items-center justify-between md:justify-end gap-3 mt-2 md:mt-0 w-full md:w-auto border-t md:border-t-0 border-slate-50 pt-3 md:pt-0"
          >
            <div
              class="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold {statusInfo.color}"
            >
              <statusInfo.icon size={14} />
              {statusInfo.label}
            </div>

            <a
              href="/dashboard-siswa/tugas/{task.id}"
              class="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
            >
              <ChevronRight size={20} />
            </a>
          </div>
        </div>
      </div>
    {:else}
      <div
        class="text-center py-20 bg-white rounded-[2rem] border-2 border-dashed border-slate-100"
      >
        <div
          class="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300"
        >
          <ClipboardList size={40} />
        </div>
        <h3 class="text-lg font-bold text-slate-800">
          Tidak ada tugas ditemukan
        </h3>
        <p class="text-slate-400 text-sm">Semua aman terkendali.</p>
      </div>
    {/each}
  </div>
</div>
