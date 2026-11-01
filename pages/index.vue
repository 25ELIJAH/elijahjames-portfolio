<script setup lang="ts">
import { testimonials, posts } from "~/data/site";
</script>

<template>
  <main id="top">
    <HeroSection />
    <AboutSection />
    <WorkedWith />
    <ProjectsSection />
    <SkillsSection />
    <MarketingSection />
    <ExperienceSection />
    <TestimonialsSection v-if="testimonials.length" />
    <InsightsSection v-if="posts.length" />
    <ContactSection />
  </main>
</template>
