<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import FloatingActions from './components/FloatingActions.vue'

gsap.registerPlugin(ScrollTrigger)
const route = useRoute()
const loading = ref(true)
let loaderTimer
let revealContext
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

function animateReveals() {
  revealContext?.revert()
  if (reducedMotion) return
  revealContext = gsap.context(() => {
    gsap.utils.toArray('[data-reveal]').forEach((element) => {
      gsap.fromTo(element, { y: 28, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: element, start: 'top 88%', once: true },
      })
    })
  })
}

onMounted(() => {
  loaderTimer = window.setTimeout(() => {
    loading.value = false
    requestAnimationFrame(animateReveals)
  }, reducedMotion ? 0 : 650)
})

watch(() => route.fullPath, () => {
  if (!loading.value) requestAnimationFrame(animateReveals)
})

onUnmounted(() => {
  window.clearTimeout(loaderTimer)
  revealContext?.revert()
})
</script>

<template>
  <div class="app-shell">
    <Transition name="loader">
      <div v-if="loading" class="loading-screen" aria-label="Loading Malwa Belt Renovations">
        <img src="/images/malwa-logo.png" alt="Malwa Belt Renovations Ltd." />
        <span class="loading-line"></span>
      </div>
    </Transition>
    <SiteHeader />
    <main id="main-content">
      <RouterView v-slot="{ Component, route: activeRoute }">
        <Transition name="page" mode="out-in">
          <component :is="Component" :key="activeRoute.path" />
        </Transition>
      </RouterView>
    </main>
    <SiteFooter />
    <FloatingActions />
  </div>
</template>
