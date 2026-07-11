<script setup>
import Navigation from './components/Navigation.vue'
import AnimatedBackground from './components/AnimatedBackground.vue'
import Home from './views/Home.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <div class="font-sans text-slate-900 selection:bg-violet-200">
    <AnimatedBackground />
    <Navigation />
    <Home />
    <Footer />
  </div>
</template>