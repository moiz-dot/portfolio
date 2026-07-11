<script setup>
import { personalData, skillsData } from '../data'

const stats = [
  { label: 'Years Experience', value: '2+' },
  { label: 'Projects Completed', value: '15+' },
  { label: 'Happy Clients', value: '10+' },
  { label: 'Cups of Coffee', value: '∞' },
]
</script>

<template>
  <section id="about" class="relative py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16" v-reveal>
        <!-- <p class="eyebrow justify-center mb-3">about-me</p> -->
        <h2 class="font-display text-3xl md:text-4xl font-bold text-slate-900">Get to know me</h2>
      </div>

      <div class="grid md:grid-cols-2 gap-12 items-center">
        <div v-reveal>
          <p class="text-lg text-slate-600 leading-relaxed mb-8">
            {{ personalData.summary }}
          </p>
          <div class="flex flex-wrap gap-2.5">
            <span
              v-for="skill in [...skillsData.frontend.slice(0, 3), ...skillsData.backend.slice(0, 3)]"
              :key="skill"
              class="font-mono text-xs font-medium bg-violet-50 text-violet-700 px-3.5 py-1.5 rounded-full border border-violet-100"
            >
              {{ skill }}
            </span>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-5" v-reveal>
          <div v-for="stat in stats" :key="stat.label" class="card-surface p-6 rounded-2xl text-center">
            <div class="font-display gradient-text text-4xl font-bold mb-2">{{ stat.value }}</div>
            <div class="text-slate-500 font-medium text-sm">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>