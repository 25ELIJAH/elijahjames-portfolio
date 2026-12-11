<script setup lang="ts">
defineProps<{ tagline?: boolean }>();
</script>

<template>
  <span class="brand" :class="{ 'brand-full': tagline }">
    <img class="brand-mark" src="/images/elicodes-logo.png" alt="Elicodes" width="742" height="192" />
    <span v-if="tagline" class="brand-tag" aria-hidden="true">
      <i></i><span>Software Development &amp; Digital Marketing</span><i></i>
    </span>
  </span>
</template>
