import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    const root = document.documentElement

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let ringX = x
    let ringY = y
    let frame = 0
    let visible = false

    const move = (event: PointerEvent) => {
      if (!root.classList.contains('cursor-custom')) root.classList.add('cursor-custom')
      x = event.clientX
      y = event.clientY
      visible = true
      dot.style.opacity = '1'
      ring.style.opacity = '1'
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      const interactive = (event.target as Element | null)?.closest('a, button, summary, input, textarea, select')
      root.classList.toggle('cursor-hover', Boolean(interactive))
      root.classList.toggle('cursor-text', Boolean((event.target as Element | null)?.closest('input, textarea')))
    }

    const leave = () => {
      visible = false
      dot.style.opacity = '0'
      ring.style.opacity = '0'
    }

    const loop = () => {
      frame = window.requestAnimationFrame(loop)
      ringX += (x - ringX) * 0.16
      ringY += (y - ringY) * 0.16
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      if (!visible) {
        dot.style.opacity = '0'
        ring.style.opacity = '0'
      }
    }

    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    frame = window.requestAnimationFrame(loop)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      root.classList.remove('cursor-custom', 'cursor-hover', 'cursor-text')
    }
  }, [])

  return (
    <div className="cursor" aria-hidden="true">
      <div className="cursor__dot" ref={dotRef} />
      <div className="cursor__ring" ref={ringRef} />
    </div>
  )
}
