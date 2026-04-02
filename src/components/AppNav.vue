<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { resume } from '../data/resume'

const scrolled = ref(false)
const mobileOpen = ref(false)

const navLinks = [
  { label: 'О себе', href: '#about' },
  { label: 'Навыки', href: '#skills' },
  { label: 'Опыт', href: '#experience' },
  { label: 'Проекты', href: '#projects' },
  { label: 'Контакт', href: '#contact' },
]

function onScroll() {
  scrolled.value = window.scrollY > 20
}

onMounted(() => window.addEventListener('scroll', onScroll))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      scrolled
        ? 'bg-[#0f0f0f]/90 backdrop-blur-md border-b border-[var(--color-border)]'
        : 'bg-transparent'
    ]"
  >
    <nav class="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
      <a href="#hero" class="text-white font-bold text-lg tracking-tight hover:text-[var(--color-accent)] transition-colors duration-200">
        {{ resume.name }}
      </a>

      <!-- Desktop links -->
      <ul class="hidden sm:flex gap-6">
        <li v-for="link in navLinks" :key="link.href">
          <a
            :href="link.href"
            class="text-sm text-gray-400 hover:text-white transition-colors duration-200"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>

      <!-- Mobile burger -->
      <button
        class="sm:hidden text-gray-400 hover:text-white transition-colors"
        @click="mobileOpen = !mobileOpen"
        aria-label="Меню"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path v-if="!mobileOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </nav>

    <!-- Mobile menu -->
    <div
      v-if="mobileOpen"
      class="sm:hidden bg-[#0f0f0f]/95 backdrop-blur-md border-b border-[var(--color-border)] px-6 pb-4"
    >
      <ul class="flex flex-col gap-3 pt-2">
        <li v-for="link in navLinks" :key="link.href">
          <a
            :href="link.href"
            class="block text-sm text-gray-400 hover:text-white py-1.5 transition-colors duration-200"
            @click="mobileOpen = false"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>
    </div>
  </header>
</template>
