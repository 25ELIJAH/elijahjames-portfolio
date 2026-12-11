<script setup lang="ts">
import { settings } from "~/data/site";

const title = "Let's Talk | Elijah James";
const description = "Get in touch with Elijah James about a website, app, system or digital marketing project.";
useHead({
  title,
  meta: [
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
  ],
  link: [{ rel: "canonical", href: `${settings.siteUrl}/get-in-touch` }],
});
</script>

<template>
  <main id="top">
    <PageHero label="Let's talk" title="Get in Touch" image="/images/field.webp" alt="Elijah James in a hat, leaning on a wall in the evening sun" position="50% 28%" />
    <ContactSection />
  </main>
</template>
