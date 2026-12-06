<script setup lang="ts">
import { profile } from "~/data/site";
</script>

<template>
  <section id="about" class="wrap section">
    <div class="about-grid">
      <RevealBlock>
        <p class="kicker">About me</p>
        <h2>Code and marketing, together</h2>
        <p class="about-text">{{ profile.about }}</p>
      </RevealBlock>
      <RevealBlock>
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
