<script lang="ts">
    import type { PageData } from './$types';

    // Gunakan destructuring langsung dari props
    let { data }: { data: PageData } = $props();

    // Gunakan optional chaining untuk keamanan
    const profile = data.profile;
    const namaSiswa = profile?.full_name ?? 'Siswa';
    
    // Untuk mengakses classes, gunakan casting tipe spesifik atau abaikan peringatan jika sudah yakin
    // @ts-ignore
    const namaKelas = profile?.classes?.name ?? 'Tanpa Kelas';

    const menus = [
        { title: 'Tugas Terkini', icon: '📝', desc: 'Cek tugas & upload file', color: 'bg-blue-500', link: '/dashboard-siswa/tugas' },
        { title: 'Uji Kompetensi', icon: '✏️', desc: 'Kuis & Ujian online', color: 'bg-orange-500', link: '/dashboard-siswa/ujian' },
        { title: 'Info Pengumuman', icon: '📢', desc: 'Info terbaru dari guru', color: 'bg-green-500', link: '/dashboard-siswa/pengumuman' },
        { title: 'Materi TKJ', icon: '📚', desc: 'E-book & Video Tutorial', color: 'bg-purple-500', link: '/dashboard-siswa/materi' },
    ];
</script>

<div class="max-w-5xl mx-auto p-6">
    <header class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
            <h1 class="text-3xl font-bold text-slate-800">Halo, {namaSiswa}! 👋</h1>
            <p class="text-slate-500 font-medium">Siswa Aktif — <span class="text-blue-600">{namaKelas}</span></p>
        </div>
        
        <form method="POST" action="/logout">
            <button type="submit" class="px-5 py-2 bg-red-50 text-red-600 rounded-xl font-bold hover:bg-red-100 transition-all border border-red-100">
                Keluar Aplikasi
            </button>
        </form>
    </header>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        {#each menus as menu}
            <a href={menu.link} class="group bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md hover:border-blue-400 transition-all flex items-center gap-5">
                <div class="{menu.color} w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-inner text-white">
                    {menu.icon}
                </div>
                <div>
                    <h3 class="font-bold text-xl text-slate-800 group-hover:text-blue-600 transition-colors">{menu.title}</h3>
                    <p class="text-slate-500 text-sm leading-relaxed">{menu.desc}</p>
                </div>
            </a>
        {/each}
    </div>

    <div class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-slate-800 text-white p-6 rounded-2xl">
            <p class="text-slate-400 text-sm mb-1">NISN Terdaftar</p>
            <p class="text-xl font-mono">{data.profile?.nisn_nip ?? '-'}</p>
        </div>
        <div class="md:col-span-2 bg-blue-600 text-white p-6 rounded-2xl flex items-center justify-between">
            <div>
                <h4 class="font-bold text-lg">Siap Belajar Hari Ini?</h4>
                <p class="text-blue-100 text-sm">Pastikan koneksi internet stabil saat mengerjakan ujian.</p>
            </div>
            <span class="text-4xl">🚀</span>
        </div>
    </div>
</div>