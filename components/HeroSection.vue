<script setup lang="ts">
import { profile, settings } from "~/data/site";
</script>

<template>
  <section class="hero">
    <div class="wrap hero-inner">
      <p class="hero-hi">{{ settings.christmas ? "🎄 Merry Christmas and happy new year" : "Hello, welcome to my portfolio" }}</p>
      <h1>
        <span class="h1-line">I am {{ profile.name }}.</span>
        <span class="h1-line h1-role">I am a <TypeWriter :words="profile.rotating" /></span>
      </h1>
      <p class="lead">{{ profile.tagline }}</p>
      <div class="actions">
        <a class="btn" href="#projects">View my work</a>
        <a class="btn btn-outline" href="#contact">Contact me</a>
        <a v-if="settings.cv" class="btn btn-outline" :href="settings.cv" download>Download CV</a>
      </div>
      <SocialLinks />
      <a class="hero-down" href="#about" aria-label="Scroll to About">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9.5l6 6 6-6" /></svg>
      </a>
    </div>
  </section>
</template>
