import React, { useEffect, useRef } from 'react'
import { arrange, between, paint, scattered } from './pieces'
import { stillMotion } from './motion'

const LENGTH = 1300

// Shows one arrangement of the pieces and moves them when `show` changes.
export default function Pieces({ show, className }) {
  const ref = useRef(null)
  const stage = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const size = () => [canvas.clientWidth, canvas.clientHeight]
    let name = show
    let from = scattered(name, ...size())
    let to = from
    let current = from
    let start = 0
    let frame = 0
    let visible = false

    const step = (now) => {
      if (start === null) start = now
      const t = Math.min(1, Math.max(0, (now - start) / LENGTH))
      current = t < 1 ? between(from, to, t) : to
      paint(canvas, current, now / 1000)
      frame = visible && (t < 1 || to.float) ? requestAnimationFrame(step) : 0
    }
    const wake = () => { if (!frame) frame = requestAnimationFrame(step) }
    const go = (next) => {
      name = next
      from = current
      to = arrange(next, ...size())
      start = null
      if (stillMotion()) { current = { ...to, float: 0 }; to = current; paint(canvas, current, 0) } else if (visible) wake()
    }
    stage.current = go

    const seen = new IntersectionObserver(([entry]) => {
      const first = !visible && current === from
      visible = entry.isIntersecting
      if (visible && first) go(name)
      else if (visible) wake()
    }, { threshold: 0.35 })
    seen.observe(canvas)
    const sized = new ResizeObserver(() => {
      if (current === from && to === from) from = to = current = scattered(name, ...size())
      else { to = arrange(name, ...size()); from = current = to; start = -LENGTH }
      paint(canvas, current, 0)
    })
    sized.observe(canvas)
    return () => {
      cancelAnimationFrame(frame)
      seen.disconnect()
      sized.disconnect()
      stage.current = null
    }
  }, [])

  const shown = useRef(show)
  useEffect(() => {
    if (shown.current === show) return
    shown.current = show
    stage.current?.(show)
  }, [show])

  return <canvas ref={ref} className={className} aria-hidden="true" />
}
