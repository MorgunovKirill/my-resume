<script setup lang="ts">
import { resume } from '../../data/resume'
</script>

<template>
  <section id="about" class="py-24 px-6 max-w-4xl mx-auto">
    <p class="text-xs font-semibold tracking-widest text-[var(--color-accent)] uppercase mb-3">О себе</p>
    <h2 class="text-3xl sm:text-4xl font-bold text-white mb-12">Немного обо мне</h2>

    <div class="flex flex-col sm:flex-row gap-10 items-start">
      <div class="shrink-0">
        <!-- Замени на <img> с твоим фото когда будет готово -->
        <div class="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-center text-5xl">
          👨‍💻
        </div>
      </div>

      <div class="flex flex-col gap-5">
        <p class="text-gray-300 text-lg leading-relaxed">
          {{ resume.about }}
        </p>
        <div class="flex items-center gap-2 text-gray-500 text-sm">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {{ resume.location }}
        </div>
      </div>
    </div>
  </section>
</template>
