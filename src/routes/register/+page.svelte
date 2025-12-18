<script lang="ts">
    import { supabase } from '$lib/supabaseClient';
    let { data } = $props();

    let email = $state('');
    let password = $state('');
    let fullName = $state('');
    let nisnNip = $state('');
    let selectedClass = $state('');
    let role = $state('siswa');

    async function handleRegister() {
        const { data: authData, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: fullName,
                    nisn_nip: nisnNip,
                    role: role,
                    class_id: role === 'siswa' ? parseInt(selectedClass) : null
                }
            }
        });

        if (error) {
            alert("Error: " + error.message);
        } else {
            alert("Registrasi Berhasil! Data sudah masuk ke database.");
            window.location.href = '/login';
        }
    }
</script>

<div class="min-h-screen bg-slate-50 flex items-center justify-center p-4">
    <form onsubmit={(e) => { e.preventDefault(); handleRegister(); }} class="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border border-slate-200 space-y-4">
        <h2 class="text-2xl font-bold text-center text-slate-800">Daftar Akun TKJ</h2>
        
        <div class="flex bg-slate-100 p-1 rounded-md mb-4">
            <button type="button" onclick={() => role = 'siswa'} class="flex-1 py-1 rounded {role === 'siswa' ? 'bg-white shadow text-blue-600' : 'text-slate-500'}">Siswa</button>
            <button type="button" onclick={() => role = 'guru'} class="flex-1 py-1 rounded {role === 'guru' ? 'bg-white shadow text-blue-600' : 'text-slate-500'}">Guru</button>
        </div>

        <input bind:value={fullName} type="text" placeholder="Nama Lengkap" class="w-full p-2 border rounded" required />
        <input bind:value={nisnNip} type="text" placeholder={role === 'siswa' ? "NISN" : "NIP"} class="w-full p-2 border rounded" required />
        <input bind:value={email} type="email" placeholder="Email" class="w-full p-2 border rounded" required />
        <input bind:value={password} type="password" placeholder="Password" class="w-full p-2 border rounded" required />

        {#if role === 'siswa'}
            <select bind:value={selectedClass} class="w-full p-2 border rounded" required>
                <option value="">-- Pilih Kelas --</option>
                {#each data.classes as item}
                    <option value={item.id}>{item.name}</option>
                {/each}
            </select>
        {/if}

        <button type="submit" class="w-full bg-blue-600 text-white py-2 rounded font-bold hover:bg-blue-700">Daftar</button>
        <p class="text-center text-sm text-slate-500">Sudah punya akun? <a href="/login" class="text-blue-600">Login</a></p>
    </form>
</div>