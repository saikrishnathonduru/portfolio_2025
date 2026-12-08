<template>
  <section id="testimonial" class="py-20 scroll-mt-24 relative">
    <div class="space-y-8">
      <!-- Section Header -->
      <div class="space-y-2 text-left">
        <span class="text-xs font-mono uppercase tracking-widest font-semibold text-clay block">
          03 / Endorsements
        </span>
        <h2 class="font-title text-3xl sm:text-4xl font-bold tracking-tight text-ink">
          Colleague &amp; Leadership
          <span class="font-serif italic font-normal text-clay">Testimonials</span>
        </h2>
      </div>

      <!-- Frosted Glass Testimonials Grid -->
      <div
        class="grid grid-cols-1 gap-6"
        :class="testimonials.length >= 3 ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2'"
      >
        <article
          v-for="(testimonial, index) in testimonials"
          :key="index"
          class="glass-panel rounded-3xl p-7 sm:p-8 flex flex-col justify-between space-y-6 text-left transition-transform duration-300 hover:-translate-y-1"
        >
          <div class="space-y-3">
            <div class="font-serif text-4xl leading-none text-clay select-none">“</div>
            <p class="text-ink text-sm sm:text-base leading-relaxed">
              {{ testimonial.content }}
            </p>
          </div>

          <!-- Author Info -->
          <div class="flex items-center gap-3.5 pt-4 border-t border-stone-900/10">
            <div
              class="w-11 h-11 rounded-full glass-pill-clay flex items-center justify-center text-xs font-mono font-bold shrink-0"
            >
              {{ getInitials(testimonial.name) }}
            </div>
            <div>
              <h4 class="font-title font-bold text-ink text-sm">
                {{ testimonial.name }}
              </h4>
              <p class="text-xs text-ink-muted">
                {{ testimonial.role }}
              </p>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
const testimonials = [
  {
    content: "I highly recommend Saikrishna Thonduru, an outstanding AI Data Scientist who has transformed our AI capabilities and business intelligence. He has developed Power BI dashboards, AI-powered platforms, and advanced chatbots using Retrieval-Augmented Generation (RAG). His expertise in term extraction, SEO optimization, and speech-to-text services, combined with his strategic thinking and problem-solving skills, makes him a valuable asset to any team.",
    name: "David Benotmane",
    role: "Tech Strategist at Kern AG"
  },
  {
    content: "Having collaborated with Saikrishna on multiple data analytics and AI projects in the language sector, I was impressed by how quickly he grasped the requirements with minimal explanation—even when he was new to the field. His efficiency in gathering requirements, combined with his remarkable speed in delivering final solutions, made working with him a seamless experience. I have always enjoyed our collaboration and can highly recommend him both as a professional and as a person.",
    name: "Maren Zieger",
    role: "Head of Systems Engineering at KERN AG"
  }
]

const getInitials = (name) => {
  if (!name) return ''
  const nameParts = name.split(' ')
  if (nameParts.length === 1) {
    const singleName = nameParts[0]
    return singleName.charAt(0) + singleName.charAt(singleName.length - 1)
  }
  const firstName = nameParts[0]
  const lastName = nameParts[nameParts.length - 1]
  return firstName.charAt(0) + lastName.charAt(0)
}
</script>
