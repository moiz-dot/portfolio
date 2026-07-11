<script setup>
import { reactive, ref } from 'vue'
import { personalData } from '../data'

const form = reactive({ name: '', email: '', message: '' })
const status = ref('')

const handleSubmit = () => {
  if (form.name && form.email && form.message) {
    status.value = 'Thanks! Your message has been simulated as sent.'
    form.name = ''
    form.email = ''
    form.message = ''
  }
}
</script>

<template>
  <section id="contact" class="relative py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16" v-reveal>
        <!-- <p class="eyebrow justify-center mb-3">say-hello</p> -->
        <h2 class="font-display text-3xl md:text-4xl font-bold text-slate-900">Get in touch</h2>
      </div>

      <div class="grid lg:grid-cols-2 gap-16">
        <div v-reveal>
          <p class="text-slate-600 mb-8 text-lg">Feel free to reach out for collaborations or just a friendly hello!</p>
          <div class="space-y-5">
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-br from-indigo-100 to-violet-100 text-violet-600">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              </div>
              <span class="text-slate-700 font-medium">{{ personalData.email }}</span>
            </div>
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-br from-indigo-100 to-violet-100 text-violet-600">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              </div>
              <span class="text-slate-700 font-medium">{{ personalData.location }}</span>
            </div>
          </div>
        </div>

        <form @submit.prevent="handleSubmit" class="card-surface p-8 rounded-3xl" v-reveal>
          <div class="space-y-4">
            <input
              v-model="form.name"
              type="text"
              placeholder="Your name"
              required
              class="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white/70 focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none transition-shadow"
            />
            <input
              v-model="form.email"
              type="email"
              placeholder="Your email"
              required
              class="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white/70 focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none transition-shadow"
            />
            <textarea
              v-model="form.message"
              rows="4"
              placeholder="Your message"
              required
              class="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white/70 focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none transition-shadow"
            ></textarea>
            <button type="submit" class="btn-gradient w-full text-white font-semibold py-3.5 rounded-xl">
              Send message
            </button>
          </div>
          <p v-if="status" class="mt-4 text-emerald-600 text-center font-medium">{{ status }}</p>
        </form>
      </div>
    </div>
  </section>
</template>