<script setup lang="ts">
import { profile, projects, experience } from "~/data/site";

const years = new Date().getFullYear() - profile.since;
const companies = new Set(experience.map((e: { company: string }) => e.company)).size;
</script>

<template>
  <section id="about" class="wrap section">
    <div class="about-grid">
      <RevealBlock>
        <p class="kicker">About me</p>
        <h2>Code and marketing, together</h2>
        <p class="about-text">{{ profile.about }}</p>
      </RevealBlock>
      <RevealBlock>
        <div class="about-side">
          <div class="stats">
            <div class="stat"><strong>{{ years }}+</strong><span>Years of<br />experience</span></div>
            <div class="stat"><strong>{{ projects.length }}</strong><span>Software<br />projects</span></div>
            <div class="stat"><strong>{{ companies }}</strong><span>Companies<br />worked with</span></div>
          </div>
          <p>I work across the whole journey: building the site, then planning the campaigns that get it found, used and paid for.</p>
        </div>
      </RevealBlock>
    </div>

    <div class="duo">
      <RevealBlock>
        <div class="card">
          <h3>Software Engineer</h3>
          <p>I design and build fast, clean websites and web apps, from the interface to the API behind it.</p>
        </div>
      </RevealBlock>
      <RevealBlock>
        <div class="card">
          <h3>Digital Marketer</h3>
          <p>I plan and run SEO, social and email campaigns that bring in the right visitors and turn them into customers.</p>
        </div>
      </RevealBlock>
    </div>
  </section>
</template>
