<script setup lang="ts">
import { profile, projects, experience } from "~/data/site";

const years = new Date().getFullYear() - profile.since;
const companies = new Set(experience.map((e: { company: string }) => e.company)).size;
const stats = [
  { n: `${years}+`, label: "Years of experience" },
  { n: String(projects.length), label: "Software projects" },
  { n: String(companies), label: "Companies worked with" },
];
</script>

<template>
  <section class="home-hero" aria-label="Introduction">
    <VideoBackdrop />

    <div class="wrap home-hero-inner">
      <div class="home-hero-text">
        <p class="hero-kicker">Based in Kenya</p>
        <h1>{{ profile.name }}</h1>
        <p class="home-hero-role">
          <span>{{ profile.rotating[0] }}</span>
          <span>&amp; {{ profile.rotating[1] }}</span>
        </p>
        <p class="home-hero-lead">{{ profile.tagline }}</p>
        <div class="home-hero-actions">
          <NuxtLink to="/work" class="btn">View my work</NuxtLink>
          <NuxtLink to="/get-in-touch" class="btn btn-ghost">Let's talk</NuxtLink>
        </div>
        <ul class="home-hero-stats">
          <li v-for="s in stats" :key="s.label"><strong>{{ s.n }}</strong><span>{{ s.label }}</span></li>
        </ul>
      </div>
    </div>

    <img class="home-hero-person" src="/images/hero-cut.webp" :alt="`${profile.name}, ${profile.role}`" width="778" height="1115" fetchpriority="high" />
  </section>
</template>
