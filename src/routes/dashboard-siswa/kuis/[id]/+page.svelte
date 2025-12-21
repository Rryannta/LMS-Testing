<script lang="ts">
  import { enhance } from "$app/forms";
  import { onMount } from "svelte";

  let { data } = $props();
  let timeLeft = $state(data.quiz.duration_minutes * 60); // detik
  let formElement: HTMLFormElement;

  // Format waktu mm:ss
  let timerDisplay = $derived(
    `${Math.floor(timeLeft / 60)}:${(timeLeft % 60).toString().padStart(2, "0")}`
  );

  onMount(() => {
    const timer = setInterval(() => {
      if (timeLeft > 0) {
        timeLeft--;
      } else {
        clearInterval(timer);
        alert("Waktu habis! Kuis akan dikirim otomatis.");
        formElement.requestSubmit(); // Auto submit
      }
    }, 1000);

    return () => clearInterval(timer);
  });
</script>

<div class="min-h-screen bg-slate-50 pb-20">
  <div
    class="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex justify-between items-center"
  >
    <div>
      <h1 class="font-black text-slate-800 line-clamp-1">{data.quiz.title}</h1>
      <p class="text-xs text-slate-500 font-bold uppercase tracking-widest">
        {data.quiz.subject_name}
      </p>
    </div>
    <div
      class="bg-red-50 px-4 py-2 rounded-2xl border-2 border-red-100 flex items-center gap-2"
    >
      <span class="text-red-500 font-black text-xl tabular-nums"
        >{timerDisplay}</span
      >
      <span class="text-red-300 text-[10px] font-bold uppercase leading-none"
        >Sisa<br />Waktu</span
      >
    </div>
  </div>

  <div class="max-w-3xl mx-auto p-6 mt-6">
    <form
      method="POST"
      action="?/submitKuis"
      bind:this={formElement}
      use:enhance
    >
      {#each data.quiz.quiz_questions as q, i}
        <div
          class="bg-white rounded-[2rem] p-8 border-2 border-slate-100 shadow-sm mb-6"
        >
          <div class="flex gap-4 mb-6">
            <span
              class="w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center font-black shrink-0"
            >
              {i + 1}
            </span>
            <p class="text-lg font-bold text-slate-800 mt-1">
              {@html q.question_text}
            </p>
          </div>

          <div class="space-y-3 ml-14">
            {#each ["A", "B", "C", "D"] as opt}
              {@const optionKey = `option_${opt.toLowerCase()}`}
              <label
                class="flex items-center gap-4 p-4 rounded-2xl border-2 border-slate-50 hover:border-indigo-200 hover:bg-indigo-50/50 transition-all cursor-pointer group"
              >
                <input
                  type="radio"
                  name="question-{q.id}"
                  value={opt}
                  required
                  class="w-5 h-5 text-indigo-600 focus:ring-indigo-500"
                />
                <span
                  class="text-slate-600 font-medium group-hover:text-indigo-700"
                >
                  <span class="font-black mr-2 text-indigo-300">{opt}.</span>
                  {q[optionKey]}
                </span>
              </label>
            {/each}
          </div>
        </div>
      {/each}

      <div class="mt-10 flex justify-center">
        <button
          type="submit"
          class="bg-indigo-600 text-white px-12 py-4 rounded-2xl font-black text-lg hover:bg-indigo-700 hover:scale-105 transition-all shadow-xl shadow-indigo-100"
        >
          Selesai & Kumpulkan
        </button>
      </div>
    </form>
  </div>
</div>

<style>
  /* Hilangkan ring default untuk tampilan lebih clean */
  input[type="radio"]:focus {
    outline: none;
  }
</style>
