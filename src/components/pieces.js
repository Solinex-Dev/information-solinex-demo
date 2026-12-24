import { COLOURS, ease, paintPiece } from './gem'

// Twenty flat pieces in the logo's colours that rearrange into simple pictures.
// Every picture is drawn on a 100 x 100 sheet and lists exactly 20 triangles, back to front.

const [AQUA, SKY, GREEN, TEAL, NAVY, LEAF, SEA, , CREAM, DEEP] = COLOURS
const SUN = '#F2CB2E'

const tri = (a, b, c, colour) => ({ p: [a, b, c], colour })
const quad = (a, b, c, d, one, two = one) => [tri(a, b, c, one), tri(a, c, d, two)]
const box = (x1, y1, x2, y2, one, two) => quad([x1, y1], [x2, y1], [x2, y2], [x1, y2], one, two)
const turn = (list, degrees) => {
  const r = (degrees * Math.PI) / 180
  const spin = ([x, y]) => [50 + (x - 50) * Math.cos(r) - (y - 50) * Math.sin(r), 50 + (x - 50) * Math.sin(r) + (y - 50) * Math.cos(r)]
  return list.map((t) => ({ ...t, p: t.p.map(spin) }))
}

// A shop front
const STRIPES = [AQUA, CREAM, AQUA, CREAM]
const shop = [
  ...box(6, 88, 94, 93, DEEP),
  ...box(15, 38, 85, 88, TEAL, SEA),
  ...box(23, 54, 50, 75, CREAM, '#D9F0EC'),
  ...box(59, 54, 77, 88, SUN, '#F9DF4B'),
  ...STRIPES.flatMap((colour, i) => quad([18 + i * 16, 14], [34 + i * 16, 14], [30 + i * 20, 38], [10 + i * 20, 38], colour)),
  ...STRIPES.map((colour, i) => tri([10 + i * 20, 38], [30 + i * 20, 38], [20 + i * 20, 48], i % 2 ? '#F3E08A' : GREEN)),
]
const SHOP_LINES = [
  [[18, 14], [82, 14], [90, 38], [85, 38], [85, 88], [15, 88], [15, 38], [10, 38]],
  [[23, 54], [50, 54], [50, 75], [23, 75]],
  [[59, 88], [59, 54], [77, 54], [77, 88]],
]

// A spanner and a nut
const spanner = [
  ...turn([
    ...box(43, 40, 57, 58, SEA, TEAL),
    ...box(43, 58, 57, 76, TEAL, SEA),
    ...quad([43, 76], [57, 76], [57, 92], [43, 92], SEA, DEEP),
    tri([43, 92], [57, 92], [50, 99], DEEP),
    ...quad([26, 6], [38, 1], [40, 20], [26, 28], AQUA, GREEN),
    ...quad([62, 1], [74, 6], [74, 28], [60, 20], GREEN, AQUA),
    ...quad([26, 28], [40, 20], [50, 24], [40, 43], SKY, AQUA),
    ...quad([60, 20], [74, 28], [60, 43], [50, 24], AQUA, SKY),
    tri([40, 43], [50, 24], [60, 43], GREEN),
  ], 38),
  ...[0, 1, 2, 3].map((i) => {
    const at = (k) => [24 + 13 * Math.cos((k * Math.PI) / 2), 25 + 13 * Math.sin((k * Math.PI) / 2)]
    return tri([24, 25], at(i), at(i + 1), [SUN, '#F9DF4B', '#F3E08A', SUN][i])
  }),
]

// Two arrows that go round
const at = (degrees, radius) => [50 + radius * Math.cos((degrees * Math.PI) / 180), 50 + radius * Math.sin((degrees * Math.PI) / 180)]
const arrow = (from, colours) => [
  ...[0, 1, 2, 3].flatMap((i) => quad(at(from + i * 32, 43), at(from + (i + 1) * 32, 43), at(from + (i + 1) * 32, 27), at(from + i * 32, 27), colours[i % 2], colours[(i + 1) % 2])),
  tri(at(from + 126, 51), at(from + 160, 35), at(from + 126, 18), colours[2]),
]
const loop = [
  ...arrow(-78, [AQUA, GREEN, TEAL]),
  ...arrow(102, [SKY, SEA, NAVY]),
  ...quad([50, 40], [60, 50], [50, 60], [40, 50], SUN, '#F9DF4B'),
]

