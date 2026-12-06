<script setup lang="ts">
import { profile, contact } from "~/data/site";

const year = new Date().getFullYear();
const links = [
  { to: "/#about", label: "About" },
  { to: "/#skills", label: "Expertise" },
  { to: "/#services", label: "Services" },
  { to: "/#experience", label: "Experience" },
  { to: "/#projects", label: "Projects" },
  { to: "/#contact", label: "Contact" },
];
</script>

<template>
  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-top">
        <div class="footer-brand">
          <NuxtLink to="/" class="logo"><span class="logo-mark" aria-hidden="true">&lt;/&gt;</span>{{ profile.name }}</NuxtLink>
          <p>{{ profile.role }}. I build apps, web apps, websites and systems, and run the marketing that grows them.</p>
          <SocialLinks />
        </div>

        <nav class="footer-col" aria-label="Footer">
          <h2>Navigate</h2>
          <ul>
            <li v-for="l in links" :key="l.to"><NuxtLink :to="l.to">{{ l.label }}</NuxtLink></li>
          </ul>
        </nav>

        <div class="footer-col">
          <h2>Contact</h2>
          <ul>
            <li><a :href="`mailto:${contact.email}`">{{ contact.email }}</a></li>
            <li><a :href="`tel:${contact.phoneHref}`">{{ contact.phone }}</a></li>
            <li><NuxtLink to="/#contact">Send a message</NuxtLink></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p>© {{ year }} {{ profile.name }}. All rights reserved.</p>
        <a class="to-top" href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </div>
  </footer>
</template>
