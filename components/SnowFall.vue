<script setup lang="ts">
// Falling snow for the Christmas theme. Flakes are made on the client only, so the
// random positions never cause a server/browser mismatch.
const flakes = ref<{ left: number; size: number; dur: number; delay: number; drift: number; op: number }[]>([]);

onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const count = window.innerWidth < 700 ? 22 : 42;
  flakes.value = Array.from({ length: count }, () => ({
    left: Math.random() * 100,
    size: 3 + Math.random() * 6,
    dur: 9 + Math.random() * 12,
    delay: -Math.random() * 20,
    drift: (Math.random() - 0.5) * 80,
    op: 0.45 + Math.random() * 0.45,
  }));
});
</script>

<template>
  <div class="snow" aria-hidden="true">
    <i
      v-for="(f, i) in flakes"
      :key="i"
      :style="{ left: f.left + '%', width: f.size + 'px', height: f.size + 'px', opacity: f.op, animationDuration: f.dur + 's', animationDelay: f.delay + 's', '--drift': f.drift + 'px' }"
    ></i>
  </div>
</template>
