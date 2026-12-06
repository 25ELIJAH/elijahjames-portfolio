<script setup lang="ts">
import { experience } from "~/data/site";

// Initials shown when a company has no logo file.
const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
</script>

<template>
  <section id="experience" class="wrap section">
    <RevealBlock class="section-head center">
      <p class="kicker">Where I've worked</p>
      <h2>My Experience</h2>
    </RevealBlock>

    <ol class="tl">
      <li v-for="r in experience" :key="r.company + r.period" class="tl-item">
        <p class="tl-period">
          {{ r.period }}
          <span v-if="r.current" class="xp-now">Current</span>
        </p>
        <span class="tl-dot" aria-hidden="true"></span>
        <RevealBlock class="tl-card-wrap">
          <article class="xp">
            <div class="xp-head">
              <img v-if="r.logo" class="xp-logo" :src="r.logo" :alt="`${r.company} logo`" width="56" height="56" />
              <span v-else class="xp-logo xp-initials" aria-hidden="true">{{ initials(r.company) }}</span>
              <div>
                <h3>{{ r.title }}</h3>
                <p class="xp-company">{{ r.company }}</p>
              </div>
            </div>
            <ul class="xp-duties">
              <li v-for="d in r.duties" :key="d">{{ d }}</li>
            </ul>
          </article>
        </RevealBlock>
      </li>
    </ol>
  </section>
</template>
