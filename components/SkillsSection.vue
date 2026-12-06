<script setup lang="ts">
import { engineering } from "~/data/site";
</script>

<template>
  <section id="skills" class="wrap section">
    <RevealBlock class="section-head">
      <p class="kicker">What I work with</p>
      <h2>My Expertise</h2>
      <p class="about-text">The languages, frameworks and tools I use to build and ship full-stack projects.</p>
    </RevealBlock>

    <RevealBlock>
      <div class="stack">
        <div v-for="s in engineering" :key="s.label" class="stack-row">
          <h3>{{ s.label }}</h3>
          <ul class="stack-items">
            <li v-for="t in s.items" :key="t.name" class="stack-item">
              <img :src="`/icons/${t.icon}.svg`" :alt="`${t.name} logo`" width="22" height="22" loading="lazy" />
              <span>{{ t.name }}</span>
            </li>
          </ul>
        </div>
      </div>
    </RevealBlock>
  </section>
</template>