// Two people talking
const RIM = [[24, 6], [80, 6], [95, 18], [95, 48], [82, 60], [20, 60], [5, 48], [5, 20]]
const RIM_COLOURS = [AQUA, GREEN, SEA, TEAL, SEA, TEAL, GREEN, LEAF]
const talk = [
  ...RIM.map((p, i) => tri([50, 33], p, RIM[(i + 1) % 8], RIM_COLOURS[i])),
  tri([22, 60], [33, 60], [20, 82], TEAL),
  tri([33, 60], [46, 60], [20, 82], DEEP),
  ...box(56, 68, 92, 88, SUN, '#F9DF4B'),
  tri([76, 88], [88, 88], [90, 98], SUN),
  tri([56, 68], [56, 88], [50, 78], '#F9DF4B'),
  ...[30, 50, 70].flatMap((x) => quad([x, 27], [x + 6, 33], [x, 39], [x - 6, 33], CREAM)),
]

// Rising bars under a trend line, stretched to fill the whole canvas
const TOPS = [90, 84, 86, 74, 66, 58, 44, 28]
const BAR_COLOURS = [[SEA, TEAL], [TEAL, SEA], [GREEN, SEA], [SEA, TEAL], [TEAL, DEEP], [SKY, NAVY], [NAVY, SKY], [SUN, '#F9DF4B']]
const growth = [
  ...TOPS.flatMap((top, i) => box(i * 12.5, top, (i + 1) * 12.5, 100, ...BAR_COLOURS[i])),
  ...quad([0, 80], [50, 58], [50, 59.6], [0, 81.6], CREAM),
  ...quad([50, 58], [100, 12], [100, 13.6], [50, 59.6], CREAM),
]

const PICTURES = { new: shop, continue: spanner, automate: loop, advice: talk }

const random = (n) => {
  const s = Math.sin(n * 91.7 + 13.3) * 43758.5453
  return s - Math.floor(s)
}
const middle = (p) => [0, 1].map((k) => (p[0][k] + p[1][k] + p[2][k]) / 3)
const place = (piece, x, y, scale, angle = 0) => {
  const [cx, cy] = middle(piece.p)
  const [c, s] = [Math.cos(angle) * scale, Math.sin(angle) * scale]
  return { ...piece, p: piece.p.map(([px, py]) => [x + (px - cx) * c - (py - cy) * s, y + (px - cx) * s + (py - cy) * c]) }
}
const fit = (w, h, size) => ([x, y]) => [w / 2 + ((x - 50) * size) / 100, h / 2 + ((y - 50) * size) / 100]
const settle = (list, w, h, size) => list.map((piece) => ({ ...piece, p: piece.p.map(fit(w, h, size)) }))

// Nudges a piece back in when a corner would be cut off by the edge of the canvas.
const inside = (piece, w, h, edge = 8) => {
  const nudge = [w, h].map((limit, axis) => {
    const at = piece.p.map((q) => q[axis])
    return Math.max(0, edge - Math.min(...at)) - Math.max(0, Math.max(...at) - (limit - edge))
  })
  return { ...piece, p: piece.p.map((q) => q.map((v, axis) => v + nudge[axis])) }
}
const scatter = (list, w, h, size) => list.map((piece, i) => {
  const across = (((i * 7) % 20) + 0.5) / 20
  return inside(place(piece, w * (0.04 + across * 0.92), h * (0.16 + random(i) * 0.68), (size / 100) * (0.62 + random(i + 40) * 0.2), (random(i + 80) - 0.5) * 4), w, h)
})

// Pieces sorted into tidy rows on both sides of the plan
const sorted = (piece, i, w, h, size) => {
  const side = (w - size) / 2
  const cols = side > h * 0.8 ? 5 : 2
  const rows = 10 / cols
  const n = i % 10
  const cell = Math.min(side / cols, h / rows, 92)
  const left = i < 10 ? side / 2 : w - side / 2
  const x = left + ((n % cols) - (cols - 1) / 2) * cell
  const y = h / 2 + (Math.floor(n / cols) - (rows - 1) / 2) * cell
  const xs = piece.p.map((q) => q[0])
  const ys = piece.p.map((q) => q[1])
  const span = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys))
  return place(piece, x, y, (cell * 0.62) / span)
}
const FIRST_IN = [0, 1, 2, 3, 4, 5, 8, 9, 10, 11]

