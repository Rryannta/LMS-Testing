<script lang="ts">
  import { enhance } from "$app/forms";
  import {
    ChevronLeft,
    FileText,
    UploadCloud,
    CheckCircle2,
    Clock,
    Calendar,
    User,
    FileCheck,
    AlertCircle,
  } from "lucide-svelte";

  let { data, form } = $props();

  // State untuk File Upload
  let selectedFileName = $state("");
  let isDragging = $state(false); // Efek visual saat drag file
  let isSubmitting = $state(false);

  function handleFileChange(e: Event) {
    const target = e.target as HTMLInputElement;
    if (target.files && target.files.length > 0) {
      selectedFileName = target.files[0].name;
    }
  }

  // Helper: Format Tanggal
  function formatDate(dateStr: string) {
    if (!dateStr) return "-";
    return new Date(dateStr).toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  // Helper: Deadline Color
  function getDeadlineStatus(dateStr: string) {
    if (!dateStr) return "text-slate-500";
    const deadline = new Date(dateStr);
    const now = new Date();
    const diff = Math.ceil(
      (deadline.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (diff < 0) return "text-red-500 bg-red-50"; // Terlewat
    if (diff <= 2) return "text-orange-500 bg-orange-50"; // Mepet
    return "text-green-600 bg-green-50"; // Masih lama
  }
</script>

<div class="max-w-6xl mx-auto space-y-6">
  <div>
    <a
      href="/dashboard-siswa/tugas"
      class="inline-flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors font-bold text-sm group"
    >
      <span
        class="p-2 bg-white rounded-full border border-slate-200 group-hover:border-indigo-200 group-hover:bg-indigo-50 transition-all"
      >
        <ChevronLeft size={16} />
      </span>
      Kembali ke Daftar Tugas
    </a>
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
    <div class="lg:col-span-2 space-y-6">
      <div
        class="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100"
      >
        <div class="flex items-start gap-4 mb-6">
          <div
            class="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 shrink-0"
          >
            <FileText size={28} strokeWidth={1.5} />
          </div>
          <div>
            <h1
              class="text-2xl md:text-3xl font-extrabold text-slate-800 leading-tight"
            >
              {data.assignment?.title}
            </h1>
            <div class="flex flex-wrap items-center gap-4 mt-2">
              <div
                class="flex items-center gap-1.5 text-xs font-bold text-slate-500 bg-slate-50 px-3 py-1.5 rounded-full"
              >
                <User size={14} />
                {data.assignment?.profiles?.full_name || "Guru Pengampu"}
              </div>
              {#if data.assignment?.due_date}
                <div
                  class="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full {getDeadlineStatus(
                    data.assignment.due_date
                  )}"
                >
                  <Calendar size={14} />
                  Tenggat: {formatDate(data.assignment.due_date)}
                </div>
              {/if}
            </div>
          </div>
        </div>

        <hr class="border-slate-100 mb-6" />

        <div
          class="prose prose-slate max-w-none prose-p:leading-relaxed prose-li:marker:text-indigo-500"
        >
          <h3
            class="text-sm font-black uppercase tracking-widest text-slate-400 mb-4"
          >
            Instruksi Pengerjaan
          </h3>
          <p class="whitespace-pre-line text-slate-600 text-base">
            {data.assignment?.description ||
              "Tidak ada deskripsi khusus untuk tugas ini."}
          </p>
        </div>
      </div>
    </div>

    <div class="lg:col-span-1 lg:sticky lg:top-8 space-y-6">
      <div
        class="bg-white p-6 rounded-[2rem] shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-slate-100 relative overflow-hidden"
      >
        {#if data.submission?.grade !== null && data.submission?.grade !== undefined}
          <div class="text-center py-6">
            <div
              class="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-50 text-green-600 mb-4 shadow-sm border border-green-100"
            >
              {@render TrophyIcon(data.submission.grade)}
            </div>
            <p
              class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1"
            >
              Nilai Akhir
            </p>
            <h2 class="text-6xl font-black text-slate-800 mb-4">
              {data.submission.grade}
            </h2>
            <div
              class="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-xl text-xs font-bold"
            >
              🎉 Tugas Selesai & Dinilai
            </div>
            <p class="text-xs text-slate-400 mt-4 px-4">
              Guru memberikan nilai ini pada {formatDate(
                data.submission.created_at
              )}
            </p>
          </div>
        {:else if data.submission}
          <div class="text-center py-8">
            <div
              class="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-bounce"
            >
              <CheckCircle2 size={32} />
            </div>
            <h3 class="font-bold text-slate-800 text-lg">
              Berhasil Dikumpulkan!
            </h3>
            <p class="text-slate-500 text-sm mt-2 mb-6 leading-relaxed">
              Jawaban kamu sudah aman di server. Guru akan segera memeriksanya.
            </p>

            <div
              class="bg-slate-50 rounded-xl p-4 text-left border border-slate-100"
            >
              <p class="text-[10px] font-bold text-slate-400 uppercase mb-1">
                File Terkirim
              </p>
              <div class="flex items-center gap-3">
                <FileCheck size={20} class="text-indigo-500" />
                <span class="text-xs font-bold text-slate-700 truncate flex-1">
                  {data.submission.file_path.split("/").pop()}
                </span>
              </div>
            </div>
          </div>
        {:else}
          <div class="mb-4">
            <h3 class="font-extrabold text-slate-800 text-lg">
              Upload Jawaban
            </h3>
            <p class="text-slate-400 text-xs font-medium">
              Format: PDF, DOCX, atau JPG (Max 5MB)
            </p>
          </div>

          <form
            method="POST"
            action="?/submitTask"
            use:enhance={() => {
              isSubmitting = true;
              return async ({ update }) => {
                await update();
                isSubmitting = false;
              };
            }}
            enctype="multipart/form-data"
            class="space-y-4"
          >
            <div class="relative group">
              <input
                name="submissionFile"
                type="file"
                id="fileInput"
                class="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                onchange={handleFileChange}
                ondragenter={() => (isDragging = true)}
                ondragleave={() => (isDragging = false)}
                ondrop={() => (isDragging = false)}
                required
              />

              <div
                class="border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300
                                {isDragging
                  ? 'border-indigo-500 bg-indigo-50'
                  : 'border-slate-200 bg-slate-50 group-hover:border-indigo-300'}
                                {selectedFileName
                  ? 'bg-indigo-50/50 border-indigo-400'
                  : ''}"
              >
                {#if selectedFileName}
                  <div
                    class="flex flex-col items-center animate-in fade-in zoom-in"
                  >
                    <FileText size={32} class="text-indigo-600 mb-2" />
                    <p
                      class="text-xs font-bold text-slate-700 break-all line-clamp-2"
                    >
                      {selectedFileName}
                    </p>
                    <p class="text-[10px] text-indigo-500 mt-1 font-bold">
                      Klik untuk ganti
                    </p>
                  </div>
                {:else}
                  <div class="flex flex-col items-center text-slate-400">
                    <UploadCloud
                      size={32}
                      class="mb-2 group-hover:text-indigo-500 transition-colors"
                    />
                    <span class="text-xs font-bold group-hover:text-slate-600"
                      >Klik atau Tarik File</span
                    >
                  </div>
                {/if}
              </div>
            </div>

            {#if form?.message}
              <div
                class="flex items-center gap-2 bg-red-50 text-red-600 p-3 rounded-xl text-xs font-bold"
              >
                <AlertCircle size={16} />
                {form.message}
              </div>
            {/if}

            <button
              type="submit"
              disabled={isSubmitting}
              class="w-full bg-slate-900 text-white py-3.5 rounded-xl font-bold hover:bg-indigo-600 hover:shadow-lg hover:shadow-indigo-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
            >
              {#if isSubmitting}
                <span
                  class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"
                ></span>
                Mengirim...
              {:else}
                Kirim Jawaban
              {/if}
            </button>
          </form>
        {/if}
      </div>

      {#if !data.submission}
        <div
          class="bg-blue-50 p-4 rounded-2xl flex gap-3 items-start border border-blue-100"
        >
          <AlertCircle size={18} class="text-blue-500 shrink-0 mt-0.5" />
          <p class="text-xs text-blue-700 leading-relaxed font-medium">
            Pastikan file sudah benar sebelum dikirim. Anda tidak dapat
            mengubahnya setelah dinilai.
          </p>
        </div>
      {/if}
    </div>
  </div>
</div>

{#snippet TrophyIcon(grade: number)}
  {#if grade >= 90}
    🏆
  {:else if grade >= 75}
    🌟
  {:else}
    📝
  {/if}
{/snippet}
