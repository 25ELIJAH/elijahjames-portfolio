<script setup lang="ts">
import { settings, story, engineering } from "~/data/site";

const title = "My Story | Elijah James";
const description = "How Elijah James became a full-stack developer and digital marketer: education, career, the people he has worked with, and the skills and tools he uses.";
useHead({
  title,
  meta: [
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
  ],
  link: [{ rel: "canonical", href: `${settings.siteUrl}/about` }],
});
</script>

<template>
  <main id="top">
    <PageHero label="Biography" title="Meet Elijah James" cutout="/images/story-cut.webp" alt="Elijah James in a grey hoodie, smiling slightly" :width="579" :height="860" />

    <section class="wrap story">
      <RevealBlock class="story-block story-split">
        <div>
          <h2>My Story</h2>
          <p v-for="t in story.intro" :key="t">{{ t }}</p>
        </div>
        <img class="story-photo" src="/images/field.webp" alt="Elijah James in a hat, leaning on a wall in the evening sun" width="1200" height="1600" loading="lazy" />
      </RevealBlock>

      <RevealBlock class="story-block">
        <h2>Education</h2>
        <p v-for="t in story.education" :key="t">{{ t }}</p>
      </RevealBlock>

      <RevealBlock class="story-block">
        <h2>Career</h2>
        <p v-for="t in story.career" :key="t">{{ t }}</p>
      </RevealBlock>
    </section>

    <ExperienceSection />
    <WorkedWith />

    <section class="wrap story">
      <RevealBlock class="story-block story-split story-split-rev">
        <img class="story-photo" src="/images/wajibu-thumbs.webp" alt="Elijah James with Samuel Ori, CEO of Wajibu" width="1200" height="1600" loading="lazy" />
        <div>
          <h2>People I've Worked With</h2>
          <p v-for="t in story.people" :key="t">{{ t }}</p>
          <p><NuxtLink to="/work" class="link">See the work <span class="arrow" aria-hidden="true">→</span></NuxtLink></p>
        </div>
      </RevealBlock>

      <RevealBlock class="story-block">
        <h2>Skills and Tools</h2>
        <p>The languages, frameworks and tools I use to build and ship full-stack projects.</p>
        <div class="stack story-stack">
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
      </RevealBlock>
    </section>

    <section class="cta-band">
      <div class="wrap cta-inner">
        <h2 class="cta-title">Let's work together</h2>
        <p>Tell me what you need and I'll get back to you.</p>
        <NuxtLink to="/get-in-touch" class="btn cta-btn">Let's talk</NuxtLink>
      </div>
    </section>
  </main>
</template>
