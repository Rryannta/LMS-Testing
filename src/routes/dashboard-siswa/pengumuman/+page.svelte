<script lang="ts">
  // Definisikan tipe data agar tidak merah
  interface Announcement {
    id: number;
    created_at: string;
    title: string;
    content: string;
    is_urgent: boolean;
    profiles: {
      full_name: string;
    } | null;
  }

  let { data } = $props<{
    data: {
      profile: any;
      announcements: Announcement[];
    };
  }>();
</script>

<div class="max-w-4xl mx-auto">
  <header class="mb-8">
    <h1 class="text-3xl font-black text-slate-800">Pengumuman Kelas</h1>
    <p class="text-slate-500 font-medium">
      Informasi terbaru dari bapak/ibu guru untuk kelas {data.profile?.classes
        ?.name}
    </p>
  </header>

  <div class="space-y-6">
    {#each data.announcements as info}
      <div
        class="bg-white p-6 rounded-[2rem] border-2 {info.is_urgent
          ? 'border-amber-400 bg-amber-50'
          : 'border-slate-100'} shadow-sm"
      >
        <div class="flex justify-between items-start mb-4">
          <div>
            {#if info.is_urgent}
              <span
                class="bg-amber-500 text-white text-[10px] px-2 py-0.5 rounded-full font-black uppercase tracking-widest mb-2 inline-block"
                >Penting</span
              >
            {/if}
            <h3 class="text-xl font-black text-slate-800">{info.title}</h3>
            <p
              class="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1"
            >
              Oleh {info.profiles?.full_name} • {new Date(
                info.created_at
              ).toLocaleDateString("id-ID")}
            </p>
          </div>
        </div>
        <p class="text-slate-600 leading-relaxed whitespace-pre-line">
          {info.content}
        </p>
      </div>
    {:else}
      <div
        class="p-20 text-center border-4 border-dashed border-slate-100 rounded-[3rem]"
      >
        <p class="text-slate-300 font-bold">
          Belum ada pengumuman untuk saat ini.
        </p>
      </div>
    {/each}
  </div>
</div>
