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
        <div class="photo-frame">
          <div class="photo-clip">
            <div v-if="failed" class="photo-fallback">{{ profile.initials }}</div>
            <img
              v-else
              ref="img"
              :src="profile.photo"
              :alt="`Portrait of ${profile.name}`"
              decoding="async"
              @error="failed = true"
            />
          </div>
        </div>
      </RevealBlock>
      <RevealBlock>
        <p class="kicker">About me</p>
        <h2>Code and marketing, together</h2>
        <p class="about-text">{{ profile.about }}</p>
        <p class="about-text">I work across the whole journey: building the site, then planning the campaigns that get it found, used and paid for.</p>
        <div class="actions about-actions">
          <a class="btn" href="#projects">View projects</a>
          <a class="btn btn-outline" href="#contact">Get in touch</a>
        </div>
      </RevealBlock>
    </div>
  </section>
</template>
