<script lang="ts">
  import { enhance } from "$app/forms";
  let { data, form } = $props();
</script>

<div class="max-w-4xl mx-auto p-6">
  <header class="mb-8 flex justify-between items-start">
    <div>
      <a
        href="/dashboard-guru/kelas/{data.quiz.class_id}"
        class="text-indigo-600 font-bold">← Kembali</a
      >
      <h1 class="text-3xl font-black text-slate-800 mt-2">{data.quiz.title}</h1>
      <p class="text-slate-500">
        Status:
        <span
          class={data.quiz.is_active
            ? "text-green-600 font-bold"
            : "text-amber-600 font-bold"}
        >
          {data.quiz.is_active
            ? "🟢 Siap Dikerjakan"
            : "🟠 Draft (Belum Publish)"}
        </span>
      </p>
    </div>

    <form method="POST" action="?/togglePublish" use:enhance>
      <button
        type="submit"
        class="px-6 py-3 rounded-2xl font-bold text-white transition-all
            {data.quiz.is_active
          ? 'bg-slate-500 hover:bg-slate-600'
          : 'bg-green-600 hover:bg-green-700 shadow-lg shadow-green-100'}"
      >
        {data.quiz.is_active ? "Tarik (Jadikan Draft)" : "🚀 Publikasikan Kuis"}
      </button>
    </form>
  </header>

  <section
    class="bg-white p-8 rounded-[2rem] border-2 border-slate-100 shadow-sm mb-10"
  >
    <h2 class="text-xl font-bold mb-6 flex items-center gap-2">
      <span>➕</span> Tambah Butir Soal
    </h2>

    <form method="POST" action="?/addQuestion" use:enhance class="space-y-4">
      <div>
        <label class="block text-sm font-bold text-slate-600 mb-2"
          >Pertanyaan</label
        >
        <textarea
          name="question_text"
          class="w-full p-4 border rounded-2xl bg-slate-50"
          rows="3"
          placeholder="Ketik soal di sini..."
          required
        ></textarea>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        {#each ["a", "b", "c", "d"] as opt}
          <div
            class="flex items-center gap-3 p-3 border rounded-2xl bg-slate-50"
          >
            <input
              type="radio"
              name="correct_option"
              value={opt.toUpperCase()}
              required
            />
            <span class="font-bold text-indigo-600 uppercase">{opt}:</span>
            <input
              name="option_{opt}"
              type="text"
              class="flex-1 bg-transparent outline-none text-sm"
              placeholder="Opsi {opt.toUpperCase()}"
              required
            />
          </div>
        {/each}
      </div>
      <p class="text-xs text-slate-400">
        *Pilih bulatan di samping huruf untuk menentukan Kunci Jawaban.
      </p>

      <button
        type="submit"
        class="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
      >
        Simpan Soal
      </button>
    </form>
  </section>

  <section class="space-y-6">
    <h2 class="text-xl font-bold text-slate-700">
      Daftar Soal ({data.questions.length})
    </h2>
    {#each data.questions as q, i}
      <div
        class="bg-white p-6 rounded-[2rem] border-2 border-slate-100 relative group"
      >
        <form
          method="POST"
          action="?/deleteQuestion"
          use:enhance
          class="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all"
        >
          <input type="hidden" name="id" value={q.id} />
          <button class="text-red-400 hover:text-red-600">🗑️ Hapus</button>
        </form>

        <div class="flex gap-4">
          <span
            class="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-500 text-sm"
            >{i + 1}</span
          >
          <div class="flex-1">
            <p class="font-bold text-slate-800 mb-4">{q.question_text}</p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
              {#each [["A", q.option_a], ["B", q.option_b], ["C", q.option_c], ["D", q.option_d]] as [label, val]}
                <div
                  class="text-sm p-2 rounded-xl {q.correct_option === label
                    ? 'bg-green-50 text-green-700 border border-green-200 font-bold'
                    : 'text-slate-500'}"
                >
                  {label}. {val}
                </div>
              {/each}
            </div>
          </div>
        </div>
      </div>
    {/each}
  </section>
</div>
