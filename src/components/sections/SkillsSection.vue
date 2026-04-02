<script setup lang="ts">
import { resume } from '../../data/resume'
</script>

<template>
  <section id="skills" class="py-24 px-6 max-w-4xl mx-auto">
    <p class="text-xs font-semibold tracking-widest text-[var(--color-accent)] uppercase mb-3">Навыки</p>
    <h2 class="text-3xl sm:text-4xl font-bold text-white mb-12">Технологии</h2>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-8">
      <div
        v-for="group in resume.skillGroups"
        :key="group.title"
        class="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6"
      >
        <h3 class="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
          {{ group.title }}
        </h3>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="skill in group.skills"
            :key="skill.name"
            :class="[
              'px-3 py-1.5 rounded-lg text-sm font-medium',
              skill.level === 'primary'
                ? 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20'
                : 'bg-white/5 text-gray-400 border border-white/10'
            ]"
          >
            {{ skill.name }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
