<script setup lang="ts">
import { profile } from "~/data/site";

const failed = ref(false);
const img = ref<HTMLImageElement | null>(null);

// The image may fail before hydration, so @error never fires; check on mount too.
onMounted(() => {
  if (img.value && img.value.complete && img.value.naturalWidth === 0) failed.value = true;
});
</script>

<template>
  <section id="about" class="wrap section">
    <div class="about-grid">
      <RevealBlock>
        <div v-if="failed" class="about-photo photo-fallback">{{ profile.initials }}</div>
        <img
          v-else
          ref="img"
          class="about-photo"
          :src="profile.photo"
          :alt="`Portrait of ${profile.name}`"
          width="400"
          height="500"
          loading="lazy"
          decoding="async"
          @error="failed = true"
        />
      </RevealBlock>
      <RevealBlock>
        <p class="kicker">About me</p>
        <h2>Code and marketing, together</h2>
        <p class="about-text">{{ profile.about }}</p>
        <ul class="about-points">
          <li>
            <h3>Full-stack developer</h3>
            <p>I build apps, web apps, websites and systems, from the interface to the server and database.</p>
          </li>
          <li>
            <h3>Digital marketer</h3>
            <p>SEO, social media and paid ads that bring in the right visitors and turn them into customers.</p>
          </li>
        </ul>
      </RevealBlock>
    </div>
  </section>
</template>
