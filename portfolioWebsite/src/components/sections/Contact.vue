<template>
  <section id="contact" class="py-20 scroll-mt-24 relative">
    <div class="glass-panel rounded-3xl p-8 sm:p-10 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <!-- Left Editorial Context Column -->
      <div class="lg:col-span-5 space-y-5 text-left">
        <span class="text-xs font-mono uppercase tracking-widest font-semibold text-clay block">
          04 / Contact
        </span>

        <h2 class="font-title text-3xl sm:text-4xl font-bold tracking-tight text-ink leading-tight">
          Let's build AI that
          <span class="font-serif italic font-normal text-clay">ships and lasts</span>.
        </h2>

        <p class="text-ink-secondary text-sm sm:text-base leading-relaxed">
          Feel free to reach out for collaboration opportunities, questions about my work,
          or just to say hello. I'm always open to discussing new projects and ideas.
        </p>

        <!-- Clean Glass Capsules (Zero separator dots) -->
        <div class="flex flex-wrap gap-2 pt-1 text-xs font-mono">
          <span class="glass-pill px-3.5 py-1.5 rounded-full text-ink-secondary">
            Zug, Switzerland
          </span>
          <span class="glass-pill-clay px-3.5 py-1.5 rounded-full font-semibold">
            Full-Stack AI @ INNOQ
          </span>
        </div>

        <div class="pt-2 flex items-center gap-3">
          <a
            href="https://www.linkedin.com/in/saikrishna-thonduru/"
            target="_blank"
            rel="noopener"
            class="group glass-pill px-4 py-2 rounded-full text-xs font-semibold text-ink hover:bg-white/85 transition inline-flex items-center gap-1.5"
          >
            <span>LinkedIn</span>
            <svg class="w-3.5 h-3.5 shrink-0 arrow-icon arrow-ne" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M7 17L17 7M7 7h10v10" />
            </svg>
          </a>
        </div>
      </div>

      <!-- Right Frosted Glass Form Column -->
      <div class="lg:col-span-7 w-full text-left">
        <!-- Success Message -->
        <div
          v-if="submitStatus === 'success'"
          class="glass-tile rounded-2xl p-5 border-emerald-500/30 bg-emerald-50/60 flex items-center gap-3 text-emerald-900 text-sm mb-4"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-5 w-5 text-emerald-600" fill="none" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span class="font-medium">Thank you! Your message has been sent successfully.</span>
        </div>

        <!-- Error Message -->
        <div
          v-if="submitStatus === 'error'"
          class="glass-tile rounded-2xl p-5 border-red-500/30 bg-red-50/60 flex items-center gap-3 text-red-900 text-sm mb-4"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-5 w-5 text-red-600" fill="none" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span class="font-medium">{{ errorMessage || 'Failed to submit the form. Please try again later.' }}</span>
        </div>

        <!-- Google Apps Script Form -->
        <form
          v-if="submitStatus !== 'success'"
          ref="contactForm"
          :action="scriptUrl"
          method="POST"
          target="hidden-iframe"
          @submit="handleFormSubmit"
          class="space-y-4"
        >
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <!-- Name Input -->
            <div>
              <label class="block text-xs font-mono font-medium text-ink-secondary mb-1.5">
                Name
              </label>
              <input
                type="text"
                name="name"
                v-model="formData.name"
                class="glass-input w-full rounded-xl px-4 py-3 text-sm"
                placeholder="Your name"
                required
              />
            </div>

            <!-- Email Input -->
            <div>
              <label class="block text-xs font-mono font-medium text-ink-secondary mb-1.5">
                Email
              </label>
              <input
                type="email"
                name="email"
                v-model="formData.email"
                class="glass-input w-full rounded-xl px-4 py-3 text-sm"
                placeholder="your.email@example.com"
                required
              />
            </div>
          </div>

          <!-- Message Input -->
          <div>
            <label class="block text-xs font-mono font-medium text-ink-secondary mb-1.5">
              Message
            </label>
            <textarea
              name="message"
              v-model="formData.message"
              rows="4"
              class="glass-input w-full rounded-xl px-4 py-3 text-sm resize-y"
              placeholder="Your message here..."
              required
            ></textarea>
          </div>

          <!-- Submit Button -->
          <div class="pt-1">
            <button
              type="submit"
              :disabled="isSubmitting"
              class="group px-7 py-3 rounded-full text-xs sm:text-sm font-semibold text-white shadow-md hover:opacity-95 hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-60 inline-flex items-center gap-2"
              style="background: linear-gradient(135deg, #B85A24, #D6763C);"
            >
              <span v-if="isSubmitting" class="inline-flex items-center gap-2">
                <span class="loading loading-spinner loading-xs"></span>
                Sending...
              </span>
              <span v-else class="inline-flex items-center gap-2">
                <span>Send Message</span>
                <svg class="w-4 h-4 shrink-0 arrow-icon arrow-right" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </button>
          </div>
        </form>

        <!-- Hidden iframe for fallback submission -->
        <iframe
          name="hidden-iframe"
          ref="hiddenIframe"
          style="display:none"
          @load="handleIframeLoad"
        ></iframe>
      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue'

const formData = reactive({
  name: '',
  email: '',
  message: ''
})

const isSubmitting = ref(false)
const submitStatus = ref(null)
const errorMessage = ref('')
const hiddenIframe = ref(null)

const scriptUrl = 'https://script.google.com/macros/s/AKfycbzmLeXSdO_rgXOE_mK9ulAj9_RTzG8DAdZx70O_YAkelAfNRp6aQjuS1aouDL-VgXJ5/exec'

const handleFormSubmit = async (e) => {
  e.preventDefault()
  isSubmitting.value = true
  submitStatus.value = null

  try {
    await fetch(scriptUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        name: formData.name,
        email: formData.email,
        message: formData.message
      })
    })

    submitStatus.value = 'success'
    formData.name = ''
    formData.email = ''
    formData.message = ''
    setTimeout(() => {
      submitStatus.value = null
    }, 5000)
  } catch (error) {
    console.error('Form submission error:', error)
    submitStatus.value = 'error'
    errorMessage.value = 'Something went wrong. Please try again.'
    setTimeout(() => {
      submitStatus.value = null
      errorMessage.value = ''
    }, 5000)
  } finally {
    isSubmitting.value = false
  }
}

const handleIframeLoad = () => {
  if (!isSubmitting.value) return

  try {
    const iframeContent = hiddenIframe.value.contentDocument || hiddenIframe.value.contentWindow.document
    const responseText = iframeContent.body.innerText || iframeContent.body.textContent

    let response
    try {
      response = JSON.parse(responseText)
    } catch (e) {
      if (responseText.includes('success')) {
        response = { success: true }
      } else {
        response = { success: false, error: responseText }
      }
    }

    if (response.success) {
      submitStatus.value = 'success'
      formData.name = ''
      formData.email = ''
      formData.message = ''
      setTimeout(() => {
        submitStatus.value = null
      }, 5000)
    } else {
      submitStatus.value = 'error'
      errorMessage.value = response.error || 'Failed to submit the form. Please try again later.'
      setTimeout(() => {
        submitStatus.value = null
        errorMessage.value = ''
      }, 5000)
    }
  } catch (error) {
    console.error('Error processing iframe response:', error)
    submitStatus.value = 'error'
    errorMessage.value = 'Something went wrong. Please try again.'
    setTimeout(() => {
      submitStatus.value = null
      errorMessage.value = ''
    }, 5000)
  } finally {
    isSubmitting.value = false
  }
}
</script>
