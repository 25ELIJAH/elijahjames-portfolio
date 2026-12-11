<script setup lang="ts">
import { heroVideos } from "~/data/site";

// Plays the city clips one after another, cross-fading between two stacked <video> elements.
const clips = heroVideos;
const a = ref<HTMLVideoElement | null>(null);
const b = ref<HTMLVideoElement | null>(null);
const front = ref(0);
const ready = ref(false);
let idx = 0;
let swapping = false;

const els = () => [a.value, b.value];

function start(el: HTMLVideoElement, i: number) {
  el.src = clips[i % clips.length].src;
  el.load();
  return el.play().catch(() => {});
}

function onTime(e: Event, which: number) {
  const v = e.target as HTMLVideoElement;
  if (clips.length < 2 || swapping || front.value !== which || !v.duration) return;
  if (v.duration - v.currentTime > 1.4) return;
  swapping = true;
  idx++;
  const next = els()[1 - which] as HTMLVideoElement;
  next.addEventListener("playing", () => {
    front.value = 1 - which;
    swapping = false;
  }, { once: true });
  start(next, idx);
}

onMounted(() => {
  if (!clips.length) return;
  const saver = (navigator as unknown as { connection?: { saveData?: boolean } }).connection?.saveData;
  if (saver) return;
  const first = els()[0];
  if (!first) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    // No movement for these visitors: show the first frame of the first clip as a still image.
    first.addEventListener("loadeddata", () => (ready.value = true), { once: true });
    first.src = clips[0].src;
    first.load();
    return;
  }
  first.addEventListener("playing", () => (ready.value = true), { once: true });
  start(first, 0);
});
</script>

<template>
  <div class="backdrop" aria-hidden="true">
    <div class="backdrop-fallback"></div>
    <template v-if="clips.length">
      <video ref="a" :class="{ on: ready && front === 0 }" muted playsinline preload="auto" :loop="clips.length < 2" @timeupdate="onTime($event, 0)"></video>
      <video ref="b" :class="{ on: ready && front === 1 }" muted playsinline preload="none" @timeupdate="onTime($event, 1)"></video>
    </template>
    <div class="backdrop-shade"></div>
  </div>
</template>
