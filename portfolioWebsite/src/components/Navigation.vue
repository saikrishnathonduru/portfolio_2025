<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const activeSection = ref('home')
const isScrolled = ref(false)
const isMobileOpen = ref(false)

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'testimonial', label: 'Testimonials' }
]

let observer = null

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

const observeSections = () => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activeSection.value = entry.target.id
        }
      })
    },
    { rootMargin: '-25% 0px -55% 0px', threshold: 0.05 }
  )

  const registerTargets = () => {
    document.querySelectorAll('section[id]').forEach((section) => {
      observer.observe(section)
    })
  }

  registerTargets()
  // Re-scan once async sections finish mounting
  setTimeout(registerTargets, 700)
}

const handleNavClick = (id) => {
  activeSection.value = id
  isMobileOpen.value = false
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}

onMounted(() => {
  observeSections()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  if (observer) observer.disconnect()
})
</script>

<template>
  <header class="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pt-4">
    <nav
      class="glass-panel max-w-6xl mx-auto rounded-full px-4 sm:px-6 h-16 flex items-center justify-between transition-all duration-300"
      :class="{ 'shadow-lg': isScrolled }"
    >
      <!-- Bare Minimalist Citation Bracket [S] Brand Mark -->
      <a
        href="#home"
        @click.prevent="handleNavClick('home')"
        aria-label="Home"
        class="flex items-center justify-center w-9 h-9 group"
      >
        <svg
          class="w-6 h-6 transition-transform duration-300 group-hover:scale-110"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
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
      </a>

      <!-- Desktop Pill Navigation Links -->
      <div class="hidden md:flex items-center gap-1 text-xs font-medium text-ink-secondary">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="`#${item.id}`"
          @click.prevent="handleNavClick(item.id)"
          class="px-4 py-2 rounded-full transition-all duration-300"
          :class="
            activeSection === item.id
              ? 'glass-pill text-ink font-semibold'
              : 'hover:bg-white/50 hover:text-ink'
          "
        >
          {{ item.label }}
        </a>
      </div>

      <!-- Right CTA + Mobile Menu Trigger -->
      <div class="flex items-center gap-2.5">
        <a
          href="#contact"
          @click.prevent="handleNavClick('contact')"
          class="hidden sm:inline-flex items-center px-5 py-2.5 rounded-full text-white text-xs font-semibold shadow-sm hover:opacity-95 transition-all duration-300"
          style="background: linear-gradient(135deg, #B85A24, #D6763C);"
        >
          Get in Touch
        </a>

        <!-- Mobile Menu Button -->
        <button
          type="button"
          @click="isMobileOpen = !isMobileOpen"
          aria-label="Toggle navigation menu"
          class="md:hidden glass-pill w-10 h-10 rounded-full flex items-center justify-center text-ink hover:bg-white/80 transition"
        >
          <svg v-if="!isMobileOpen" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4 7h16M4 12h16M4 17h10" />
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </nav>

    <!-- Mobile Frosted Glass Dropdown Menu -->
    <div
      v-if="isMobileOpen"
      class="md:hidden glass-panel max-w-6xl mx-auto mt-2 rounded-3xl p-4 space-y-2 animate-fade-in"
    >
      <a
        v-for="item in navItems"
        :key="item.id"
        :href="`#${item.id}`"
        @click.prevent="handleNavClick(item.id)"
        class="block px-4 py-2.5 rounded-2xl text-sm font-medium transition"
        :class="
          activeSection === item.id
            ? 'glass-pill text-ink font-semibold'
            : 'text-ink-secondary hover:bg-white/50'
        "
      >
        {{ item.label }}
      </a>
      <div class="pt-2 border-t border-stone-900/10 flex items-center justify-end">
        <a
          href="#contact"
          @click.prevent="handleNavClick('contact')"
          class="px-5 py-2 rounded-full text-white text-xs font-semibold"
          style="background: linear-gradient(135deg, #B85A24, #D6763C);"
        >
          Get in Touch
        </a>
      </div>
    </div>
  </header>
</template>
