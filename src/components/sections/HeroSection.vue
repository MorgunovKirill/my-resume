<script setup lang="ts">
import { resume } from '../../data/resume'
</script>

<template>
  <section id="hero" class="min-h-screen flex flex-col items-center justify-center text-center px-6 py-24">
    <p class="text-sm font-medium tracking-widest text-[var(--color-accent)] uppercase mb-4">
      Доступен для новых проектов
    </p>
    <h1 class="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4">
      {{ resume.name }}
    </h1>
    <h2 class="text-2xl sm:text-3xl font-semibold text-gray-300 mb-4">
      {{ resume.role }}
    </h2>
    <p class="text-gray-400 text-lg mb-10 max-w-md">
      {{ resume.tagline }}
    </p>
    <div class="flex flex-wrap gap-4 justify-center">
      <a
        href="#contact"
        class="px-6 py-3 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white font-medium rounded-lg transition-colors duration-200"
      >
        Написать мне
      </a>
      <a
        href="#experience"
        class="px-6 py-3 border border-[var(--color-border)] hover:border-gray-500 text-gray-300 hover:text-white font-medium rounded-lg transition-colors duration-200"
      >
        Посмотреть опыт
      </a>
    </div>
    <div class="mt-20 animate-bounce text-gray-600">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  </section>
</template>
