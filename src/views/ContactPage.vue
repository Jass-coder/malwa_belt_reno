<script setup>
import { computed, reactive, watch } from 'vue'
import { useRoute } from 'vue-router'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, PHONE_DISPLAY, PHONE_TEL, SERVICE_AREA, WHATSAPP_NUMBER } from '../data/config'
import { services } from '../data/services'

const route = useRoute()
const form = reactive({
  name: '',
  phone: '',
  email: '',
  city: '',
  service: '',
  budget: '',
  startDate: '',
  message: '',
})
const errors = reactive({})
const serviceOptions = services.map((service) => service.title)
const validEmail = computed(() => !form.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))

watch(() => route.query.service, (value) => {
  if (!value) return
  const requested = String(value)
  const match = serviceOptions.find((option) => option.toLowerCase() === requested.toLowerCase())
    || services.find((service) => service.id === requested.toLowerCase())?.title
    || serviceOptions.find((option) => option.toLowerCase().includes(requested.toLowerCase()))
  if (match) form.service = match
}, { immediate: true })

function validate() {
  errors.name = form.name.trim() ? '' : 'Please enter your full name.'
  errors.phone = form.phone.trim() ? '' : 'Please enter a phone number.'
  errors.city = form.city.trim() ? '' : 'Please enter your city.'
  errors.service = form.service ? '' : 'Please choose a service.'
  errors.message = form.message.trim() ? '' : 'Please tell us a little about your project.'
  errors.email = validEmail.value ? '' : 'Please enter a valid email address.'
  const firstError = ['name', 'phone', 'email', 'city', 'service', 'message'].find((key) => errors[key])
  if (firstError) document.getElementById(`field-${firstError}`)?.focus()
  return !firstError
}

function sendWhatsApp() {
  if (!validate()) return
  const lines = [
    'Hello Malwa Belt Renovations, I would like to enquire about a project.',
    '',
    `Full Name: ${form.name.trim()}`,
    `Phone: ${form.phone.trim()}`,
    form.email.trim() && `Email: ${form.email.trim()}`,
    `City: ${form.city.trim()}`,
    `Service: ${form.service}`,
    form.budget && `Budget Range: ${form.budget}`,
    form.startDate && `Preferred Start Date: ${form.startDate}`,
    `Message: ${form.message.trim()}`,
  ].filter(Boolean)
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer')
}

function clearError(field) {
  if (field === 'email') errors.email = validEmail.value ? '' : errors.email
  else errors[field] = ''
}
</script>

