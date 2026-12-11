<template>
  <div ref="container" class="fireworks" :style="sizeStyle" @pointerdown="handlePointer">
    <canvas ref="canvas" class="fireworks__canvas" aria-hidden="true" />
    <div class="fireworks__content"><slot /></div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

defineOptions({ name: 'VueDampFireworks' })
const props = defineProps({
  boxHeight: { type: Number, default: undefined },
  boxWidth: { type: Number, default: undefined },
  duration: { type: Number, default: 0 },
})

const canvas = ref()
const container = ref()
const viewport = ref({ width: 320, height: 500 })
const sizeStyle = computed(() => ({
  width: `${props.boxWidth ?? viewport.value.width}px`,
  height: `${props.boxHeight ?? viewport.value.height}px`,
}))

let ctx
let animationId
let stopTimer
let observer
let tick = 0
let autoLaunch = true
let seeds = []
let particles = []

const random = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min
const circle = (x, y, radius) => {
  ctx.beginPath()
  ctx.arc(x, y, radius, 0, Math.PI * 2)
  ctx.closePath()
}

const createParticle = (x, y, angle, hue) => {
  const drift = random(-20, 20) / 100
  let opacity = 1
  let fall = 0
  let speed = random(195, 205) / 100
  return {
    dead: false,
    move() {
      if (opacity <= 0) return void (this.dead = true)
      speed = Math.max(0, speed - 0.01)
      angle += drift
      opacity -= 0.005
      fall += 0.01
      x += speed * Math.sin((Math.PI / 180) * angle)
      y += speed * Math.cos((Math.PI / 180) * angle) + fall
    },
    draw() {
      ctx.fillStyle = `hsla(${hue}, 100%, 60%, ${opacity})`
      circle(x, y, 1)
      ctx.fill()
    },
  }
}

const createSeed = (x, y, hue = random(0, 359)) => {
  const angle = random(175, 185)
  const targetY = random(80, Math.max(100, y * 0.45))
  let speed = 2
  return {
    dead: false,
    move() {
      if (y > targetY) {
        speed += 0.05
        x += speed * Math.sin((Math.PI / 180) * angle)
        y += speed * Math.cos((Math.PI / 180) * angle)
        return
      }
      for (let a = 0; a < 360; a += 4) particles.push(createParticle(x, y, a + random(-200, 200) / 100, hue))
      this.dead = true
    },
    draw() {
      ctx.fillStyle = `hsl(${hue} 100% 65%)`
      circle(x, y, 3)
      ctx.fill()
    },
  }
}

const launch = (x, y) => {
  const width = container.value?.clientWidth ?? viewport.value.width
  const height = container.value?.clientHeight ?? viewport.value.height
  seeds.push(createSeed(x ?? random(20, Math.max(20, width - 20)), y ?? height - 20))
}
defineExpose({ launch })

const resize = () => {
  if (!canvas.value || !container.value) return
  const { width, height } = container.value.getBoundingClientRect()
  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  canvas.value.width = Math.round(width * ratio)
  canvas.value.height = Math.round(height * ratio)
  canvas.value.style.width = `${width}px`
  canvas.value.style.height = `${height}px`
  ctx = canvas.value.getContext('2d')
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
}

const draw = () => {
  if (!ctx || !container.value) return
  ctx.globalCompositeOperation = 'destination-out'
  ctx.fillStyle = 'rgba(0, 0, 0, .16)'
  ctx.fillRect(0, 0, container.value.clientWidth, container.value.clientHeight)
  ctx.globalCompositeOperation = 'lighter'
  seeds = seeds.filter((item) => (item.move(), !item.dead && item.draw(), !item.dead))
  particles = particles.filter((item) => (item.move(), !item.dead && item.draw(), !item.dead))
  if (autoLaunch && tick % 46 === 0) launch()
  tick += 1
  animationId = requestAnimationFrame(draw)
}

const resetDuration = () => {
  clearTimeout(stopTimer)
  autoLaunch = true
  if (props.duration > 0) stopTimer = setTimeout(() => { autoLaunch = false }, props.duration)
}
const handlePointer = (event) => {
  if (event.target.closest('button, a, input, select, textarea')) return
  const rect = container.value.getBoundingClientRect()
  launch(event.clientX - rect.left, event.clientY - rect.top)
}

watch(() => [props.boxWidth, props.boxHeight], () => requestAnimationFrame(resize))
watch(() => props.duration, resetDuration)
onMounted(() => {
  viewport.value = { width: Math.max(320, window.innerWidth), height: Math.max(420, window.innerHeight - 32) }
  observer = new ResizeObserver(resize)
  observer.observe(container.value)
  resize()
  resetDuration()
  draw()
})
onBeforeUnmount(() => {
  cancelAnimationFrame(animationId)
  clearTimeout(stopTimer)
  observer?.disconnect()
  seeds = []
  particles = []
})
</script>

<style scoped>
.fireworks { position: relative; max-width: 100%; margin: 0 auto; overflow: hidden; }
.fireworks__canvas { position: absolute; inset: 0; z-index: 1; pointer-events: none; }
.fireworks__content { position: relative; z-index: 2; width: 100%; height: 100%; }
</style>
