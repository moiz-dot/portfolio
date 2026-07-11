<script setup>
import { skillsData } from '../data'

const categories = [
  { name: 'Frontend', items: skillsData.frontend },
  { name: 'Backend', items: skillsData.backend },
  { name: 'Database', items: skillsData.database },
  { name: 'Tools', items: skillsData.tools },
  { name: 'Soft Skills', items: skillsData.softSkills },
]
</script>

<template>
  <section id="skills" class="relative py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16" v-reveal>
        <!-- <p class="eyebrow justify-center mb-3">stack</p> -->
        <h2 class="font-display text-3xl md:text-4xl font-bold text-slate-900">My skills</h2>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="cat in categories" :key="cat.name" class="card-surface p-8 rounded-2xl" v-reveal>
          <h3 class="font-mono text-sm font-semibold text-violet-600 mb-6 uppercase tracking-wider">{{ cat.name }}</h3>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="skill in cat.items"
              :key="skill"
              class="font-mono bg-slate-50 px-3 py-1.5 rounded-lg text-xs text-slate-700 border border-slate-100 hover:border-violet-200 hover:text-violet-700 hover:bg-violet-50 transition-colors"
            >
              {{ skill }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>