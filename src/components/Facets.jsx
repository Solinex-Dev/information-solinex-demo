import React, { useEffect, useRef } from 'react'
import { drawFacets } from './facets'
import { stillMotion } from './motion'

const FRAME = 1000 / 20

// Fills its section. Runs only while on screen, at a low frame rate, because it moves very slowly.
export default function Facets({ tone }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    let frame = 0
    let last = 0
    const paint = () => drawFacets(canvas, tone, performance.now() / 1000)
    const run = (now) => {
      frame = requestAnimationFrame(run)
      if (now - last < FRAME) return
      last = now
      paint()
    }
    const sized = new ResizeObserver(paint)
    sized.observe(canvas)
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting && !stillMotion()) frame = requestAnimationFrame(run)
    })
    seen.observe(canvas)
    return () => {
      cancelAnimationFrame(frame)
      sized.disconnect()
      seen.disconnect()
    }
  }, [tone])
  return <canvas ref={ref} className="facets" aria-hidden="true" />
}
