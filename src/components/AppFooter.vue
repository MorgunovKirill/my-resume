<script setup lang="ts">
import { resume } from '../data/resume'
</script>

<template>
  <footer class="border-t border-[var(--color-border)] py-8 px-6 text-center">
    <p class="text-gray-600 text-sm">
      © {{ new Date().getFullYear() }} {{ resume.name }} · Built with Vue 3 + Vite
    </p>
  </footer>
</template>
