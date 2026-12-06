<script setup lang="ts">
import { profile, contact, settings } from "~/data/site";

const gid = settings.analyticsId;

useHead({
  htmlAttrs: { class: settings.christmas ? "xmas" : "" },
  script: [
    // Structured data so search engines understand who this site is about.
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Person",
        name: profile.name,
        url: settings.siteUrl,
        jobTitle: "Software Engineer and Digital Marketer",
        email: contact.email,
        telephone: contact.phoneHref,
        sameAs: [contact.linkedin.href, contact.github.href],
        knowsAbout: ["HTML5", "CSS3", "JavaScript", "React", "Vue", "Node.js", "Express", "PHP", "Laravel", "Python", "Java", "MongoDB", "SQL", "Vercel", "Digital marketing"],
      }),
    },
    // Google Analytics loads only when an ID is set in data/site.ts.
    ...(gid
      ? [
          { src: `https://www.googletagmanager.com/gtag/js?id=${gid}`, async: true },
          {
            innerHTML: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${gid}');`,
          },
        ]
      : []),
  ],
});
</script>

<template>
  <div>
    <SnowFall v-if="settings.christmas" />
    <SiteHeader />
    <NuxtPage />
    <SiteFooter />
  </div>
</template>
