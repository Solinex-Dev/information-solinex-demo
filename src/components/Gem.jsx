import React, { useEffect, useRef } from 'react'
import { drawGem } from './gem'
import { stillMotion } from './motion'

// Hero: the pieces come together once, then the shape turns slowly. Drag to turn it.
export function LiveGem({ label }) {
  const ref = useRef(null)
  const slot = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    // The canvas covers the whole hero so loose pieces are never cut off; the slot says where the shape sits.
    const place = () => {
      const a = canvas.getBoundingClientRect()
      const b = slot.current.getBoundingClientRect()
      const stacked = window.matchMedia('(max-width: 900px)').matches
      return {
        x: b.left - a.left + b.width / 2,
        y: b.top - a.top + b.height / 2,
        size: b.width,
        // Loose pieces stay off the text: below it when stacked, to the right of it otherwise.
        minX: stacked ? -Infinity : b.left - a.left,
        minY: stacked ? b.top - a.top + 16 : -Infinity,
      }
    }
    let box = place()
    const still = stillMotion()
    const angle = [0.35, 0.5, 0]
    let start = null
    let frame = 0
    let visible = true
    let drag = null
    let last = 0

    const paint = (now) => {
      if (start === null) start = now
      const seconds = (now - start) / 1000
      const step = Math.min(0.05, seconds - last)
      last = seconds
      if (!still && !drag) angle[1] += step * 0.16
      drawGem(canvas, { assembled: still ? 1 : Math.min(1, Math.max(0, (seconds - 0.5) / 2.4)), angle, time: seconds, box })
      if (visible && (!still || drag)) frame = requestAnimationFrame(paint)
    }
    const restart = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(paint)
    }
    restart()

    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) restart()
    })
    seen.observe(canvas)
    const sized = new ResizeObserver(() => { box = place(); restart() })
    sized.observe(canvas)

    const down = (e) => {
      drag = [e.clientX, e.clientY]
      canvas.setPointerCapture(e.pointerId)
      restart()
    }
    const move = (e) => {
      if (!drag) return
      angle[1] += (e.clientX - drag[0]) * 0.008
      angle[0] += (e.clientY - drag[1]) * 0.008
      drag = [e.clientX, e.clientY]
    }
    const up = () => { drag = null }
    canvas.addEventListener('pointerdown', down)
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerup', up)
    canvas.addEventListener('pointercancel', up)
    return () => {
      cancelAnimationFrame(frame)
      seen.disconnect()
      sized.disconnect()
      canvas.removeEventListener('pointerdown', down)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerup', up)
      canvas.removeEventListener('pointercancel', up)
    }
  }, [])

  return (
    <>
      <div ref={slot} className="gem-slot" />
      <canvas ref={ref} className="gem-live" role="img" aria-label={label} />
    </>
  )
}
