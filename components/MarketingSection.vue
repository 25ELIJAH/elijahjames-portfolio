<script setup lang="ts">
import { marketing, marketingSteps } from "~/data/site";

// Simple line icons, 24x24
const icons: Record<string, string> = {
  search: "M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.3-4.3",
  social: "M18 8a3 3 0 100-6 3 3 0 000 6zM6 15a3 3 0 100-6 3 3 0 000 6zM18 22a3 3 0 100-6 3 3 0 000 6zM8.6 13.5l6.8 4M15.4 6.5l-6.8 4",
  mail: "M4 5h16a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1zM3 7l9 6 9-6",
  chart: "M4 20V10M10 20V4M16 20v-8M22 20H2",
};
</script>

<template>
  <section id="marketing" class="section section-alt">
    <div class="wrap">
      <RevealBlock class="section-head">
        <p class="kicker">How I grow brands</p>
        <h2>Digital Marketing Strategy</h2>
        <p class="about-text">A simple process, tied to real goals: traffic, leads and sales.</p>
      </RevealBlock>

      <RevealBlock>
        <ol class="process">
          <li v-for="(s, i) in marketingSteps" :key="s.title" class="process-step">
            <span class="process-num">{{ String(i + 1).padStart(2, "0") }}</span>
            <h3>{{ s.title }}</h3>
            <p>{{ s.text }}</p>
          </li>
        </ol>
      </RevealBlock>

      <RevealBlock class="channels-head">
        <h3>Where I focus</h3>
      </RevealBlock>
      <div class="channels">
        <div v-for="m in marketing" :key="m.title">
          <RevealBlock>
            <article class="channel">
              <span class="channel-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path :d="icons[m.icon]" /></svg>
              </span>
              <div>
                <h4>{{ m.title }}</h4>
                <p>{{ m.description }}</p>
              </div>
            </article>
          </RevealBlock>
        </div>
      </div>
    </div>
  </section>
</template>
