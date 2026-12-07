import { useEffect, useRef } from 'react'

export default function Preloader() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      element.classList.add('is-done')
      return
    }

    let done = false
    const finish = () => {
      if (done) return
      done = true
      element.classList.add('is-done')
    }
    const timeout = window.setTimeout(finish, 520)
    if (document.readyState === 'complete') {
      finish()
    } else {
      window.addEventListener('load', finish, { once: true })
    }

    return () => {
      window.clearTimeout(timeout)
      window.removeEventListener('load', finish)
    }
  }, [])

  return (
    <div className="preloader" ref={ref} aria-hidden="true">
      <div className="preloader__inner">
        <span className="preloader__mark" />
        <span className="preloader__word">ARTILEKT</span>
        <span className="preloader__line">
          <span />
        </span>
      </div>
    </div>
  )
}
