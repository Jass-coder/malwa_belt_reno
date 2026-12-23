<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import 'swiper/css/navigation'
import { projects, projectCategories } from '../data/projects'

const activeCategory = ref('All')
const selectedProject = ref(null)
const galleryIndex = ref(0)
const gallerySwiper = ref(null)
const visibleProjects = computed(() => activeCategory.value === 'All' ? projects : projects.filter((project) => project.category === activeCategory.value))
const modules = [Navigation]

function openProject(project) {
  selectedProject.value = project
  galleryIndex.value = 0
  document.body.classList.add('modal-open')
}
function closeProject() {
  selectedProject.value = null
  gallerySwiper.value = null
  document.body.classList.remove('modal-open')
}
function setGallerySwiper(swiper) {
  gallerySwiper.value = swiper
}
function onKeydown(event) {
  if (event.key === 'Escape') closeProject()
  if (selectedProject.value && event.key === 'ArrowRight') gallerySwiper.value?.slideNext()
  if (selectedProject.value && event.key === 'ArrowLeft') gallerySwiper.value?.slidePrev()
}
onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.classList.remove('modal-open')
})
</script>

<template>
  <div class="work-page">
    <section class="page-hero work-hero">
      <img src="/projects/basement-suite/project.jpg" alt="Sample renovation project interior" />
      <div class="page-hero-shade"></div>
      <div class="page-hero-content"><p class="eyebrow eyebrow-light"><i></i> THOUGHTFUL WORK. REAL TRANSFORMATIONS.</p><h1>SEE WHAT'S<br /><em>POSSIBLE.</em></h1><p>A collection of sample project concepts<br />to help you imagine what's next.</p></div>
      <span class="page-hero-index">03 / 04</span>
    </section>
    <section class="work-gallery-section section-pad">
      <div class="work-intro" data-reveal><div><p class="eyebrow"><i></i> A FEW IDEAS TO START WITH</p><h2>TRANSFORMATIONS<br />WITH <em>PURPOSE.</em></h2></div><p>All images shown are illustrative sample projects, not a portfolio of completed company work. Select a project to explore its concept.</p></div>
      <div class="filter-tabs" role="tablist" aria-label="Filter sample projects">
        <button v-for="category in projectCategories" :key="category" type="button" role="tab" :aria-selected="activeCategory === category" :class="{ active: activeCategory === category }" @click="activeCategory = category">{{ category }}<span>{{ category === 'All' ? projects.length : projects.filter((project) => project.category === category).length }}</span></button>
      </div>
      <TransitionGroup name="gallery" tag="div" class="project-grid">
        <button v-for="(project, index) in visibleProjects" :key="project.id" class="project-tile" type="button" :style="{ '--tile-delay': `${(index % 4) * 55}ms` }" @click="openProject(project)">
          <div class="project-tile-image"><img :src="project.image" :alt="project.alt" loading="lazy" /><span class="sample-stamp">SAMPLE PROJECT</span><span class="tile-open" aria-hidden="true">↗</span></div>
          <span class="project-tile-category">{{ project.category }} <i></i> {{ project.city }}</span>
          <span class="project-tile-title">{{ project.title }}</span>
        </button>
      </TransitionGroup>
    </section>
    <section class="work-contact-band"><p>Inspired by a sample?</p><RouterLink class="button button-yellow" to="/contact">Tell us what you'd like to build <span>↗</span></RouterLink></section>

    <Transition name="lightbox">
      <div v-if="selectedProject" class="lightbox-backdrop" role="dialog" aria-modal="true" :aria-label="`${selectedProject.title} sample project details`" @click.self="closeProject">
        <button class="lightbox-close" type="button" aria-label="Close project detail" @click="closeProject">×</button>
        <div class="lightbox-content">
          <div class="lightbox-gallery">
            <Swiper :modules="modules" :navigation="true" :initial-slide="galleryIndex" @swiper="setGallerySwiper" @slide-change="(swiper) => galleryIndex = swiper.activeIndex">
              <SwiperSlide v-for="(image, index) in selectedProject.gallery" :key="image"><img :src="image" :alt="`${selectedProject.title} sample image ${index + 1}`" /></SwiperSlide>
            </Swiper>
            <span class="lightbox-sample">SAMPLE PROJECT</span>
          </div>
          <div class="lightbox-info">
            <p class="eyebrow"><i></i> {{ selectedProject.category }} · {{ selectedProject.city }}</p>
            <h2>{{ selectedProject.title }}</h2>
            <p>{{ selectedProject.description }}</p>
            <div class="lightbox-before-after"><div><img :src="selectedProject.before" alt="Sample concept before renovation" /><span>BEFORE · SAMPLE</span></div><div><img :src="selectedProject.after" alt="Sample concept after renovation" /><span>AFTER · SAMPLE</span></div></div>
            <RouterLink class="button button-dark" :to="{ path: '/contact', query: { service: selectedProject.category } }" @click="closeProject">Start a similar project <span>↗</span></RouterLink>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>
