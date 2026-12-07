import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

const revealSelector = [
  '.section-head',
  '.problem-row',
  '.service-row',
  '.case-row',
  '.quality-score',
  '.process li',
  '.plan',
  '.principles li',
  '.faq details',
  '.outcome',
  '.check-list li',
  '.contact-list li',
  '.stack-group',
  '.timeline div',
  '.next-case',
  '.cta h2',
  '.cta-actions',
  '.section-note',
  '.data-table',
  '.token-card',
  '.type-row',
  '.space-row',
  '.motion-card',
  '.specimen',
  '.sitemap-group',
  '.ds-block',
].join(',')

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Motion() {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    if (reduceMotion() || window.matchMedia('(pointer: coarse)').matches) return

    let cancelled = false
    let context: { revert: () => void } | undefined
    let refreshOnLoad: (() => void) | undefined

    const run = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])

      if (cancelled) return

      gsap.registerPlugin(ScrollTrigger)

      context = gsap.context(() => {
        // Scroll reveals only cover what starts below the first viewport.
        const fold = window.innerHeight * 0.88
        const reveal = gsap.utils
          .toArray<HTMLElement>(revealSelector)
          .filter((element) => element.getBoundingClientRect().top > fold)

        if (reveal.length > 0) {
          gsap.set(reveal, { y: 24, opacity: 0 })

          ScrollTrigger.batch(reveal, {
            start: 'top 88%',
            once: true,
            interval: 0.08,
            batchMax: 4,
            onEnter: (batch) => {
              gsap.to(batch, {
                y: 0,
                opacity: 1,
                duration: 0.7,
                stagger: 0.06,
                ease: 'power3.out',
                overwrite: true,
                clearProps: 'transform',
              })
            },
          })
        }

        refreshOnLoad = () => ScrollTrigger.refresh()
        window.addEventListener('load', refreshOnLoad, { once: true })
        document.fonts?.ready.then(() => ScrollTrigger.refresh()).catch(() => {})
      }, document.body)
    }

    run().catch(() => {
      // The site must stay readable if the motion chunk cannot load.
      document.querySelectorAll<HTMLElement>(revealSelector).forEach((element) => {
        element.style.opacity = ''
        element.style.transform = ''
      })
    })

    return () => {
      cancelled = true
      if (refreshOnLoad) window.removeEventListener('load', refreshOnLoad)
      context?.revert()
    }
  }, [pathname])

  return null
}
