<script setup>
import { services } from '../data/services'
</script>

<template>
  <div class="services-page">
    <section class="page-hero services-hero">
      <img src="/projects/navy-kitchen/project.jpg" alt="Sample kitchen renovation detail" />
      <div class="page-hero-shade"></div>
      <div class="page-hero-content"><p class="eyebrow eyebrow-light"><i></i> RESIDENTIAL + COMMERCIAL</p><h1>WHAT WE<br /><em>BUILD.</em></h1><p>Good spaces start with thoughtful work.<br />Let's find the right fit for yours.</p></div>
      <span class="page-hero-index">02 / 04</span>
    </section>
    <section class="service-detail-list section-pad">
      <article v-for="(service, index) in services" :id="service.id" :key="service.id" class="service-detail" :class="{ 'detail-reverse': index % 2 === 1 }" data-reveal>
        <div class="service-detail-image"><img :src="service.image" :alt="service.alt" loading="lazy" /><span class="sample-stamp">SAMPLE PROJECT</span><span class="detail-index">0{{ index + 1 }}</span></div>
        <div class="service-detail-copy">
          <p class="eyebrow"><i></i> {{ service.strapline.toUpperCase() }}</p>
          <h2>{{ service.title }}</h2>
          <p class="service-description">{{ service.description }}</p>
          <h3>What's included</h3>
          <ul class="included-list"><li v-for="item in service.includes" :key="item"><span>+</span>{{ item }}</li></ul>
          <RouterLink class="button button-dark" :to="{ path: '/contact', query: { service: service.title } }">Enquire about {{ service.title }} <span>↗</span></RouterLink>
        </div>
      </article>
    </section>
    <section class="service-bottom-banner">
      <div><p class="eyebrow eyebrow-light"><i></i> HAVE A PROJECT IN MIND?</p><h2>LET'S TALK<br /><em>ABOUT IT.</em></h2></div>
      <RouterLink class="button button-yellow" to="/contact">Get a FREE Estimate <span>↗</span></RouterLink>
      <span class="service-banner-stripes" aria-hidden="true"></span>
    </section>
  </div>
</template>
