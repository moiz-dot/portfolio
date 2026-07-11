<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const isMenuOpen = ref(false)
const activeSection = ref('home')
const scrolled = ref(false)

const navLinks = [
  { name: 'Home', href: '#home', id: 'home' },
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Experience', href: '#experience', id: 'experience' },
  { name: 'Skills', href: '#skills', id: 'skills' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Contact', href: '#contact', id: 'contact' },
]

let sectionObserver
const onScroll = () => { scrolled.value = window.scrollY > 12 }

onMounted(() => {
  sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) activeSection.value = entry.target.id
      })
    },
    { threshold: 0.5 }
  )
  document.querySelectorAll('section[id]').forEach((section) => sectionObserver.observe(section))
  window.addEventListener('scroll', onScroll)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  if (sectionObserver) sectionObserver.disconnect()
})
</script>

<template>
  <nav :class="['fixed top-0 w-full z-50 transition-all duration-300', scrolled ? 'glass shadow-sm shadow-indigo-900/5' : 'bg-transparent']">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16 items-center">
        <a href="#home" class="flex items-center gap-3">
          <div class="flex gap-1.5">
            <!-- <span class="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span> -->
          </div>
          <span class="font-mono text-sm text-slate-500">
            <span class="font-semibold text-slate-800">Syed Muhammad Moiz</span><span class="text-violet-500 animate-pulse">_</span>
          </span>
        </a>

        <div class="hidden md:flex items-center gap-1">
          <a
            v-for="(link, i) in navLinks"
            :key="link.name"
            :href="link.href"
            :class="['relative px-4 py-2 text-sm font-medium font-mono transition-colors rounded-lg', activeSection === link.id ? 'text-violet-600' : 'text-slate-500 hover:text-slate-900']"
          >
            {{ link.name }}
            <span
              v-if="activeSection === link.id"
              class="absolute left-3 right-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
            ></span>
          </a>
        </div>

        <div class="md:hidden">
          <button @click="isMenuOpen = !isMenuOpen" class="text-slate-700 p-2" aria-label="Toggle menu">
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path v-if="!isMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <div v-show="isMenuOpen" class="md:hidden glass border-t border-white/40">
      <div class="px-4 pt-2 pb-4 space-y-1 font-mono">
        <a
          v-for="(link, i) in navLinks"
          :key="link.name"
          :href="link.href"
          @click="isMenuOpen = false"
          :class="['block px-3 py-2.5 text-sm rounded-lg transition-colors', activeSection === link.id ? 'text-violet-600 bg-violet-50' : 'text-slate-600 hover:text-violet-600']"
        >
          <span class="text-xs text-slate-400 mr-2">0{{ i + 1 }}</span>{{ link.name }}
        </a>
      </div>
    </div>
  </nav>
</template>