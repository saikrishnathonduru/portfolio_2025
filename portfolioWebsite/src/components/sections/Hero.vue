<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const startDate = new Date('2021-10-01')
const experience = ref('')
const isVisible = ref(false)
let intervalId = null

const calculateExperience = () => {
  const now = new Date()
  const diffInMonths =
    (now.getFullYear() - startDate.getFullYear()) * 12 +
    (now.getMonth() - startDate.getMonth())
  const years = Math.floor(diffInMonths / 12)
  const months = diffInMonths % 12
  experience.value = `${years}y ${months}m`
}

onMounted(() => {
  calculateExperience()
  intervalId = setInterval(calculateExperience, 30 * 24 * 60 * 60 * 1000)
  setTimeout(() => {
    isVisible.value = true
  }, 80)
})

onUnmounted(() => {
  if (intervalId) clearInterval(intervalId)
})
</script>

<template>
  <section id="home" class="pt-32 pb-24 md:pt-36 md:pb-28 scroll-mt-24 relative">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
      <!-- Left Editorial Column -->
      <div
        class="lg:col-span-7 space-y-6 text-left transition-all duration-700"
        :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
      >
        <!-- Clean Segmented Glass Capsules (Zero separator dots) -->
        <div class="flex flex-wrap items-center gap-2">
          <span class="glass-pill px-3.5 py-1.5 rounded-full text-xs font-semibold text-ink">
            Full-Stack AI Engineer
          </span>
          <span class="glass-pill-clay px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold">
            INNOQ Switzerland
          </span>
          <span class="glass-pill px-3.5 py-1.5 rounded-full text-xs font-mono text-ink-secondary">
            {{ experience }} Production AI
          </span>
        </div>

        <!-- Editorial Two-Tone Name Heading -->
        <div class="space-y-2">
          <p class="font-mono text-xs uppercase tracking-widest text-ink-muted">
            Hello, I'm
          </p>
          <h1 class="font-title text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-[-0.035em] leading-[1.02] text-ink">
            Saikrishna
            <span class="block font-serif italic font-normal text-clay mt-0.5">
              Thonduru
            </span>
          </h1>
        </div>

        <!-- Core Value Proposition -->
        <p class="text-lg sm:text-xl font-medium text-ink leading-relaxed max-w-xl">
          Building AI products from raw data to production — engineered so every answer can be verified.
        </p>

        <p class="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-xl">
          Full-Stack AI Engineer at <span class="text-ink font-semibold">INNOQ</span> in Zug, Switzerland.
          I built
          <a
            href="https://www.parlumina.ch/en/"
            target="_blank"
            rel="noopener"
            class="text-clay font-semibold border-b border-clay pb-0.5 hover:opacity-80 transition"
          >Parlumina</a>
          end to end: an AI assistant and dashboard for Swiss Parliament data that answers with citations.
        </p>

        <!-- Primary Actions & Social Glass Circles -->
        <div class="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="#projects"
            class="group px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-white shadow-md hover:opacity-95 hover:-translate-y-0.5 transition-all duration-300 inline-flex items-center gap-2"
            style="background: linear-gradient(135deg, #B85A24, #D6763C);"
          >
            <span>See my work</span>
            <svg class="w-4 h-4 shrink-0 arrow-icon arrow-down" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
          </a>

          <a
            href="https://www.parlumina.ch/en/"
            target="_blank"
            rel="noopener"
            class="group glass-pill px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-ink hover:bg-white/85 hover:-translate-y-0.5 transition-all duration-300 inline-flex items-center gap-2"
          >
            <span>Try Parlumina</span>
            <svg class="w-4 h-4 shrink-0 arrow-icon arrow-ne" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M7 17L17 7M7 7h10v10" />
            </svg>
          </a>

          <div class="flex items-center gap-2 pl-1">
            <a
              href="https://www.linkedin.com/in/saikrishna-thonduru/"
              target="_blank"
              rel="noopener"
              aria-label="LinkedIn Profile"
              class="glass-pill w-10 h-10 rounded-full flex items-center justify-center text-ink-secondary hover:text-clay hover:bg-white/85 hover:scale-105 transition-all duration-300"
            >
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <!-- Right Layered Glassmorphism Portrait Stage -->
      <div
        class="lg:col-span-5 transition-all duration-700 delay-150"
        :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
      >
        <div class="relative mx-auto max-w-sm group">
          <!-- Warm Ambient Glow Orbs Behind Glass Card for Genuine Refraction -->
          <div
            class="absolute -top-6 -right-6 w-44 h-44 rounded-full blur-2xl opacity-65 pointer-events-none transition-transform duration-700 group-hover:scale-110"
            style="background: linear-gradient(135deg, #E89B54, #CC6B32);"
          ></div>
          <div
            class="absolute -bottom-6 -left-6 w-40 h-40 rounded-full blur-2xl opacity-50 pointer-events-none"
            style="background: linear-gradient(135deg, #F3B982, #FDE68A);"
          ></div>

          <!-- Offset Decorative Frosted Back-Glass Sheet -->
          <div
            class="glass-tile absolute -inset-3 rounded-[32px] rotate-3 group-hover:rotate-6 transition-transform duration-700 pointer-events-none"
          ></div>

          <!-- Primary Frosted Glass Portrait Card -->
          <div class="glass-panel relative rounded-[28px] p-4 space-y-4">
            <div class="aspect-[4/4.35] rounded-2xl relative overflow-hidden border border-white/80 bg-sand">
              <img
                src="@/assets/Sai_foto.jpg"
                alt="Saikrishna Thonduru"
                class="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <!-- 3-Cell Vertical Hairline Telemetry Footer (Zero separator dots) -->
            <div class="grid grid-cols-3 divide-x divide-stone-900/10 text-center py-1">
              <div class="px-2">
                <div class="text-xs sm:text-sm font-bold text-ink">End-to-End</div>
                <div class="text-[11px] text-ink-muted">ETL to Cloud</div>
              </div>
              <div class="px-2">
                <div class="text-xs sm:text-sm font-bold text-ink">Cited AI</div>
                <div class="text-[11px] text-ink-muted">Source Verified</div>
              </div>
              <div class="px-2">
                <div class="text-xs sm:text-sm font-bold text-ink">Zug, CH</div>
                <div class="text-[11px] text-ink-muted">INNOQ</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
