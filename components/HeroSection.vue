<script setup lang="ts">
import { profile, settings } from "~/data/site";

const failed = ref(false);
const img = ref<HTMLImageElement | null>(null);

// The image may fail before hydration, so @error never fires; check on mount too.
onMounted(() => {
  if (img.value && img.value.complete && img.value.naturalWidth === 0) failed.value = true;
});
</script>

<template>
  <section class="hero">
    <div class="wrap hero-grid">
      <div class="hero-text">
        <p class="hello">Hi, welcome</p>
        <h1>
          <span class="h1-line">I'm {{ profile.name }},</span>
          <span class="h1-line h1-role">a <TypeWriter :words="profile.rotating" /></span>
        </h1>
        <p class="lead">{{ profile.tagline }}</p>
        <div class="actions">
          <a class="btn" href="#projects">View my work</a>
          <a class="btn btn-outline" href="#contact">Contact me</a>
          <a v-if="settings.cv" class="btn btn-outline" :href="settings.cv" download>Download CV</a>
        </div>
        <SocialLinks class="hero-socials" />
      </div>

      <div class="hero-photo">
        <div v-if="failed" class="photo-fallback">{{ profile.initials }}</div>
        <img
          v-else
          ref="img"
          :src="profile.photo"
          :alt="`Portrait of ${profile.name}`"
          decoding="async"
          fetchpriority="high"
          @error="failed = true"
        />
      </div>
    </div>
  </section>
</template>
