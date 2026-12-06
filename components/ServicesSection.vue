<script setup lang="ts">
import { services } from "~/data/site";

// Simple line icons, 24x24
const icons: Record<string, string> = {
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
  growth: "M3 17l6-6 4 4 8-8M15 7h6v6",
  target: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 16a4 4 0 100-8 4 4 0 000 8zM12 12h.01",
};
</script>

<template>
  <section id="services" class="wrap section">
    <RevealBlock class="section-head">
      <p class="kicker">What I offer</p>
      <h2>My Services</h2>
    </RevealBlock>
    <div class="service-grid">
      <div v-for="s in services" :key="s.title">
        <RevealBlock>
          <div class="card service">
            <span class="service-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path :d="icons[s.icon]" /></svg>
            </span>
            <h3>{{ s.title }}</h3>
            <p>{{ s.text }}</p>
          </div>
        </RevealBlock>
      </div>
    </div>
  </section>
</template>
