<script setup lang="ts">
defineProps<{ label: string; title: string; cutout: string; alt: string; width: number; height: number }>();
</script>

<template>
  <section class="page-hero">
    <VideoBackdrop />
    <div class="wrap page-hero-inner">
      <div class="page-hero-text">
        <p class="page-hero-label">{{ label }}</p>
        <h1 class="page-hero-title">{{ title }}</h1>
        <span class="page-hero-rule" aria-hidden="true"></span>
        <slot />
      </div>
    </div>
    <img class="page-hero-person" :src="cutout" :alt="alt" :width="width" :height="height" fetchpriority="high" />
  </section>
</template>
