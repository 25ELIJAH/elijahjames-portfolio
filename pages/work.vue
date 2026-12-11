<script setup lang="ts">
import { settings, clients } from "~/data/site";

const title = "Work | Elijah James";
const description = "Websites and apps Elijah James has built, managed or helped develop, with the clients he has worked with.";
useHead({
  title,
  meta: [
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
  ],
  link: [{ rel: "canonical", href: `${settings.siteUrl}/work` }],
});
</script>

<template>
  <main id="top">
    <PageHero label="Portfolio" title="My Work" cutout="/images/street-cut.webp" alt="Elijah James standing outdoors in sunglasses" :width="246" :height="515" />

    <ProjectsSection />

    <section v-for="c in clients" :key="c.name" class="wrap section client">
      <RevealBlock class="section-head">
        <h2 class="display-title">With My Clients</h2>
      </RevealBlock>
      <RevealBlock>
        <div class="client-grid">
          <figure v-for="ph in c.photos" :key="ph.src" class="client-photo">
            <img :src="ph.src" :alt="ph.alt" width="1200" height="1600" loading="lazy" />
          </figure>
        </div>
        <p class="client-caption">
          <strong>{{ c.name }}</strong>, {{ c.title }}, {{ c.place }}. {{ c.text }}
          <NuxtLink :to="`/projects/${c.projectSlug}`" class="link">Read the case study <span class="arrow" aria-hidden="true">→</span></NuxtLink>
        </p>
      </RevealBlock>
    </section>
  </main>
</template>
