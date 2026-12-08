<template>
  <section id="about" class="py-20 scroll-mt-24 relative">
    <div class="space-y-8">
      <!-- Top Frosted Glass Engineering Philosophy Panel -->
      <div class="glass-panel rounded-3xl p-7 sm:p-10 space-y-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-8 border-b border-stone-900/10">
          <div class="lg:col-span-5 space-y-2 text-left">
            <span class="text-xs font-mono uppercase tracking-widest font-semibold text-clay block">
              01 / About &amp; Approach
            </span>
            <h2 class="font-title text-3xl sm:text-4xl font-bold tracking-tight text-ink leading-tight">
              Building AI that people can trust, from raw data to
              <span class="font-serif italic font-normal text-clay">production</span>.
            </h2>
          </div>

          <div class="lg:col-span-7 space-y-3 text-left text-sm sm:text-base text-ink-secondary leading-relaxed">
            <p>
              Most AI projects stall at the data, not the model. That is why my work starts where others skip ahead:
              <span class="text-ink font-semibold">first the problem, then the data, and only then the AI</span>.
              And no stopping at a demo: every product goes all the way to production and stays running.
            </p>
            <p class="text-xs sm:text-sm">
              <span class="text-clay font-semibold">Parlumina is the proof</span>: built single-handedly, from raw Swiss Parliament data
              to a live product that answers with citations. Open to conversations about
              <span class="text-ink font-medium">trustworthy AI, public data</span>, and turning ideas into products that ship.
            </p>
          </div>
        </div>

        <!-- 5 Principles as Nested Interactive Frosted Glass Tiles -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div
            v-for="(p, idx) in principles"
            :key="p.title"
            class="glass-tile glass-tile-hover rounded-2xl p-5 text-left space-y-2"
          >
            <div class="text-xs font-mono font-bold text-clay">
              0{{ idx + 1 }}
            </div>
            <h3 class="font-title font-bold text-sm text-ink leading-snug">
              {{ p.title }}
            </h3>
            <p class="text-xs text-ink-secondary leading-relaxed">
              {{ p.text }}
            </p>
          </div>
        </div>
      </div>

      <!-- Lower 2-Column Bento: Career & Education + Technical Stack -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <!-- Left: Experience & Education Glass Panel -->
        <div class="glass-panel lg:col-span-7 rounded-3xl p-7 sm:p-8 space-y-6 text-left">
          <div class="flex items-center justify-between gap-4">
            <div>
              <span class="text-[11px] font-mono uppercase tracking-wider text-clay font-semibold block">
                Career Trajectory
              </span>
              <h3 class="font-title text-xl font-bold text-ink">Experience &amp; Education</h3>
            </div>
            <span class="glass-pill px-3 py-1 rounded-full text-xs font-mono text-ink-secondary">
              2021 — Present
            </span>
          </div>

          <!-- Experience Timeline Cards -->
          <div class="space-y-3.5">
            <div
              v-for="(exp, index) in experience"
              :key="index"
              class="glass-tile glass-tile-hover rounded-2xl p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4"
            >
              <div class="sm:col-span-4">
                <span
                  class="text-xs font-mono font-semibold"
                  :class="index === 0 ? 'text-clay' : 'text-ink-muted'"
                >
                  {{ exp.period }}
                </span>
                <div class="text-xs font-medium text-ink-secondary mt-0.5">
                  {{ exp.company }}
                </div>
              </div>

              <div class="sm:col-span-8">
                <h4 class="font-title font-bold text-sm text-ink">
                  {{ exp.role }}
                </h4>
                <p class="text-xs text-ink-secondary leading-relaxed mt-1">
                  {{ exp.description }}
                </p>
              </div>
            </div>
          </div>

          <!-- Education Sub-Grid -->
          <div class="pt-2">
            <div class="text-[11px] font-mono uppercase tracking-wider text-ink-muted font-semibold mb-3">
              Academic Foundation
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div
                v-for="edu in education"
                :key="edu.degree + edu.year"
                class="glass-tile rounded-2xl p-4 flex items-center justify-between gap-3"
              >
                <div>
                  <h4 class="font-title font-bold text-xs sm:text-sm text-ink">{{ edu.field }}</h4>
                  <p class="text-xs text-ink-muted mt-0.5">{{ edu.degree }}</p>
                </div>
                <span class="glass-pill-clay px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold shrink-0">
                  {{ edu.year }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Expertise & Technologies Glass Panel -->
        <div class="glass-panel lg:col-span-5 rounded-3xl p-7 sm:p-8 flex flex-col justify-between space-y-6 text-left">
          <div class="space-y-6">
            <div>
              <span class="text-[11px] font-mono uppercase tracking-wider text-clay font-semibold block">
                Capabilities
              </span>
              <h3 class="font-title text-xl font-bold text-ink">Expertise &amp; Tech Stack</h3>
            </div>

            <!-- Core Expertise -->
            <div class="glass-tile rounded-2xl p-5 space-y-3">
              <div class="text-xs font-mono uppercase tracking-wider font-semibold text-clay">
                Core Domains
              </div>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="skill in expertise"
                  :key="skill"
                  class="glass-pill-clay px-3 py-1.5 rounded-xl text-xs font-semibold"
                >
                  {{ skill }}
                </span>
              </div>
            </div>

            <!-- Technologies -->
            <div class="glass-tile rounded-2xl p-5 space-y-3">
              <div class="text-xs font-mono uppercase tracking-wider font-semibold text-ink-secondary">
                Production Technologies
              </div>
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="tech in techStack"
                  :key="tech"
                  class="glass-pill px-2.5 py-1 rounded-lg text-xs font-mono font-medium text-ink hover:bg-white/85 transition"
                >
                  {{ tech }}
                </span>
              </div>
            </div>
          </div>

          <!-- Bottom Highlight Callout -->
          <div class="glass-tile rounded-2xl p-4 flex items-center justify-between gap-3">
            <div>
              <div class="text-[11px] font-mono uppercase text-ink-muted">End-to-End Ownership</div>
              <div class="text-xs font-semibold text-ink flex flex-wrap items-center gap-1.5 mt-0.5">
                <span>Data Ingestion</span>
                <svg class="w-3.5 h-3.5 text-clay shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
                <span>Evaluated AI</span>
                <svg class="w-3.5 h-3.5 text-clay shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
                <span>Cloud Ops</span>
              </div>
            </div>
            <a
              href="#projects"
              class="group glass-pill px-3 py-1.5 rounded-full text-xs font-semibold text-clay hover:bg-white/85 transition shrink-0 inline-flex items-center gap-1"
            >
              <span>Builds</span>
              <svg class="w-3.5 h-3.5 shrink-0 arrow-icon arrow-down" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 5v14M19 12l-7 7-7-7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const expertise = [
  'Agentic RAG',
  'AI Agents & Automation',
  'LLM Integration & Evaluation',
  'Data Engineering & ETL',
  'Full-Stack Development',
  'NLP',
  'Business Intelligence',
  'SEO / AEO / GEO'
]

const techStack = [
  'Python', 'FastAPI', 'Django', 'LangChain', 'AGNO', 'HuggingFace',
  'PyTorch', 'PostgreSQL', 'MySQL', 'Qdrant', 'Crawl4AI',
  'Vue.js', 'Tailwind CSS', 'JavaScript', 'Stripe',
  'AWS', 'Azure', 'Docker', 'n8n', 'Make', 'Zapier', 'Power BI', 'Git'
]

const education = [
  {
    degree: 'M.Sc. Engineering',
    field: 'Automation Technology',
    year: '2020'
  },
  {
    degree: 'B.Sc. Engineering',
    field: 'Mechanical Engineering',
    year: '2016'
  }
]

const principles = [
  { title: 'Problem first', text: "Start from the user's real question, not from the newest model." },
  { title: 'Data before AI', text: 'Clean, well-structured data is what makes an AI answer right.' },
  { title: 'Every answer should be checkable', text: "If a system can't show its source, it shouldn't be trusted." },
  { title: 'Own it end to end', text: 'Data, backend, AI, interface, payments, deployment and operations.' },
  { title: 'Ship, then improve', text: 'Real users teach more than any roadmap.' }
]

const experience = [
  {
    role: 'Full-Stack AI Engineer',
    company: 'INNOQ, Zug (CH)',
    period: 'May 2025 - Present',
    description: 'Designing, building and running AI products end to end, from raw data to paid software in production. Sole engineer on Parlumina.'
  },
  {
    role: 'Full-Stack Data Scientist',
    company: 'KERN Global Language Services',
    period: 'Oct 2023 - Apr 2025',
    description: 'LLM applications, RAG chatbots, LLM evaluation and NLP tools for a global language-services provider.'
  },
  {
    role: 'Machine Learning and Systems Engineer',
    company: 'KERN Global Language Services',
    period: 'Oct 2021 - Sep 2023',
    description: 'Power BI dashboards for clients and executives, and an internal Django platform (transcription, URL word count, reports, cost model).'
  },
  {
    role: 'Machine Learning Freelancer',
    company: 'Rawskill',
    period: '2021',
    description: 'OCR system for virtual football using Tesseract and image enhancement.'
  }
]
</script>
