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
    <div class="exp-layout">
      <RevealBlock class="exp-intro">
        <p class="kicker">Where I've worked</p>
        <h2>Experience</h2>
        <p class="about-text">Marketing and web roles, most recent first.</p>
      </RevealBlock>

      <ol class="jobs">
        <li v-for="r in experience" :key="r.company + r.period" class="job">
          <RevealBlock>
            <div class="job-grid">
              <p class="job-period">
                {{ r.period }}
                <span v-if="r.current" class="xp-now">Current</span>
              </p>
              <div class="job-main">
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
              </div>
            </div>
          </RevealBlock>
        </li>
      </ol>
    </div>
  </section>
</template>
