<script setup lang="ts">
import { services, marketingSteps, engineering } from "~/data/site";

type Tab = {
  id: string;
  label: string;
  title: string;
  text: string;
  points?: string[];
  steps?: { title: string; text: string }[];
  tools?: boolean;
};

const tabs: Tab[] = [
  { id: "dev", label: "Full-Stack Development", title: "Full-Stack Development", text: services[0].text, points: services[0].points },
  { id: "marketing", label: "Digital Marketing", title: "Digital Marketing", text: services[1].text, points: services[1].points, steps: marketingSteps },
  { id: "ads", label: "Ads and Lead Generation", title: "Ads and Lead Generation", text: services[2].text, points: services[2].points },
  { id: "tools", label: "Skills and Tools", title: "Skills and Tools", text: "The languages, frameworks and tools I use to build and ship full-stack projects.", tools: true },
];

const active = ref(tabs[0].id);
const current = computed(() => tabs.find((t) => t.id === active.value) as Tab);

function onKey(e: KeyboardEvent, i: number) {
  const next = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : null;
  if (next === null) return;
  const t = tabs[(next + tabs.length) % tabs.length];
  active.value = t.id;
  nextTick(() => document.getElementById(`tab-${t.id}`)?.focus());
}
</script>

<template>
  <section class="wrap section expertise" aria-labelledby="expertise-title">
    <RevealBlock class="section-head center-head">
      <h2 id="expertise-title" class="display-title">My Expertise and Services</h2>
    </RevealBlock>

    <div class="tabs" role="tablist" aria-label="Expertise and services">
      <button
        v-for="(t, i) in tabs"
        :id="`tab-${t.id}`"
        :key="t.id"
        type="button"
        role="tab"
        class="tab"
        :class="{ active: active === t.id }"
        :aria-selected="active === t.id"
        :aria-controls="`panel-${t.id}`"
        :tabindex="active === t.id ? 0 : -1"
        @click="active = t.id"
        @keydown="onKey($event, i)"
      >{{ t.label }}</button>
    </div>

    <div :id="`panel-${current.id}`" :key="current.id" class="tab-panel" role="tabpanel" :aria-labelledby="`tab-${current.id}`">
      <h3 class="panel-title">{{ current.title }}</h3>
      <p class="panel-text">{{ current.text }}</p>

      <ul v-if="current.points" class="panel-points">
        <li v-for="p in current.points" :key="p">{{ p }}</li>
      </ul>

      <ol v-if="current.steps" class="panel-steps">
        <li v-for="(s, i) in current.steps" :key="s.title">
          <span class="panel-step-num">{{ String(i + 1).padStart(2, "0") }}</span>
          <div><strong>{{ s.title }}</strong><p>{{ s.text }}</p></div>
        </li>
      </ol>

      <div v-if="current.tools" class="stack">
        <div v-for="s in engineering" :key="s.label" class="stack-row">
          <h4>{{ s.label }}</h4>
          <ul class="stack-items">
            <li v-for="t in s.items" :key="t.name" class="stack-item">
              <img :src="`/icons/${t.icon}.svg`" :alt="`${t.name} logo`" width="22" height="22" loading="lazy" />
              <span>{{ t.name }}</span>
            </li>
          </ul>
        </div>
      </div>

      <NuxtLink v-else to="/get-in-touch" class="btn panel-cta">Discuss a project</NuxtLink>
    </div>
  </section>
</template>
