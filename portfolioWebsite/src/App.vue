<template>
  <div class="min-h-screen bg-canvas text-ink editorial-fine-grid relative selection:bg-clay selection:text-white">
    <!-- Ambient Warm Daylight Orbs for Real Frosted Glass Refraction -->
    <div class="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      <div
        class="animate-orb-drift absolute -top-24 right-[6%] w-[480px] h-[480px] rounded-full opacity-45 blur-3xl"
        style="background: radial-gradient(circle, rgba(232, 155, 84, 0.48) 0%, rgba(251, 191, 36, 0.18) 55%, transparent 75%);"
      ></div>
      <div
        class="animate-orb-drift absolute top-[35%] -left-28 w-[460px] h-[460px] rounded-full opacity-35 blur-3xl"
        style="animation-delay: -5s; background: radial-gradient(circle, rgba(204, 107, 50, 0.32) 0%, rgba(246, 190, 140, 0.20) 55%, transparent 75%);"
      ></div>
      <div
        class="animate-orb-drift absolute top-[70%] right-[4%] w-[520px] h-[520px] rounded-full opacity-35 blur-3xl"
        style="animation-delay: -9s; background: radial-gradient(circle, rgba(232, 155, 84, 0.32) 0%, rgba(204, 107, 50, 0.18) 55%, transparent 75%);"
      ></div>
    </div>

    <!-- Floating Frosted Glass Navigation -->
    <Navigation />

    <!-- Main Content -->
    <main class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <Hero />
      <About />
      <Projects />
      <Testimonials />
      <Contact />
    </main>

    <!-- Frosted Glass Footer -->
    <footer class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 pt-4">
      <div class="glass-panel rounded-3xl px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div class="flex items-center gap-3">
          <svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M7.5 4.5H4v15h3.5M16.5 4.5H20v15h-3.5"
              stroke="#E89B54"
              stroke-width="2.1"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M14.5 9.2c-.5-.8-1.4-1.2-2.5-1.2-1.6 0-2.7.8-2.7 2 0 2.5 5.4 1.5 5.4 4.2 0 1.3-1.2 2.1-2.9 2.1-1.3 0-2.3-.5-2.8-1.4"
              stroke="#C05E26"
              stroke-width="2.3"
              stroke-linecap="round"
            />
          </svg>
          <span class="text-ink-secondary font-medium">
            © {{ new Date().getFullYear() }} Saikrishna Thonduru. All rights reserved.
          </span>
        </div>

        <div class="flex flex-wrap items-center gap-2 font-mono text-[11px]">
          <a
            href="https://www.parlumina.ch/en/"
            target="_blank"
            rel="noopener"
            class="group glass-pill-clay px-3 py-1 rounded-full font-semibold hover:opacity-85 transition inline-flex items-center gap-1"
          >
            <span>Parlumina</span>
            <svg class="w-3 h-3 shrink-0 arrow-icon arrow-ne" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M7 17L17 7M7 7h10v10" />
            </svg>
          </a>
          <a
            href="#home"
            class="group glass-pill px-3 py-1 rounded-full text-ink font-semibold hover:bg-white/80 transition inline-flex items-center gap-1"
          >
            <span>Top</span>
            <svg class="w-3 h-3 shrink-0 arrow-icon arrow-up" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { defineAsyncComponent } from 'vue'
import Navigation from './components/Navigation.vue'
import Hero from './components/sections/Hero.vue'
import About from './components/sections/About.vue'

const Projects = defineAsyncComponent(() => import('./components/sections/Projects.vue'))
const Testimonials = defineAsyncComponent(() => import('./components/sections/Testimonials.vue'))
const Contact = defineAsyncComponent(() => import('./components/sections/Contact.vue'))
</script>
