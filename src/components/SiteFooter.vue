<script setup>
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, PHONE_DISPLAY, PHONE_TEL, SERVICE_AREA } from '../data/config'
import { navigation } from '../data/site'
</script>

<template>
  <footer class="site-footer">
    <div class="footer-top">
      <div class="footer-brand">
        <img src="/images/malwa-logo.png" alt="Malwa Belt Renovations Ltd." loading="lazy" />
        <p>Your Trusted GTA Renovation Team</p>
        <span class="footer-tagline">Quality Work <i>|</i> Honest Pricing <i>|</i> Built to Last</span>
      </div>
      <div class="footer-links">
        <h2>Explore</h2>
        <RouterLink v-for="item in navigation" :key="item.to" :to="item.to">{{ item.label }}</RouterLink>
      </div>
      <div class="footer-contact">
        <h2>Get in touch</h2>
        <a :href="`tel:${PHONE_TEL}`">{{ PHONE_DISPLAY }}</a>
        <a :href="INSTAGRAM_URL" target="_blank" rel="noreferrer">{{ INSTAGRAM_HANDLE }} <span aria-hidden="true">↗</span></a>
        <p>{{ SERVICE_AREA }}</p>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© {{ new Date().getFullYear() }} Malwa Belt Renovations Ltd.</span>
      <span class="concept-note">Concept design preview</span>
      <a href="#main-content">Back to top ↑</a>
    </div>
  </footer>
</template>
