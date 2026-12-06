<script setup lang="ts">
import { profile, projects, experience } from "~/data/site";

const years = new Date().getFullYear() - profile.since;
const companies = new Set(experience.map((e: { company: string }) => e.company)).size;
const stats = [
  { n: `${years}+`, label: "Years of experience" },
  { n: String(projects.length), label: "Software projects" },
  { n: String(experience.length), label: "Roles held" },
  { n: String(companies), label: "Companies worked with" },
];
</script>

<template>
  <div class="stats-band">
    <ul class="wrap stats-grid">
      <li v-for="s in stats" :key="s.label">
        <strong>{{ s.n }}</strong>
        <span>{{ s.label }}</span>
      </li>
    </ul>
  </div>
</template>
