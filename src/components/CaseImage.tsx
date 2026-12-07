import type { CaseStudy } from '../content'
import { ui } from '../content'

type CaseImageProps = {
  study: CaseStudy
  priority?: boolean
  sizes: string
}

const widths = [600, 900, 1200]

export default function CaseImage({ study, priority = false, sizes }: CaseImageProps) {
  const slug = study.slug
  const base = study.imageBase ?? `/images/case-${slug}`
  // The prerender injects this map into the page before hydration.
  const globals = globalThis as unknown as { __CASE_INLINE__?: Record<string, string> }
  const inline = globals.__CASE_INLINE__?.[slug]
  const avif = widths.map((width) => `${base}-${width}.avif ${width}w`).join(', ')
  const webp = [
    ...widths.slice(0, -1).map((width) => `${base}-${width}.webp ${width}w`),
    `${base}.webp 1200w`,
  ].join(', ')

  return (
    <picture>
      {priority && inline ? (
        <source media="(max-width: 600px)" type="image/avif" srcSet={inline} />
      ) : null}
      <source type="image/avif" srcSet={avif} sizes={sizes} />
      <source type="image/webp" srcSet={webp} sizes={sizes} />
      <img
        src={study.image}
        alt={`${ui.rows.caseAltBefore}${study.title}${ui.rows.caseAltAfter}`}
        width={1200}
        height={800}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
      />
    </picture>
  )
}
