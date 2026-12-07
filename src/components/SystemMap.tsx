import { useEffect, useRef, useState } from 'react'
import type { BufferAttribute } from 'three'
import { ui } from '../content'

export const STATIONS = [
  { x: 0.1, y: 0.72 },
  { x: 0.28, y: 0.42 },
  { x: 0.5, y: 0.62 },
  { x: 0.71, y: 0.34 },
  { x: 0.9, y: 0.55 },
] as const

export default function SystemMap() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [live, setLive] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    // Mobile and reduced-motion users get a static map: Three.js is both heavy
    // and unnecessary for a non-interactive layout.
    const canRunLive =
      window.matchMedia('(pointer: fine)').matches &&
      window.matchMedia('(min-width: 900px)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!canRunLive) return

    let disposed = false
    let cleanup: (() => void) | undefined

    const start = async () => {
      // Dynamic import is the bundling boundary: Three.js (~600 kB) must not ship on every page.
      const THREE = await import('three')
      if (disposed) return

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
      let prefersReduced = reducedMotion.matches

      let renderer: InstanceType<typeof THREE.WebGLRenderer>
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
      } catch {
        return
      }

      const scene = new THREE.Scene()
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10)
      camera.position.z = 1
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      renderer.setPixelRatio(dpr)

      const GRID_COLOR = new THREE.Color('#0b0b0b')
      const RED = new THREE.Color('#e1261c')

      const pointMaterial = (color: InstanceType<typeof THREE.Color>, size: number, opacity = 1) =>
        new THREE.ShaderMaterial({
          uniforms: {
            pointColor: { value: color },
            pointSize: { value: size * dpr },
            pointOpacity: { value: opacity },
          },
          vertexShader: `
            uniform float pointSize;
            void main() {
              gl_PointSize = pointSize;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `,
          fragmentShader: `
            uniform vec3 pointColor;
            uniform float pointOpacity;
            void main() {
              if (length(gl_PointCoord - vec2(0.5)) > 0.5) discard;
              gl_FragColor = vec4(pointColor, pointOpacity);
            }
          `,
          transparent: true,
        })

      const base = STATIONS.map((station) => new THREE.Vector2(station.x * 2 - 1, 1 - station.y * 2))
      const current = base.map((point) => point.clone())
      const velocity = base.map(() => new THREE.Vector2())

      const grid: number[] = []
      for (let index = 1; index < 12; index += 1) {
        const x = -1 + (index / 12) * 2
        grid.push(x, -1, 0, x, 1, 0)
      }
      for (let index = 1; index < 8; index += 1) {
        const y = -1 + (index / 8) * 2
        grid.push(-1, y, 0, 1, y, 0)
      }
      const gridGeometry = new THREE.BufferGeometry()
      gridGeometry.setAttribute('position', new THREE.Float32BufferAttribute(grid, 3))
      const gridMaterial = new THREE.LineBasicMaterial({ color: GRID_COLOR, transparent: true, opacity: 0.1 })
      scene.add(new THREE.LineSegments(gridGeometry, gridMaterial))

      const lineGeometry = new THREE.BufferGeometry()
      lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(8 * 3), 3))
      const lineMaterial = new THREE.LineBasicMaterial({ color: GRID_COLOR, transparent: true, opacity: 0.45 })
      scene.add(new THREE.LineSegments(lineGeometry, lineMaterial))

      const particlesPerSegment = 3
      const particleCount = (STATIONS.length - 1) * particlesPerSegment
      const particleGeometry = new THREE.BufferGeometry()
      particleGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(particleCount * 3), 3))
      const particleMaterial = pointMaterial(RED, 5, 0.95)
      scene.add(new THREE.Points(particleGeometry, particleMaterial))

      const pointer = new THREE.Vector2()
      let hasPointer = false
      let frame = 0
      let visible = true
      let time = 0

      let stageWidth = 0
      let stageHeight = 0

      const dotElements = Array.from(container.querySelectorAll<HTMLElement>('.station-dot'))
      const labelElements = Array.from(container.querySelectorAll<HTMLElement>('.station'))

      const resize = () => {
        const width = container.clientWidth
        const height = container.clientHeight
        if (width === 0 || height === 0) return
        stageWidth = width
        stageHeight = height
        renderer.setSize(width, height, false)
      }

      const onPointerMove = (event: PointerEvent) => {
        const rect = container.getBoundingClientRect()
        pointer.set(
          ((event.clientX - rect.left) / rect.width) * 2 - 1,
          -(((event.clientY - rect.top) / rect.height) * 2 - 1),
        )
        hasPointer = true
      }

      const onPointerLeave = () => {
        hasPointer = false
      }

      container.addEventListener('pointermove', onPointerMove)
      container.addEventListener('pointerleave', onPointerLeave)

      const resizeObserver = new ResizeObserver(resize)
      resizeObserver.observe(container)
      resize()

      const intersectionObserver = new IntersectionObserver((entries) => {
        visible = entries.some((entry) => entry.isIntersecting)
      })
      intersectionObserver.observe(container)

      const linePositions = lineGeometry.getAttribute('position') as BufferAttribute
      const particlePositions = particleGeometry.getAttribute('position') as BufferAttribute

      const draw = (delta: number) => {
        time += delta
        const active = hasPointer && !prefersReduced
        const spring = 0.055
        const damping = 0.82

        current.forEach((point, index) => {
          const origin = base[index]
          let targetX = origin.x
          let targetY = origin.y

          if (active) {
            const dx = pointer.x - origin.x
            const dy = pointer.y - origin.y
            const distance = Math.hypot(dx, dy)
            const strength = Math.max(0, 1 - distance / 0.55) * 0.24
            targetX = origin.x + dx * strength
            targetY = origin.y + dy * strength
          }

          velocity[index].x = (velocity[index].x + (targetX - point.x) * spring) * damping
          velocity[index].y = (velocity[index].y + (targetY - point.y) * spring) * damping
          point.x += velocity[index].x
          point.y += velocity[index].y

          const offsetX = ((point.x - origin.x) * stageWidth) / 2
          const offsetY = (-(point.y - origin.y) * stageHeight) / 2
          const dot = dotElements[index]
          const label = labelElements[index]
          if (dot) dot.style.transform = `translate(calc(-50% + ${offsetX.toFixed(2)}px), calc(-50% + ${offsetY.toFixed(2)}px))`
          if (label) label.style.transform = `translate(calc(-50% + ${offsetX.toFixed(2)}px), calc(14px + ${offsetY.toFixed(2)}px))`
        })

        for (let index = 0; index < current.length - 1; index += 1) {
          linePositions.setXYZ(index * 2, current[index].x, current[index].y, 0)
          linePositions.setXYZ(index * 2 + 1, current[index + 1].x, current[index + 1].y, 0)
        }
        linePositions.needsUpdate = true

        for (let index = 0; index < particleCount; index += 1) {
          const segment = Math.floor(index / particlesPerSegment)
          const offset = index % particlesPerSegment
          const t = prefersReduced ? 0.5 : (time * 0.22 + offset / particlesPerSegment) % 1
          const from = current[segment]
          const to = current[segment + 1]
          particlePositions.setXYZ(index, from.x + (to.x - from.x) * t, from.y + (to.y - from.y) * t, 0)
        }
        particlePositions.needsUpdate = true

        renderer.render(scene, camera)
      }

      draw(0)
      setLive(true)

      let lastFrame = performance.now()

      const loop = () => {
        if (disposed) return
        frame = window.requestAnimationFrame(loop)
        if (!visible || prefersReduced) {
          lastFrame = performance.now()
          return
        }
        const now = performance.now()
        const delta = Math.min((now - lastFrame) / 1000, 0.05)
        lastFrame = now
        draw(delta)
      }

      const onMotionChange = (event: MediaQueryListEvent) => {
        prefersReduced = event.matches
        if (prefersReduced) draw(0)
      }
      reducedMotion.addEventListener('change', onMotionChange)

      if (!prefersReduced) {
        frame = window.requestAnimationFrame(loop)
      }

      cleanup = () => {
        window.cancelAnimationFrame(frame)
        resizeObserver.disconnect()
        intersectionObserver.disconnect()
        reducedMotion.removeEventListener('change', onMotionChange)
        container.removeEventListener('pointermove', onPointerMove)
        container.removeEventListener('pointerleave', onPointerLeave)
        gridGeometry.dispose()
        gridMaterial.dispose()
        lineGeometry.dispose()
        lineMaterial.dispose()
        particleGeometry.dispose()
        particleMaterial.dispose()
        renderer.dispose()
      }
    }

    void start()

    return () => {
      disposed = true
      cleanup?.()
    }
  }, [])

  return (
    <div className={`hero-stage${live ? ' hero-stage--live' : ''}`} ref={containerRef}>
      <svg
        className="system-map-static"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        {Array.from({ length: 11 }, (_, index) => {
          const x = ((index + 1) / 12) * 100
          return <line key={`x-${index}`} x1={x} y1="0" x2={x} y2="100" />
        })}
        {Array.from({ length: 7 }, (_, index) => {
          const y = ((index + 1) / 8) * 100
          return <line key={`y-${index}`} x1="0" y1={y} x2="100" y2={y} />
        })}
        <polyline points={STATIONS.map((station) => `${station.x * 100},${station.y * 100}`).join(' ')} />
        {STATIONS.slice(0, -1).flatMap((station, index) => {
          const next = STATIONS[index + 1]
          return [0.25, 0.5, 0.75].map((t) => (
            <circle
              key={`p-${index}-${t}`}
              className="map-particle"
              cx={(station.x + (next.x - station.x) * t) * 100}
              cy={(station.y + (next.y - station.y) * t) * 100}
              r="0.35"
            />
          ))
        })}
      </svg>
      <canvas ref={canvasRef} aria-hidden="true" />
      {STATIONS.map((station, index) => {
        const label = ui.systemMap.stations[index]
        return (
          <span key={label}>
            <span
              className={`station-dot${index === STATIONS.length - 1 ? ' station-dot--last' : ''}`}
              style={{ left: `${station.x * 100}%`, top: `${station.y * 100}%` }}
              aria-hidden="true"
            />
            <span
              className={`station${index === STATIONS.length - 1 ? ' station--last' : ''}`}
              style={{ left: `${station.x * 100}%`, top: `${station.y * 100}%` }}
            >
              {label}
            </span>
          </span>
        )
      })}
      <p className="visually-hidden">{ui.systemMap.description}</p>
    </div>
  )
}