// What to show, in canvas pixels.
export function arrange(name, w, h) {
  const size = Math.min(w, h) * 0.94
  if (PICTURES[name]) return { pieces: settle(PICTURES[name], w, h, size), lines: 0, float: 0 }
  if (name === 'growth') return { pieces: growth.map((piece) => ({ ...piece, p: piece.p.map(([x, y]) => [(x * w) / 100, (y * h) / 100]) })), lines: 0, float: 0, pairs: true }
  const whole = settle(shop, w, h, size)
  if (name === 'plan') return { pieces: shop.map((p, i) => sorted(p, i, w, h, size)), lines: 1, float: 0 }
  if (name === 'build') return { pieces: shop.map((p, i) => (FIRST_IN.includes(i) ? whole[i] : sorted(p, i, w, h, size))), lines: 1, float: 0 }
  if (name === 'done') return { pieces: whole, lines: 0, float: 0 }
  return { pieces: scatter(shop, w, h, size), lines: 0, float: 5 }
}
const flat = (w, h) => growth.map((piece) => ({ ...piece, p: piece.p.map(([x]) => [(x * w) / 100, h * 1.02]) }))
export const scattered = (name, w, h) => ({ pieces: name === 'growth' ? flat(w, h) : scatter(PICTURES[name] || shop, w, h, Math.min(w, h) * 0.94), lines: 0, float: 0 })

const mixColour = (a, b, t) => {
  const [p, q] = [a, b].map((hex) => (Array.isArray(hex) ? hex : [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))))
  return p.map((n, i) => n + (q[i] - n) * t)
}

// Somewhere between two arrangements. `t` runs from 0 to 1; pieces set off one after another.
export function between(from, to, t) {
  return {
    float: from.float + (to.float - from.float) * t,
    lines: from.lines + (to.lines - from.lines) * t,
    pieces: to.pieces.map((piece, i) => {
      const turnToGo = to.pairs ? i - (i % 2) : i
      const k = ease(Math.min(1, Math.max(0, t * 1.5 - (turnToGo / 20) * 0.5)))
      return {
        colour: mixColour(from.pieces[i].colour, piece.colour, k),
        p: piece.p.map((q, n) => q.map((v, axis) => from.pieces[i].p[n][axis] + (v - from.pieces[i].p[n][axis]) * k)),
      }
    }),
  }
}

export function paint(canvas, state, seconds) {
  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  const w = canvas.clientWidth
  const h = canvas.clientHeight
  if (!w || !h) return
  if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
    canvas.width = Math.round(w * ratio)
    canvas.height = Math.round(h * ratio)
  }
  const ctx = canvas.getContext('2d')
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  if (state.lines > 0.01) {
    const to = fit(w, h, Math.min(w, h) * 0.94)
    ctx.globalAlpha = state.lines
    ctx.strokeStyle = '#307A76'
    ctx.lineWidth = 2 * ratio
    ctx.setLineDash([7 * ratio, 6 * ratio])
    for (const line of SHOP_LINES) {
      ctx.beginPath()
      line.map(to).forEach(([x, y], i) => (i ? ctx.lineTo(x * ratio, y * ratio) : ctx.moveTo(x * ratio, y * ratio)))
      ctx.closePath()
      ctx.stroke()
    }
    ctx.setLineDash([])
    ctx.globalAlpha = 1
  }
  state.pieces.forEach((piece, i) => {
    const lift = state.float * Math.sin(seconds * 0.9 + i * 1.7)
    const colour = Array.isArray(piece.colour) ? `rgb(${piece.colour.map(Math.round).join()})` : piece.colour
    paintPiece(ctx, piece.p.map(([x, y]) => [x * ratio, (y + lift) * ratio]), colour, i % 3, ratio * 0.8)
  })
}
