<script setup lang="ts">
import { experience } from "~/data/site";

const seen = new Set<string>();
const logos = experience
  .filter((e: { logo?: string; company: string }) => e.logo && !seen.has(e.logo) && seen.add(e.logo))
  .map((e: { logo?: string; company: string }) => ({ src: e.logo as string, name: e.company }));
</script>

<template>
  <div class="worked">
    <div class="wrap worked-inner">
      <p class="worked-label">Previously worked with</p>
      <ul class="worked-logos">
        <li v-for="l in logos" :key="l.src"><img :src="l.src" :alt="l.name" loading="lazy" /></li>
      </ul>
    </div>
  </div>
</template>
