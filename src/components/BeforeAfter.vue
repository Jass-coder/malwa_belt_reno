<script setup>
import { ref } from 'vue'

const props = defineProps({
  before: { type: String, required: true },
  after: { type: String, required: true },
  beforeAlt: { type: String, default: 'Before renovation' },
  afterAlt: { type: String, default: 'After renovation' },
})
const position = ref(52)
</script>

<template>
  <div class="comparison-frame" :style="{ '--split': `${position}%` }">
    <img class="comparison-after" :src="props.after" :alt="props.afterAlt" loading="lazy" />
    <div class="comparison-before" aria-hidden="true"><img :src="props.before" alt="" loading="lazy" /></div>
    <span class="comparison-label label-before">BEFORE</span>
    <span class="comparison-label label-after">AFTER</span>
    <input v-model.number="position" class="comparison-range" type="range" min="0" max="100" aria-label="Drag to compare before and after" />
    <span class="comparison-handle" aria-hidden="true" :style="{ left: `${position}%` }"><i></i></span>
  </div>
</template>