<template>
  <div class="contact-page">
    <section class="contact-hero">
      <div class="contact-hero-copy"><p class="eyebrow eyebrow-light"><i></i> YOUR NEXT CHAPTER STARTS HERE</p><h1>LET'S START<br /><em>YOUR PROJECT.</em></h1><p>Share a few details and we'll be in touch to discuss the next steps.</p><span class="contact-hero-index">04 / 04</span></div>
      <div class="contact-hero-photo"><img src="/projects/oak-kitchen/project.jpg" alt="Sample kitchen project detail" /><span class="sample-stamp">SAMPLE PROJECT</span></div>
      <div class="contact-stripes" aria-hidden="true"></div>
    </section>
    <section class="contact-main section-pad">
      <div class="contact-form-side" data-reveal>
        <div class="contact-form-heading"><p class="eyebrow"><i></i> FREE ESTIMATE</p><h2>TELL US A<br /><em>BIT ABOUT IT.</em></h2><p>Fields marked <span>*</span> are required. Your enquiry opens in WhatsApp so you can send it directly to our team.</p></div>
        <form class="enquiry-form" novalidate @submit.prevent="sendWhatsApp">
          <div class="form-row">
            <label class="form-field" for="field-name"><span>Full Name <b>*</b></span><input id="field-name" v-model="form.name" autocomplete="name" placeholder="Your name" :aria-invalid="!!errors.name" :aria-describedby="errors.name ? 'error-name' : undefined" @input="clearError('name')" /><small v-if="errors.name" id="error-name" class="field-error">{{ errors.name }}</small></label>
            <label class="form-field" for="field-phone"><span>Phone <b>*</b></span><input id="field-phone" v-model="form.phone" type="tel" autocomplete="tel" placeholder="(000) 000-0000" :aria-invalid="!!errors.phone" :aria-describedby="errors.phone ? 'error-phone' : undefined" @input="clearError('phone')" /><small v-if="errors.phone" id="error-phone" class="field-error">{{ errors.phone }}</small></label>
          </div>
          <div class="form-row">
            <label class="form-field" for="field-email"><span>Email</span><input id="field-email" v-model="form.email" type="email" autocomplete="email" placeholder="you@example.com" :aria-invalid="!!errors.email" :aria-describedby="errors.email ? 'error-email' : undefined" @input="clearError('email')" /><small v-if="errors.email" id="error-email" class="field-error">{{ errors.email }}</small></label>
            <label class="form-field" for="field-city"><span>City <b>*</b></span><input id="field-city" v-model="form.city" autocomplete="address-level2" placeholder="Your city" :aria-invalid="!!errors.city" :aria-describedby="errors.city ? 'error-city' : undefined" @input="clearError('city')" /><small v-if="errors.city" id="error-city" class="field-error">{{ errors.city }}</small></label>
          </div>
          <div class="form-row">
            <label class="form-field" for="field-service"><span>Service <b>*</b></span><select id="field-service" v-model="form.service" :aria-invalid="!!errors.service" :aria-describedby="errors.service ? 'error-service' : undefined" @change="clearError('service')"><option value="" disabled>Select a service</option><option v-for="service in serviceOptions" :key="service" :value="service">{{ service }}</option></select><small v-if="errors.service" id="error-service" class="field-error">{{ errors.service }}</small></label>
            <label class="form-field" for="field-budget"><span>Budget Range</span><select id="field-budget" v-model="form.budget"><option value="">Select a range (optional)</option><option>Under $10,000</option><option>$10,000–$25,000</option><option>$25,000–$50,000</option><option>$50,000–$100,000</option><option>$100,000+</option><option>Not sure yet</option></select></label>
          </div>
          <div class="form-row">
            <label class="form-field" for="field-date"><span>Preferred Start Date</span><input id="field-date" v-model="form.startDate" type="date" /></label>
            <span class="form-field form-field-spacer" aria-hidden="true"></span>
          </div>
          <label class="form-field" for="field-message"><span>Message <b>*</b></span><textarea id="field-message" v-model="form.message" rows="4" placeholder="Tell us about your space and what you have in mind..." :aria-invalid="!!errors.message" :aria-describedby="errors.message ? 'error-message' : undefined" @input="clearError('message')"></textarea><small v-if="errors.message" id="error-message" class="field-error">{{ errors.message }}</small></label>
          <button class="whatsapp-submit" type="submit"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.5 0 .1 5.3.1 11.9c0 2.1.6 4.1 1.6 5.9L0 24l6.4-1.7a12 12 0 0 0 5.7 1.5h.1c6.6 0 12-5.3 12-11.9 0-3.2-1.3-6.1-3.7-8.4ZM12.1 21.8h-.1a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.8 1 1-3.7-.2-.4a9.7 9.7 0 0 1-1.5-5.2c0-5.5 4.5-9.9 10-9.9 2.6 0 5.1 1 7 2.9a9.8 9.8 0 0 1 2.9 7c0 5.4-4.5 9.9-10 9.9Zm5.5-7.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2-.2.3-.7.9-.9 1.1-.2.2-.3.2-.7.1-.3-.2-1.2-.4-2.3-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.5.1-.6l.5-.6.3-.5c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.1 3c.1.2 2 3 4.8 4.1.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 1.9-1.3.2-.7.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3Z"/></svg>WhatsApp Enquiry <span>↗</span></button>
          <p class="form-disclaimer">Your details will be added to a WhatsApp message. Review the message and send it in WhatsApp to complete your enquiry.</p>
        </form>
      </div>
      <aside class="contact-sidebar" data-reveal>
        <div class="contact-sidebar-card"><p class="eyebrow eyebrow-light"><i></i> REACH OUR TEAM</p><h2>LET'S TALK<br /><em>DETAILS.</em></h2><div class="contact-info-block"><span>CALL US</span><a :href="`tel:${PHONE_TEL}`">{{ PHONE_DISPLAY }} <b>↗</b></a></div><div class="contact-info-block"><span>FOLLOW ALONG</span><a :href="INSTAGRAM_URL" target="_blank" rel="noreferrer">{{ INSTAGRAM_HANDLE }} <b>↗</b></a></div><div class="contact-info-block"><span>SERVICE AREA</span><p>{{ SERVICE_AREA }}</p></div><div class="contact-sidebar-yellow"><span>RESIDENTIAL</span><i>+</i><span>COMMERCIAL</span></div></div>
        <div class="contact-side-note"><span class="note-mark">✳</span><p>Tell us what you're imagining.<br />We'll take it from there.</p></div>
      </aside>
    </section>
  </div>
</template>
