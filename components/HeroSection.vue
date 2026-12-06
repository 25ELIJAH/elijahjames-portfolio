<script setup lang="ts">
import { profile, contact, projects, settings } from "~/data/site";

const years = new Date().getFullYear() - profile.since;
</script>

<template>
  <section class="hero">
    <div class="wrap hero-grid">
      <div class="hero-text">
        <p class="hello">{{ profile.name }}</p>
        <h1>
          <span class="h1-line">A <TypeWriter :words="profile.rotating" /></span>
          <span class="h1-line h1-sub">who builds and grows businesses online.</span>
        </h1>
        <p class="lead">{{ profile.tagline }}</p>
        <div class="actions">
          <a class="btn" href="#projects">View my work</a>
          <a class="btn btn-outline" href="#contact">Contact me</a>
          <a v-if="settings.cv" class="btn btn-outline" :href="settings.cv" download>Download CV</a>
        </div>
        <SocialLinks class="hero-socials" />
      </div>

      <aside class="hero-card" aria-label="At a glance">
        <h2>At a glance</h2>
        <dl>
          <div><dt>Focus</dt><dd>{{ profile.focus }}</dd></div>
          <div><dt>Stack</dt><dd>{{ profile.stack.join(" · ") }}</dd></div>
          <div><dt>Experience</dt><dd>{{ years }}+ years</dd></div>
          <div><dt>Projects</dt><dd>{{ projects.length }} websites and apps</dd></div>
          <div><dt>Email</dt><dd><a class="link" :href="`mailto:${contact.email}`">{{ contact.email }}</a></dd></div>
        </dl>
      </aside>
    </div>
  </section>
</template>
