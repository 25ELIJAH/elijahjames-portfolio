<script setup lang="ts">
import { profile } from "~/data/site";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "My Story" },
  { to: "/work", label: "Work" },
  { to: "/get-in-touch", label: "Let's Talk" },
];

const scrolled = ref(false);
const open = ref(false);
const route = useRoute();

const onScroll = () => (scrolled.value = window.scrollY > 10);
const isActive = (to: string) => (to === "/" ? route.path === "/" : route.path.startsWith(to));

watch(() => route.fullPath, () => (open.value = false));

onMounted(() => {
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
});
onBeforeUnmount(() => window.removeEventListener("scroll", onScroll));
</script>

<template>
  <header class="site-header" :class="{ scrolled, 'menu-open': open }">
    <div class="wrap nav">
      <NuxtLink to="/" class="logo" :aria-label="`${profile.name}, home`"><span class="logo-script">{{ profile.name }}</span></NuxtLink>

      <nav :class="{ open }" aria-label="Main">
        <NuxtLink v-for="l in links" :key="l.to" :to="l.to" class="nav-link" :class="{ active: isActive(l.to) }" @click="open = false">{{ l.label }}</NuxtLink>
      </nav>

      <div class="nav-tools">
        <SocialLinks class="header-socials" />
        <ThemeToggle />
        <button class="icon-btn menu-btn" type="button" :aria-expanded="open" aria-label="Menu" @click="open = !open">
          <span class="bars" :class="{ open }"><i></i><i></i><i></i></span>
        </button>
      </div>
    </div>
  </header>
</template>
