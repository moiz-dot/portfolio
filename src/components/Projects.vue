<script setup>
import { projectsData } from '../data'
</script>

<template>
  <section id="projects" class="relative py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      <div class="text-center mb-16" v-reveal>
        <h2 class="font-display text-3xl md:text-4xl font-bold text-slate-900">
          Selected Professional Projects
        </h2>

        <p class="mt-4 text-slate-600 max-w-3xl mx-auto">
          A selection of professional business applications I contributed to
          throughout my software development career using Laravel, Vue.js and
          modern web technologies.
        </p>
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

            <div class="absolute inset-0 bg-gradient-to-t from-indigo-900/20 via-transparent to-transparent"></div>

          </div>

          <div class="p-8">

            <h3 class="font-display text-2xl font-bold text-slate-900 mb-4">
              {{ project.title }}
            </h3>

            <p class="text-slate-600 mb-5">
              {{ project.description }}
            </p>

            <div class="mb-6">
              <h4 class="font-semibold text-slate-800 mb-2">
                My Contribution
              </h4>

              <p class="text-slate-600 text-sm leading-7">
                {{ project.contribution }}
              </p>
            </div>

            <div class="flex flex-wrap gap-2">

              <span
                v-for="tech in project.technologies"
                :key="tech"
                class="font-mono text-xs font-medium px-3 py-1 bg-slate-100 text-slate-700 rounded-md"
              >
                {{ tech }}
              </span>

            </div>

          </div>

        </div>

      </div>

      <div class="mt-16 text-center">

        <p class="text-slate-600 max-w-4xl mx-auto leading-8">

          In addition to these featured projects, I have contributed to the
          development of inventory management systems, POS applications,
          purchase & sales solutions, authentication systems, reporting modules,
          REST API integrations, and a variety of custom business applications
          across multiple industries. I enjoy designing scalable software
          solutions tailored to real-world business requirements.

        </p>

      </div>

    </div>
  </section>
</template>