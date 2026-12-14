<template>
  <article class="group flex flex-col surface-interactive p-6">
    <img
      v-if="project.image"
      :src="project.image"
      :alt="`Screenshot of ${project.title}`"
      width="1280"
      height="800"
      loading="lazy"
      class="mb-5 aspect-[16/10] w-full rounded-xl border border-bone/10 object-cover"
    >
    <h2 class="font-display text-xl font-semibold text-bone transition-colors group-hover:text-marigold-300">
      {{ project.title }}
    </h2>
    <p class="mt-2.5 flex-1 text-sm leading-relaxed text-bone/65">
      {{ project.text }}
    </p>
    <div v-if="project.techList" class="mt-4 flex flex-wrap gap-1.5">
      <span v-for="tech in parseTechList(project.techList)" :key="tech" class="tag">{{ tech }}</span>
    </div>
    <div class="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-bone/10 pt-4">
      <a
        v-for="[url, label] in project.linkData"
        :key="url"
        :href="url"
        target="_blank"
        rel="noopener noreferrer"
        class="font-mono text-xs text-bone/60 transition-colors hover:text-marigold-300"
      >{{ label }} <span aria-hidden="true">↗</span></a>
    </div>
  </article>
</template>

<script setup lang="ts">
import { type Project, parseTechList } from '~/data/projects'

defineProps<{ project: Project }>()
</script>
