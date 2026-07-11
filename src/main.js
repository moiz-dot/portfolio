import { createApp } from 'vue'
import './style.css' // Ensure Tailwind directives are here
import App from './App.vue'
import './assets/theme.css'
import { reveal } from './directives/reveal'

const app = createApp(App)
app.directive('reveal', reveal)
app.mount('#app')
