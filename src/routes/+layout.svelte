<script lang="ts">
  import "../app.css"; // Pastikan baris ini ada untuk memanggil Tailwind
  let { children } = $props();
</script>

<div class="min-h-screen bg-slate-50">
  {@render children()}
</div>