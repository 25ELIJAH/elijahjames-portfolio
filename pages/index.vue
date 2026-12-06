<script setup lang="ts">
import { testimonials, posts } from "~/data/site";
</script>

<template>
  <main id="top">
    <HeroSection />
    <AboutSection />
    <SkillsSection />
    <ServicesSection />
    <MarketingSection />
    <StatsBand />
    <WorkedWith />
    <ExperienceSection />
    <ProjectsSection />
    <TestimonialsSection v-if="testimonials.length" />
    <InsightsSection v-if="posts.length" />
    <ContactSection />
  </main>
</template>
