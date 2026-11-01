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
  <section class="wrap hero">
    <div class="hero-text">
      <div class="hero-rule" aria-hidden="true"></div>
      <h1>
        I'm {{ profile.name }},
        <span class="h1-role">a <TypeWriter :words="profile.rotating" /></span>
      </h1>
      <p class="lead">{{ profile.tagline }}</p>
      <a class="hero-down" href="#about" aria-label="Scroll to About">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9.5l6 6 6-6" /></svg>
      </a>
    </div>

    <div class="hero-photo">
      <div class="photo-frame">
        <div class="photo-clip">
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
    </div>

    <aside class="hero-side" aria-label="Quick links">
      <div class="side-block">
        <h2>About me</h2>
        <p>Software engineer and digital marketer building websites and the campaigns that bring people to them.</p>
        <a class="side-link" href="#about">Learn more <span aria-hidden="true">→</span></a>
      </div>
      <div class="side-block">
        <h2>My work</h2>
        <p>Websites and web apps I built, managed or helped develop, from schools to online marketplaces.</p>
        <a class="side-link" href="#projects">Browse projects <span aria-hidden="true">→</span></a>
      </div>
      <div class="side-block">
        <h2>Follow me</h2>
        <SocialLinks />
        <a v-if="settings.cv" class="side-link" :href="settings.cv" download>Download CV <span aria-hidden="true">→</span></a>
      </div>
    </aside>
  </section>
</template>
