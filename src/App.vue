<script setup>
import { ref } from 'vue'
import Fireworks from './components/Fireworks.vue'

const fireworks = ref()
const celebrate = () => {
  for (let i = 0; i < 6; i += 1) setTimeout(() => fireworks.value?.launch(window.innerWidth * (0.15 + i * 0.14)), i * 110)
}
</script>

<template>
  <main>
    <Fireworks ref="fireworks">
      <div class="demo">
        <nav>
          <a class="brand" href="#" aria-label="Damp Fireworks home"><span class="brand__spark">✦</span> DAMP FIREWORKS</a>
          <a href="https://github.com/dampion/Vue3-damp-fireworks" target="_blank" rel="noreferrer">GitHub ↗</a>
        </nav>
        <section class="hero">
          <p class="eyebrow">Vue 3 canvas component · v2.0</p>
          <h1>Make the night<br><em>come alive.</em></h1>
          <p class="intro">A tiny, dependency-free fireworks component with crisp canvas rendering and a Vue-friendly API.</p>
          <div class="actions">
            <button type="button" @click="celebrate">Launch celebration <span>↗</span></button>
            <code>pnpm add vue3-damp-fireworks</code>
          </div>
          <p class="hint"><span>◉</span> Click anywhere in the sky to launch a firework</p>
        </section>
        <footer><span>Vue 3.5 ready</span><span>High-DPI canvas</span><span>SSR safe</span></footer>
      </div>
    </Fireworks>
  </main>
</template>
