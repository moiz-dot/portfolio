<script setup>
import { personalData } from '../data'
const year = new Date().getFullYear()
</script>

<template>
  <footer class="relative border-t border-slate-100 py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-3">
      <!-- <p class="font-mono text-xs text-slate-400">// built with vue &amp; tailwind</p> -->
      <p class="font-mono text-xs text-slate-400">© {{ year }} {{ personalData.name }}. all rights reserved.</p>
    </div>
  </footer>
</template>