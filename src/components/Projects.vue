<script setup>
import { projectsData } from '../data'
</script>

<template>
  <section id="projects" class="relative py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16" v-reveal>
        <!-- <p class="eyebrow justify-center mb-3">selected-work</p> -->
        <h2 class="font-display text-3xl md:text-4xl font-bold text-slate-900">Featured projects</h2>
      </div>

      <div class="grid md:grid-cols-2 gap-8">
        <div
          v-for="project in projectsData"
          :key="project.id"
          class="group card-surface rounded-3xl overflow-hidden"
          v-reveal
        >
          <div class="relative overflow-hidden aspect-video">
            <img
              :src="project.image"
              :alt="project.title"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-indigo-900/20 via-transparent to-transparent group-hover:from-indigo-900/0 transition-colors"></div>
          </div>
          <div class="p-8">
            <h3 class="font-display text-2xl font-bold mb-3 text-slate-900">{{ project.title }}</h3>
            <p class="text-slate-600 mb-6">{{ project.description }}</p>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="tech in project.technologies"
                :key="tech"
                class="font-mono text-xs font-medium px-3 py-1 bg-slate-100 text-slate-600 rounded-md"
              >
                {{ tech }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>