<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import BeforeAfter from '../components/BeforeAfter.vue'
import { heroSlides, homeServices, reasons, processSteps, sampleReviews, faqs, projectTicker } from '../data/site'
import { projects } from '../data/projects'

const swiperModules = [Autoplay, EffectFade, Navigation, Pagination]
const activeFaq = ref(0)
const featuredProjects = projects.slice(0, 5)
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
</script>

<template>
  <div class="home-page">
    <section class="hero" aria-label="Featured renovation projects">
      <Swiper
        class="hero-swiper"
        :modules="swiperModules"
        :effect="'fade'"
        :loop="true"
        :speed="reducedMotion ? 0 : 1000"
        :autoplay="reducedMotion ? false : { delay: 6500, disableOnInteraction: false }"
        :pagination="{ clickable: true }"
      >
        <SwiperSlide v-for="(slide, index) in heroSlides" :key="slide.service">
          <div class="hero-slide">
            <img class="hero-image" :src="slide.image" :alt="slide.alt" :fetchpriority="index === 0 ? 'high' : 'auto'" />
            <div class="hero-shade"></div>
            <div class="hero-content">
              <span class="eyebrow hero-eyebrow"><i></i>{{ slide.eyebrow }}</span>
              <p class="hero-intro">YOUR TRUSTED GTA RENOVATION TEAM</p>
              <h1 v-html="slide.title"></h1>
              <p class="hero-tagline">Quality Work <b>|</b> Honest Pricing <b>|</b> Built to Last</p>
              <div class="hero-actions">
                <RouterLink class="button button-yellow" :to="{ path: '/contact', query: { service: slide.service } }">Get a FREE Estimate <span>↗</span></RouterLink>
                <RouterLink class="button button-outline" to="/work">See Our Work <span>↗</span></RouterLink>
              </div>
            </div>
            <div class="hero-counter"><span>0{{ index + 1 }}</span><i></i> 04</div>
            <span class="hero-side-label">RESIDENTIAL + COMMERCIAL</span>
          </div>
        </SwiperSlide>
      </Swiper>
      <a class="scroll-cue" href="#services"><span></span>SCROLL TO EXPLORE</a>
      <div class="hero-stripes" aria-hidden="true"></div>
    </section>

    <section id="services" class="section services-preview section-pad">
      <div class="section-heading" data-reveal>
        <div>
          <p class="eyebrow"><i></i> SPACES THAT WORK HARDER</p>
          <h2>WHAT WE <em>BUILD.</em></h2>
        </div>
        <RouterLink class="text-link" to="/services">Explore all services <span>↗</span></RouterLink>
      </div>
      <div class="service-card-grid">
        <RouterLink v-for="service in homeServices" :key="service.number" class="service-card" :to="service.to" data-reveal>
          <div class="service-card-image"><img :src="service.image" :alt="service.alt" loading="lazy" /><span class="service-card-number">{{ service.number }}</span><span class="service-card-arrow">↗</span></div>
          <div class="service-card-copy"><h3>{{ service.title }}</h3><p>{{ service.text }}</p></div>
        </RouterLink>
      </div>
    </section>

    <section class="comparison-section">
      <div class="comparison-copy" data-reveal>
        <p class="eyebrow eyebrow-light"><i></i> SEE THE DIFFERENCE</p>
        <h2>FROM <em>HERE</em><br />TO <em>HOME.</em></h2>
        <p>Every transformation starts with a plan and ends with a space that feels like yours.</p>
        <RouterLink class="button button-yellow" to="/work">Explore transformations <span>↗</span></RouterLink>
      </div>
      <div class="comparison-visual" data-reveal>
        <BeforeAfter
          before="/projects/marble-bathroom/before.jpg"
          after="/projects/marble-bathroom/project.jpg"
          before-alt="Sample bathroom concept before renovation"
          after-alt="Sample bathroom concept after renovation"
        />
        <span class="comparison-note">SAMPLE PROJECT PREVIEW</span>
      </div>
      <div class="comparison-stripes" aria-hidden="true"></div>
    </section>

    <section class="why-section section-pad">
      <div class="why-heading" data-reveal>
        <p class="eyebrow"><i></i> THE MALWA BELT DIFFERENCE</p>
        <h2>GOOD WORK.<br /><em>GOOD PEOPLE.</em></h2>
        <p>Renovation is personal. We keep the process clear, collaborative and focused on the details that matter to you.</p>
      </div>
      <div class="reason-grid">
        <article v-for="(reason, index) in reasons" :key="reason.title" class="reason-card" data-reveal>
          <span class="reason-index">0{{ index + 1 }}</span><span class="reason-mark" aria-hidden="true">✳</span>
          <h3>{{ reason.title }}</h3><p>{{ reason.text }}</p>
        </article>
      </div>
    </section>

    <section class="process-section section-pad">
      <div class="section-heading" data-reveal>
        <div><p class="eyebrow"><i></i> SIMPLE, STEP BY STEP</p><h2>HOW IT <em>COMES TOGETHER.</em></h2></div>
        <p class="section-heading-note">A clear path from the first conversation to your finished space.</p>
      </div>
      <ol class="process-timeline">
        <li v-for="step in processSteps" :key="step.number" data-reveal>
          <span class="process-number">{{ step.number }}</span><span class="process-dot"></span>
          <h3>{{ step.title }}</h3><p>{{ step.text }}</p>
        </li>
      </ol>
    </section>

    <section class="project-strip">
      <div class="project-strip-heading section-pad" data-reveal>
        <div><p class="eyebrow"><i></i> A FEEL FOR THE FINISH</p><h2>MADE TO <em>LIVE IN.</em></h2></div>
        <RouterLink class="text-link" to="/work">View all sample projects <span>↗</span></RouterLink>
      </div>
      <Swiper
        class="project-swiper"
        :modules="[Autoplay, Navigation]"
        :slides-per-view="1.15"
        :space-between="14"
        :loop="true"
        :speed="reducedMotion ? 0 : 600"
        :autoplay="reducedMotion ? false : { delay: 3200, disableOnInteraction: false }"
        :navigation="true"
        :breakpoints="{ 600: { slidesPerView: 2.2, spaceBetween: 18 }, 900: { slidesPerView: 3.2, spaceBetween: 22 }, 1280: { slidesPerView: 4.1, spaceBetween: 24 } }"
      >
        <SwiperSlide v-for="project in featuredProjects" :key="project.id">
          <RouterLink class="strip-project" to="/work">
            <img :src="project.image" :alt="project.alt" loading="lazy" />
            <span class="sample-stamp">SAMPLE PROJECT</span>
            <div class="strip-project-caption"><span>{{ project.category }}</span><h3>{{ project.title }}</h3></div>
          </RouterLink>
        </SwiperSlide>
      </Swiper>
      <div class="project-ticker" aria-label="Our services"><span v-for="(item, index) in projectTicker" :key="`${item}-${index}`">{{ item }} <b>✳</b></span></div>
    </section>

    <section class="reviews-section section-pad">
      <div class="review-heading" data-reveal><p class="eyebrow"><i></i> WORDS FROM THE COMMUNITY</p><h2>BUILT ON <em>TRUST.</em></h2><p>Customer stories will be added here when verified and approved.</p></div>
      <Swiper class="review-swiper" :modules="[Pagination, Navigation]" :slides-per-view="1" :space-between="20" :pagination="{ clickable: true }" :navigation="true" :breakpoints="{ 800: { slidesPerView: 2, spaceBetween: 28 }, 1100: { slidesPerView: 3, spaceBetween: 32 } }">
        <SwiperSlide v-for="(review, index) in sampleReviews" :key="index">
          <article class="review-card"><span class="review-quote-mark">“</span><p class="review-label">SAMPLE REVIEW</p><blockquote>{{ review.quote }}</blockquote><div class="review-author"><span class="review-avatar">S</span><span><strong>{{ review.name }}</strong><small>{{ review.context }}</small></span></div></article>
        </SwiperSlide>
      </Swiper>
    </section>

    <section class="faq-section section-pad">
      <div class="faq-intro" data-reveal><p class="eyebrow"><i></i> GOOD TO KNOW</p><h2>QUESTIONS?<br /><em>WE'RE HERE.</em></h2><p>Have another question? Reach out and let's talk through your project.</p><RouterLink class="text-link" to="/contact">Ask us directly <span>↗</span></RouterLink></div>
      <div class="faq-list" data-reveal>
        <article v-for="(faq, index) in faqs" :key="faq.question" class="faq-item" :class="{ 'is-open': activeFaq === index }">
          <button type="button" :aria-expanded="activeFaq === index" @click="activeFaq = activeFaq === index ? -1 : index"><span class="faq-number">0{{ index + 1 }}</span><span>{{ faq.question }}</span><i>{{ activeFaq === index ? '−' : '+' }}</i></button>
          <div v-if="activeFaq === index" class="faq-answer"><p>{{ faq.answer }}</p></div>
        </article>
      </div>
    </section>

    <section class="closing-cta">
      <div class="closing-cta-stripes" aria-hidden="true"></div>
      <p class="eyebrow eyebrow-light"><i></i> YOUR NEXT CHAPTER STARTS HERE</p>
      <h2>LET'S MAKE<br /><em>ROOM FOR BETTER.</em></h2>
      <p>Tell us what you have in mind. We'll help you take the next step.</p>
      <RouterLink class="button button-dark" to="/contact">Start your project <span>↗</span></RouterLink>
    </section>
  </div>
</template>
