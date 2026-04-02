export interface SocialLink {
  label: string
  url: string
  icon: string
}

export interface Skill {
  name: string
  level: 'primary' | 'secondary'
}

export interface SkillGroup {
  title: string
  skills: Skill[]
}

export interface Experience {
  company: string
  role: string
  period: string
  location: string
  description: string
  stack: string[]
}

export interface Project {
  title: string
  description: string
  stack: string[]
  github?: string
  demo?: string
}

export const resume = {
  name: 'Кирилл',
  role: 'Frontend Developer',
  tagline: 'Vue 3 · TypeScript · Feature Sliced Design',
  about: `Frontend-разработчик с фокусом на Vue 3 и TypeScript. Строю масштабируемые SPA с чистой архитектурой, уделяю особое внимание типизации, производительности и качеству кода.`,
  location: 'Россия',
  email: 'your@email.com',
  socials: [
    { label: 'GitHub', url: 'https://github.com/yourusername', icon: 'github' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/yourusername', icon: 'linkedin' },
    { label: 'Telegram', url: 'https://t.me/yourusername', icon: 'telegram' },
  ] satisfies SocialLink[],

  skillGroups: [
    {
      title: 'Core',
      skills: [
        { name: 'Vue 3', level: 'primary' },
        { name: 'TypeScript', level: 'primary' },
        { name: 'JavaScript', level: 'primary' },
        { name: 'HTML / CSS', level: 'primary' },
      ],
    },
    {
      title: 'State & Data',
      skills: [
        { name: 'Pinia', level: 'primary' },
        { name: 'TanStack Query', level: 'primary' },
        { name: 'Zod', level: 'primary' },
        { name: 'Axios', level: 'secondary' },
      ],
    },
    {
      title: 'Tooling',
      skills: [
        { name: 'Vite', level: 'primary' },
        { name: 'Vitest', level: 'secondary' },
        { name: 'ESLint', level: 'secondary' },
        { name: 'Git', level: 'secondary' },
      ],
    },
    {
      title: 'Architecture',
      skills: [
        { name: 'Feature Sliced Design', level: 'primary' },
        { name: 'Vue Router 4', level: 'primary' },
        { name: 'CSS Modules', level: 'secondary' },
        { name: 'Tailwind CSS', level: 'secondary' },
      ],
    },
  ] satisfies SkillGroup[],

  experience: [
    {
      company: 'Компания А',
      role: 'Frontend Developer',
      period: '2023 — настоящее время',
      location: 'Удалённо',
      description: 'Разработка SPA на Vue 3 + TypeScript. Внедрил Feature Sliced Design, что сократило время онбординга новых разработчиков. Настроил TanStack Query для кеширования серверного стейта.',
      stack: ['Vue 3', 'TypeScript', 'Pinia', 'TanStack Query'],
    },
    {
      company: 'Компания Б',
      role: 'Junior Frontend Developer',
      period: '2021 — 2023',
      location: 'Офис',
      description: 'Поддержка и развитие корпоративного портала. Миграция с Options API на Composition API, написание unit-тестов с Vitest.',
      stack: ['Vue 2/3', 'JavaScript', 'Vuex'],
    },
  ] satisfies Experience[],

  projects: [
    {
      title: 'Проект 1',
      description: 'Краткое описание проекта. Что делает, какую проблему решает.',
      stack: ['Vue 3', 'TypeScript', 'Pinia'],
      github: 'https://github.com/yourusername/project1',
    },
    {
      title: 'Проект 2',
      description: 'Краткое описание второго проекта.',
      stack: ['Vue 3', 'TanStack Query', 'Zod'],
      github: 'https://github.com/yourusername/project2',
      demo: 'https://project2.vercel.app',
    },
  ] satisfies Project[],
} as const
