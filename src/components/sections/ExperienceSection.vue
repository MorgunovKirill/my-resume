<script setup lang="ts">
import { resume } from '../../data/resume'
</script>

<template>
  <section id="experience" class="py-24 px-6 max-w-4xl mx-auto">
    <p class="text-xs font-semibold tracking-widest text-[var(--color-accent)] uppercase mb-3">Опыт</p>
    <h2 class="text-3xl sm:text-4xl font-bold text-white mb-12">Места работы</h2>

    <div class="relative">
      <!-- vertical line -->
      <div class="absolute left-0 top-2 bottom-2 w-px bg-[var(--color-border)] hidden sm:block" />

      <div class="flex flex-col gap-10">
        <div
          v-for="job in resume.experience"
          :key="job.company + job.period"
          class="sm:pl-8 relative"
        >
          <!-- dot -->
          <div class="absolute left-0 top-2 w-2 h-2 rounded-full bg-[var(--color-accent)] -translate-x-[3px] hidden sm:block" />

          <div class="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 hover:border-gray-600 transition-colors duration-200">
            <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-3">
              <div>
                <h3 class="text-white font-semibold text-lg">{{ job.role }}</h3>
                <p class="text-[var(--color-accent)] font-medium">{{ job.company }}</p>
              </div>
              <div class="text-right shrink-0">
                <p class="text-gray-400 text-sm">{{ job.period }}</p>
                <p class="text-gray-600 text-sm">{{ job.location }}</p>
              </div>
            </div>
            <p class="text-gray-400 text-sm leading-relaxed mb-4">{{ job.description }}</p>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="tech in job.stack"
                :key="tech"
                class="px-2 py-1 bg-white/5 text-gray-400 text-xs rounded-md border border-white/10"
              >
                {{ tech }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
