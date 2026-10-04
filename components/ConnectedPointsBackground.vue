<template>
  <canvas ref="canvasRef" class="fixed inset-0 z-0 bg-ink-900" />
</template>

<script setup lang="ts">
interface Point {
  x: number
  y: number
  vx: number
  vy: number
  fast?: boolean
  massive?: boolean
  baseSpeed: number
  opacity: number
}

const canvasRef = ref<HTMLCanvasElement | null>(null)
const points: Point[] = []

const CONNECTION_DISTANCE = 100
const POINT_DENSITY = 5000 // One point per X square pixels
const MASSIVE_CHANCE = 0.2 // 1 in 5 fast points is super massive
const GRAVITY = 200 // Pull strength of a massive point
const GRAVITY_SOFTENING = 50 // Avoids extreme pull when very close
const SPEED_RELAX = 0.99 // How fast pulled points calm down to their base speed

let animationId: number | null = null
let fastPointTimeout: ReturnType<typeof setTimeout> | null = null
let fastPointsActive = false

function initPoints(canvas: HTMLCanvasElement) {
  const area = canvas.width * canvas.height
  const numPoints = Math.floor(area / POINT_DENSITY)

  points.length = 0
  for (let i = 0; i < numPoints; i++) {
    const angle = Math.random() * Math.PI * 2
    const speed = 0.1 + Math.random() * 0.4
    points.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      baseSpeed: speed,
      opacity: 0, // Start invisible, will fade in
    })
  }
}

function spawnFastPoint(canvas: HTMLCanvasElement) {
  const fromLeft = Math.random() < 0.5
  const angle = (Math.random() - 0.5) * Math.PI * 0.5
  const massive = Math.random() < MASSIVE_CHANCE
  // Massive points are slower, so their pull has time to show
  const speed = massive ? 2 + Math.random() * 2 : 4 + Math.random() * 4

  const point: Point = {
    x: fromLeft ? 0 : canvas.width,
    y: Math.random() * canvas.height,
    vx: Math.cos(angle) * speed * (fromLeft ? 1 : -1),
    vy: Math.sin(angle) * speed,
    fast: true,
    massive,
    baseSpeed: speed,
    opacity: 1, // Fast points appear immediately
  }
  points.push(point)

  scheduleFastPoint(canvas)
}

function scheduleFastPoint(canvas: HTMLCanvasElement) {
  const delay = 5000 + Math.random() * 10000
  fastPointTimeout = setTimeout(() => spawnFastPoint(canvas), delay)
}

// Timers keep running in a hidden tab, but requestAnimationFrame does not.
// Pause spawning while hidden so fast points don't pile up and burst on return.
function onVisibilityChange() {
  const canvas = canvasRef.value
  if (!canvas || !fastPointsActive)
    return

  if (fastPointTimeout) {
    clearTimeout(fastPointTimeout)
    fastPointTimeout = null
  }
  if (!document.hidden)
    scheduleFastPoint(canvas)
}

function applyGravity() {
  for (const source of points) {
    if (!source.massive) continue

    for (const point of points) {
      if (point === source) continue

      const dx = source.x - point.x
      const dy = source.y - point.y
      const d2 = dx * dx + dy * dy + GRAVITY_SOFTENING * GRAVITY_SOFTENING
      const f = GRAVITY / (d2 * Math.sqrt(d2))
      point.vx += dx * f
      point.vy += dy * f
    }
  }
}

function update(canvas: HTMLCanvasElement) {
  applyGravity()

  for (let i = points.length - 1; i >= 0; i--) {
    const point = points[i]
    if (!point) continue

    // Regular points drift back to their own speed after being pulled
    if (!point.fast) {
      const speed = Math.hypot(point.vx, point.vy)
      if (speed > point.baseSpeed) {
        const scale = (point.baseSpeed + (speed - point.baseSpeed) * SPEED_RELAX) / speed
        point.vx *= scale
        point.vy *= scale
      }
    }

    point.x += point.vx
    point.y += point.vy

    // Fade in effect - gradually increase opacity
    if (point.opacity < 1) {
      point.opacity = Math.min(1, point.opacity + 0.005) // ~3 seconds to fully fade in at 60fps
    }

    if (point.fast) {
      // Gravity can bend fast points, so check all four edges
      if (point.x < -50 || point.x > canvas.width + 50 || point.y < -50 || point.y > canvas.height + 50) {
        points.splice(i, 1)
      }
    }
    else {
      if (point.x < 0 || point.x > canvas.width) {
        point.vx *= -1
        point.x = Math.max(0, Math.min(canvas.width, point.x))
      }
      if (point.y < 0 || point.y > canvas.height) {
        point.vy *= -1
        point.y = Math.max(0, Math.min(canvas.height, point.y))
      }
    }
  }
}

