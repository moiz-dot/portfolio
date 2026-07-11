<script setup>
import { experienceData } from '../data'
</script>

<template>
  <section id="experience" class="relative py-24">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16" v-reveal>
        <!-- <p class="eyebrow justify-center mb-3">career-log</p> -->
        <h2 class="font-display text-3xl md:text-4xl font-bold text-slate-900">Work experience</h2>
      </div>

      <div class="space-y-10">
        <div
          v-for="(exp, index) in experienceData"
          :key="index"
          class="relative pl-8 border-l-2 border-violet-200"
          v-reveal
        >
          <div class="absolute -left-[9px] top-1 w-4 h-4 rounded-full border-4 border-white bg-gradient-to-br from-indigo-500 to-violet-500"></div>
          <div class="card-surface p-8 rounded-2xl">
            <div class="flex flex-col md:flex-row md:justify-between md:items-center mb-4 gap-2">
              <div>
                <h3 class="font-display text-xl font-bold text-slate-900">{{ exp.position }}</h3>
                <p class="text-violet-600 font-semibold">{{ exp.company }}</p>
              </div>
              <div class="font-mono text-xs text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full whitespace-nowrap w-fit">
                {{ exp.duration }} · {{ exp.location }}
              </div>
            </div>
            <ul class="space-y-2 text-slate-600">
              <li v-for="item in exp.responsibilities" :key="item" class="flex gap-2.5">
                <span class="text-violet-400 mt-1.5 flex-shrink-0">
                  <svg class="w-1.5 h-1.5" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="4"/></svg>
                </span>
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>