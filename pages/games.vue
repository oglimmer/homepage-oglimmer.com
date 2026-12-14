<template>
  <div>
    <header class="max-w-2xl py-10">
      <p class="meta-label">the arcade</p>
      <h1 class="mt-4 font-display text-5xl font-semibold tracking-tight text-bone md:text-6xl">
        All games
      </h1>
      <p class="mt-4 leading-relaxed text-bone/70">
        Browser, board and card games. Most of them you can play right now.
      </p>
    </header>

    <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <ProjectCard
        v-for="(game, i) in games"
        :key="game.title"
        v-reveal="{ delay: (i % 3) * 70 }"
        :project="game"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { games } from '~/data/projects'
</script>
