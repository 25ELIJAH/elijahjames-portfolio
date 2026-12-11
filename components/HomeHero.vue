<script setup lang="ts">
import { profile } from "~/data/site";
</script>

<template>
  <section class="home-hero" aria-label="Introduction">
    <img class="home-hero-photo" src="/images/hero.webp" :alt="`${profile.name}, ${profile.role}`" width="1200" height="1600" fetchpriority="high" />
    <div class="wrap home-hero-inner">
      <div class="home-hero-text">
        <h1>{{ profile.name }}</h1>
        <p class="home-hero-role">
          <span>{{ profile.rotating[0] }}</span>
          <span>&amp; {{ profile.rotating[1] }}</span>
        </p>
      </div>
    </div>
  </section>
</template>
