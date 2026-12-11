<script setup lang="ts">
defineProps<{ label: string; title: string; image: string; alt: string; position?: string }>();
</script>

<template>
  <section class="page-hero">
    <img class="page-hero-photo" :src="image" :alt="alt" :style="{ objectPosition: position || '50% 25%' }" width="1200" height="1600" fetchpriority="high" />
    <div class="wrap page-hero-inner">
      <div class="page-hero-text">
        <p class="page-hero-label">{{ label }}</p>
        <h1 class="page-hero-title">{{ title }}</h1>
        <span class="page-hero-rule" aria-hidden="true"></span>
        <slot />
      </div>
    </div>
  </section>
</template>
