<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { navigation } from '../data/site'

const route = useRoute()
const scrolled = ref(false)
const menuOpen = ref(false)

function updateScroll() {
  scrolled.value = window.scrollY > 24
}

function closeMenu() {
  menuOpen.value = false
}

watch(() => route.fullPath, closeMenu)
onMounted(() => window.addEventListener('scroll', updateScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', updateScroll))
</script>

<template>
  <header class="site-header" :class="{ 'is-scrolled': scrolled, 'menu-is-open': menuOpen }">
    <div class="header-inner">
      <RouterLink class="brand-lockup" to="/" aria-label="Malwa Belt Renovations home" @click="closeMenu">
        <img src="/images/malwa-logo.png" alt="Malwa Belt Renovations Ltd." />
        <span class="brand-caption">QUALITY WORK. HONEST PRICING.</span>
      </RouterLink>
      <nav class="desktop-nav" aria-label="Main navigation">
        <RouterLink v-for="item in navigation" :key="item.to" :to="item.to" exact-active-class="active">
          {{ item.label }}
        </RouterLink>
      </nav>
      <RouterLink class="header-cta" to="/contact">Get a free estimate <span aria-hidden="true">↗</span></RouterLink>
      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="mobile-navigation"
        :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
        @click="menuOpen = !menuOpen"
      >
        <span></span><span></span>
      </button>
    </div>
    <Transition name="menu">
      <nav v-if="menuOpen" id="mobile-navigation" class="mobile-menu" aria-label="Mobile navigation">
        <span class="mobile-menu-kicker">MALWA BELT RENOVATIONS LTD.</span>
        <RouterLink v-for="(item, index) in navigation" :key="item.to" :to="item.to" exact-active-class="active">
          <span class="mobile-link-index">0{{ index + 1 }}</span>{{ item.label }}<span class="mobile-link-arrow" aria-hidden="true">↗</span>
        </RouterLink>
        <a class="mobile-menu-social" href="https://www.instagram.com/malwabeltrenovations/" target="_blank" rel="noreferrer">@malwabeltrenovations <span aria-hidden="true">↗</span></a>
        <div class="mobile-menu-stripes" aria-hidden="true"></div>
      </nav>
    </Transition>
  </header>
</template>
