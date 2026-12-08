<template>
  <section id="projects" class="py-20 scroll-mt-24 relative">
    <div class="space-y-10">
      <!-- Section Header + Frosted Glass Category Filters -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div class="space-y-2 text-left">
          <span class="text-xs font-mono uppercase tracking-widest font-semibold text-clay block">
            02 / Selected Work
          </span>
          <h2 class="font-title text-3xl sm:text-4xl font-bold tracking-tight text-ink">
            Production Systems &amp;
            <span class="font-serif italic font-normal text-clay">Projects</span>
          </h2>
        </div>

        <!-- Category Filter Pills -->
        <div class="flex flex-wrap gap-2">
          <button
            v-for="category in categories"
            :key="category"
            type="button"
            @click="selectedCategory = category"
            class="px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-300"
            :class="
              selectedCategory === category
                ? 'bg-clay text-white shadow-md shadow-clay/25'
                : 'glass-pill text-ink-secondary hover:text-ink hover:bg-white/80'
            "
          >
            {{ category }}
          </button>
        </div>
      </div>

      <!-- Flagship Frosted Glass Spotlight: Parlumina -->
      <div class="glass-panel rounded-3xl p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden text-left">
        <!-- Warm Refracting Light Orb Behind Schematic -->
        <div
          class="absolute -right-12 -bottom-12 w-64 h-64 rounded-full blur-3xl opacity-35 pointer-events-none"
          style="background: radial-gradient(circle, #CC6B32, #E89B54);"
        ></div>

        <div class="lg:col-span-7 space-y-4 relative z-10">
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-3 py-1 rounded-full bg-clay text-white text-[11px] font-mono font-semibold shadow-sm">
              FLAGSHIP PRODUCT
            </span>
            <span class="glass-pill px-3 py-1 rounded-full text-[11px] font-mono text-ink-secondary">
              AGENTIC RAG &amp; PUBLIC DATA
            </span>
          </div>

          <h3 class="font-title text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            {{ flagshipProject.title }}
          </h3>

          <p class="text-sm sm:text-base text-ink-secondary leading-relaxed">
            {{ flagshipProject.description }}
          </p>

          <div class="flex flex-wrap gap-1.5 pt-1">
            <span
              v-for="tech in flagshipProject.technologies"
              :key="tech"
              class="glass-pill px-2.5 py-1 rounded-lg text-xs font-mono text-ink"
            >
              {{ tech }}
            </span>
          </div>

          <div class="pt-2">
            <a
              :href="flagshipProject.url"
              target="_blank"
              rel="noopener"
              class="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-white text-xs font-semibold shadow-sm hover:opacity-95 hover:-translate-y-0.5 transition-all duration-300"
              style="background: linear-gradient(135deg, #B85A24, #D6763C);"
            >
              <span>Visit Parlumina Live</span>
              <svg class="w-3.5 h-3.5 shrink-0 arrow-icon arrow-ne" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M7 17L17 7M7 7h10v10" />
              </svg>
            </a>
          </div>
        </div>

        <!-- Frosted Daylight Architecture Trace -->
        <div class="glass-tile lg:col-span-5 rounded-2xl p-5 sm:p-6 space-y-3.5 font-mono text-xs relative z-10">
          <div class="flex items-center justify-between pb-3 border-b border-stone-900/10">
            <span class="text-ink-secondary font-semibold">ARCHITECTURE FLOW</span>
            <span class="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-800 text-[10px] font-semibold">
              VERIFIED CITATIONS
            </span>
          </div>

          <div class="space-y-2.5">
            <div
              v-for="step in flagshipProject.architectureSteps"
              :key="step.num"
              class="p-3 rounded-xl flex items-center justify-between gap-3"
              :class="step.highlight ? 'glass-pill-clay font-semibold' : 'glass-pill text-ink'"
            >
              <span :class="step.highlight ? 'text-clay font-bold' : 'text-ink-muted'">
                {{ step.num }} {{ step.stage }}
              </span>
              <span class="text-right font-semibold">{{ step.detail }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Filterable Frosted Glass Project Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <article
          v-for="(project, idx) in filteredProjects"
          :key="project.title"
          @mouseenter="hoveredProject = project"
          @mouseleave="hoveredProject = null"
          class="glass-tile glass-tile-hover rounded-2xl p-6 flex flex-col justify-between space-y-5 text-left"
        >
          <div class="space-y-3">
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono text-xs font-bold text-clay">
                {{ String(idx + 2).padStart(2, '0') }}
              </span>
              <span class="glass-pill px-3 py-0.5 rounded-full text-[11px] font-medium text-ink-secondary">
                {{ project.category }}
              </span>
            </div>

            <h3 class="font-title text-lg font-bold text-ink leading-snug">
              {{ project.title }}
            </h3>

            <div class="flex flex-wrap items-center gap-1.5 -mt-1">
              <span class="glass-pill-clay px-2.5 py-0.5 rounded-full text-[11px] font-semibold">
                {{ project.company }}
              </span>
              <span class="glass-pill px-2.5 py-0.5 rounded-full text-[11px] text-ink-secondary">
                {{ project.period }}
              </span>
            </div>

            <p class="text-ink-secondary text-xs sm:text-sm leading-relaxed line-clamp-4">
              {{ project.description }}
            </p>
          </div>

          <div class="flex flex-wrap gap-1.5 pt-3 border-t border-stone-900/10">
            <span
              v-for="tech in project.technologies"
              :key="tech"
              class="glass-pill px-2.5 py-0.5 rounded-md text-[11px] font-mono text-ink"
            >
              {{ tech }}
            </span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'

const flagshipProject = {
  title: 'Parlumina — Swiss Parliament AI Assistant & Dashboard',
  description:
    'Built single-handedly from raw Swiss Parliament feeds to a live production product that answers civic and legislative questions with deterministic source citations.',
  technologies: ['Python', 'FastAPI', 'Qdrant', 'PostgreSQL', 'Vue.js', 'Stripe'],
  url: 'https://www.parlumina.ch/en/',
  architectureSteps: [
    { num: '01', stage: 'Ingestion', detail: 'Swiss Parl API + Transcripts', highlight: false },
    { num: '02', stage: 'Hybrid Index', detail: 'PostgreSQL + Qdrant', highlight: false },
    { num: '03', stage: 'Cited Answer', detail: 'Linked to Primary Source', highlight: true }
  ]
}

const projects = [
  {
    title: 'ASGS Academy',
    company: 'INNOQ',
    period: 'Current',
    description: 'Building e-learning modules with an integrated AI learning assistant.',
    technologies: ['AI learning assistant', 'E-learning'],
    category: 'AI Products'
  },
  {
    title: 'Crisis Cockpit',
    company: 'INNOQ',
    period: 'Demo',
    description: 'A demo that turns news articles into a live crisis overview.',
    technologies: ['News data', 'LLM', 'Live overview'],
    category: 'AI Products'
  },
  {
    title: 'INNOCHAT',
    company: 'INNOQ',
    period: 'AI chatbot platform',
    description: 'Localised the platform into multiple languages, integrated additional LLM models, enhanced the application and built new use cases on top of it.',
    technologies: ['LLM Integration', 'Localisation', 'Chatbot'],
    category: 'AI Products'
  },
  {
    title: 'Web, Growth & Automation',
    company: 'INNOQ',
    period: 'INNOCHAT & Aqualar',
    description: 'Built the INNOCHAT and Aqualar websites and optimised them for SEO, AEO and GEO, supported customer acquisition for both products, and automated social media and business workflows.',
    technologies: ['SEO / AEO / GEO', 'n8n', 'Make', 'Zapier'],
    category: 'Web & Automation'
  },
  {
    title: 'RAG Chatbot',
    company: 'KERN',
    period: '2023 - 2025',
    description: 'AI-powered chatbot using retrieval-augmented generation for automated customer support and knowledge retrieval.',
    technologies: ['LangChain', 'FastAPI', 'Vue.js', 'OpenAI API', 'Llama'],
    category: 'AI Products'
  },
  {
    title: 'AI Translation',
    company: 'KERN',
    period: '2023 - 2025',
    description: 'Translation system using large language models for high-quality multilingual translation.',
    technologies: ['LLMs', 'FastAPI', 'Vue.js', 'OpenRouter', 'Hugging Face'],
    category: 'NLP'
  },
  {
    title: 'Bilingual Term Extraction',
    company: 'KERN',
    period: 'NLP tool',
    description: 'Tool to identify and manage key terms across multiple languages.',
    technologies: ['spaCy', 'Django', 'HTML', 'CSS', 'JavaScript', 'PostgreSQL'],
    category: 'NLP'
  },
  {
    title: 'Power BI Dashboards',
    company: 'KERN',
    period: '2021 - 2023',
    description: 'Client-specific business dashboards and an internal executive dashboard with descriptive and comparative analytics.',
    technologies: ['Power BI', 'DAX', 'SQL', 'Python'],
    category: 'Data & BI'
  },
  {
    title: 'Internal Services Platform',
    company: 'KERN',
    period: '2021 - 2023',
    description: 'Django web application with automatic transcription, URL word count, reports, graphs, an import/export cost model and mt4client, deployed on an on-premises server.',
    technologies: ['Django', 'Python', 'Selenium', 'BeautifulSoup', 'Crawl4AI'],
    category: 'Data & BI'
  },
  {
    title: 'Transparent Object Detection',
    company: 'Research',
    period: 'M.Sc.',
    description: 'Detecting and classifying transparent cups on a conveyor with Tiny YOLO v2 for real-time robotic pick-and-place.',
    technologies: ['Tiny YOLO v2', 'Deep Learning', 'TensorFlow'],
    category: 'Computer Vision'
  }
]

const categories = ['All', 'AI Products', 'NLP', 'Data & BI', 'Web & Automation', 'Computer Vision']
const selectedCategory = ref('All')
const hoveredProject = ref(null)

const filteredProjects = computed(() => {
  if (selectedCategory.value === 'All') return projects
  return projects.filter((project) => project.category === selectedCategory.value)
})
</script>
