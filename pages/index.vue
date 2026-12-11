<script setup lang="ts">
import { settings } from "~/data/site";

useHead({ link: [{ rel: "canonical", href: settings.siteUrl }] });
</script>

<template>
  <main id="top">
    <HomeHero />
    <ExpertiseTabs />
    <ProjectsSection featured :limit="3" />
    <section class="cta-band">
      <div class="wrap cta-inner">
        <h2 class="cta-title">Have a project in mind?</h2>
        <p>Tell me what you need, whether it is a website, an app, a system or a marketing plan.</p>
        <NuxtLink to="/get-in-touch" class="btn cta-btn">Let's talk</NuxtLink>
      </div>
    </section>
  </main>
</template>
