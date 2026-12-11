<script setup lang="ts">
import { projects as allProjects } from "~/data/site";

const props = defineProps<{ limit?: number; featured?: boolean }>();
const projects = props.limit ? allProjects.slice(0, props.limit) : allProjects;

const filters = ["All", ...new Set(projects.map((p) => p.role).filter(Boolean) as string[])];
const active = ref("All");
const shown = computed(() => projects.filter((p) => active.value === "All" || p.role === active.value));

const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");
const count = (f: string) => (f === "All" ? projects.length : projects.filter((p) => p.role === f).length);
</script>

<template>
  <section id="projects" class="section section-alt">
    <div class="wrap">
      <RevealBlock class="section-head projects-head">
        <div>
          <h2 class="display-title">{{ featured ? "Selected Work" : "Software Projects" }}</h2>
          <p class="about-text">Websites and apps I built, managed or helped develop. Hover a project to see what I did.</p>
        </div>
        <div v-if="!featured && filters.length > 2" class="filters" role="group" aria-label="Filter projects">
          <button
            v-for="f in filters"
            :key="f"
            type="button"
            class="filter"
            :class="{ active: active === f }"
            @click="active = f"
          >{{ f }} <span class="filter-count">{{ count(f) }}</span></button>
        </div>
      </RevealBlock>

      <div :key="active" class="project-grid">
        <article v-for="p in shown" :key="p.slug" class="project">
          <div class="project-bar" aria-hidden="true">
            <span class="dots"><i></i><i></i><i></i></span>
            <span class="project-host">{{ host(p.url) }}</span>
          </div>

          <div class="project-cover">
            <img v-if="p.cover" :src="p.cover" :alt="`${p.title} website home page`" width="1280" height="800" loading="lazy" />

            <div class="project-reveal">
              <span v-if="p.role" class="project-role">{{ p.role }}</span>
              <h3>{{ p.title }}</h3>
              <p class="project-desc">{{ p.description }}</p>
              <div class="project-did">
                <p class="project-did-label">What I did</p>
                <p v-if="p.details.role">{{ p.details.role }}</p>
                <ul>
                  <li v-for="f in p.details.features.slice(0, 1)" :key="f">{{ f }}</li>
                </ul>
              </div>
              <ul class="chips">
                <li v-for="t in p.tags" :key="t" class="chip">{{ t }}</li>
              </ul>
              <div class="project-actions">
                <a v-for="l in p.links.slice(0, 1)" :key="l.label" :href="l.href" target="_blank" rel="noopener noreferrer" class="btn project-live">Live site <span aria-hidden="true">↗</span></a>
                <NuxtLink :to="`/projects/${p.slug}`" class="project-more">Case study <span aria-hidden="true">→</span></NuxtLink>
              </div>
            </div>
          </div>
        </article>
      </div>

      <p v-if="featured" class="more-row"><NuxtLink to="/work" class="btn btn-outline">View all work</NuxtLink></p>
    </div>
  </section>
</template>