function distance(p1: Point, p2: Point) {
  const dx = p1.x - p2.x
  const dy = p1.y - p2.y
  return Math.sqrt(dx * dx + dy * dy)
}

function draw(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) {
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  ctx.lineWidth = 1

  // Draw lines between close points
  for (let i = 0; i < points.length; i++) {
    const p1 = points[i]
    if (!p1) continue

    for (let j = i + 1; j < points.length; j++) {
      const p2 = points[j]
      if (!p2) continue

      const dist = distance(p1, p2)
      if (dist < CONNECTION_DISTANCE) {
        const distOpacity = 1 - (dist / CONNECTION_DISTANCE)
        const pointOpacity = Math.min(p1.opacity, p2.opacity)
        const hasFast = p1.fast || p2.fast
        if (hasFast) {
          // warm "spark" thread
          ctx.strokeStyle = `rgba(246, 205, 115, ${distOpacity * 0.7 * pointOpacity})`
        }
        else {
          // warm wool thread (bone)
          ctx.strokeStyle = `rgba(233, 214, 182, ${distOpacity * 0.42 * pointOpacity})`
        }
        ctx.beginPath()
        ctx.moveTo(p1.x, p1.y)
        ctx.lineTo(p2.x, p2.y)
        ctx.stroke()
      }
    }
  }

  // Draw regular points
  ctx.shadowBlur = 0
  for (const point of points) {
    if (!point.fast) {
      // warm marigold node
      ctx.fillStyle = `rgba(230, 175, 92, ${point.opacity * 0.9})`
      ctx.beginPath()
      ctx.arc(point.x, point.y, 2.4, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  // Draw fast points with glow (massive ones bigger and hotter)
  for (const point of points) {
    if (point.fast) {
      const size = point.massive ? 2.5 : 1

      if (point.massive) {
        ctx.shadowBlur = 80
        ctx.shadowColor = '#ff5500'
        ctx.fillStyle = `rgba(255, 120, 40, ${0.25 * point.opacity})`
        ctx.beginPath()
        ctx.arc(point.x, point.y, 24, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.shadowBlur = 20 * size
      ctx.shadowColor = '#ffdd44'
      ctx.fillStyle = `rgba(255, 255, 255, ${point.opacity})`
      ctx.beginPath()
      ctx.arc(point.x, point.y, 4 * size, 0, Math.PI * 2)
      ctx.fill()

      ctx.shadowBlur = 40 * size
      ctx.shadowColor = '#ff8800'
      ctx.fillStyle = `rgba(255, 200, 100, ${0.6 * point.opacity})`
      ctx.beginPath()
      ctx.arc(point.x, point.y, 6 * size, 0, Math.PI * 2)
      ctx.fill()
    }
  }
  ctx.shadowBlur = 0
}

function animate(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) {
  update(canvas)
  draw(ctx, canvas)
  animationId = requestAnimationFrame(() => animate(ctx, canvas))
}

function resize() {
  const canvas = canvasRef.value
  if (!canvas)
    return

  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
  initPoints(canvas)
}

onMounted(async () => {
  await nextTick()

  const canvas = canvasRef.value
  if (!canvas)
    return

  const ctx = canvas.getContext('2d')
  if (!ctx)
    return

  // Set canvas size immediately but delay spawning points
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight

  // Respect reduced-motion: render a single static "woven" frame, no loop.
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced) {
    initPoints(canvas)
    for (const p of points) p.opacity = 1
    draw(ctx, canvas)
    return
  }

  window.addEventListener('resize', resize)
  document.addEventListener('visibilitychange', onVisibilityChange)

  // Start animation loop (will be empty until points spawn)
  animate(ctx, canvas)

  // Spawn points after 3 seconds
  setTimeout(() => {
    initPoints(canvas)

    // Start spawning fast points 5-15 seconds after regular points appear
    fastPointsActive = true
    if (!document.hidden)
      scheduleFastPoint(canvas)
  }, 3000)
})

onUnmounted(() => {
  window.removeEventListener('resize', resize)
  document.removeEventListener('visibilitychange', onVisibilityChange)
  if (animationId) {
    cancelAnimationFrame(animationId)
  }
  if (fastPointTimeout) {
    clearTimeout(fastPointTimeout)
  }
})
</script>
