import React, { useEffect, useRef } from 'react'
import { drawGem } from './gem'
import { stillMotion } from './motion'

const LIQUID = 1.1 // seconds as a drop of water
const CUTTING = 3 // seconds until every face has set

// Hero: a drop of water hardens into the logo once, then the shape turns slowly. Drag to turn it.
export function LiveGem({ label }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const still = stillMotion()
    const angle = [0.35, 0.5, 0]
    let frame = 0
    let visible = true
    let drag = null
    let last = null
    let time = 0

    const paint = (now) => {
      // Time only passes while the shape is on screen, so nobody misses the opening.
      const step = last === null ? 0 : Math.min(0.05, Math.max(0, (now - last) / 1000))
      last = now
      time += step
      if (!still && !drag) angle[1] += step * 0.16
      drawGem(canvas, { hard: still ? 1 : Math.min(1, Math.max(0, (time - LIQUID) / CUTTING)), angle, time })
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
    const sized = new ResizeObserver(restart)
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

  return <canvas ref={ref} className="gem-live" role="img" aria-label={label} />
}
