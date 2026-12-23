// The Solinex logo as a real icosahedron: 20 triangles in the logo's own colours.
// `assembled` goes from 0 (loose pieces) to 1 (whole shape). `spread` is how far loose pieces drift.
// `box` places the shape inside a larger canvas; without it the shape fills the canvas. Pieces never cross box.minX or box.minY.

const PHI = (1 + Math.sqrt(5)) / 2
const VERTICES = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
].map(normalize)

const FACES = [
  [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
  [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
  [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
  [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
]

export const COLOURS = ['#60C5BF', '#3BADCD', '#4BAE99', '#307A76', '#266491', '#5BBC91', '#368E91', '#2F9EC9', '#FFF3B0', '#347076']

function normalize([x, y, z]) {
  const l = Math.hypot(x, y, z)
  return [x / l, y / l, z / l]
}

// Small deterministic random, so every visit draws the same pieces.
function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}

const shares = (a, b) => a.filter((v) => b.includes(v)).length === 2

const pieces = (() => {
  const random = seeded(20)
  const used = []
  return FACES.map((face, i) => {
    const taken = used.filter((_, j) => shares(FACES[j], face))
    let c = (i * 3) % COLOURS.length
    while (taken.includes(COLOURS[c])) c = (c + 1) % COLOURS.length
    used.push(COLOURS[c])
    const corners = face.map((v) => VERTICES[v])
    const centre = [0, 1, 2].map((k) => (corners[0][k] + corners[1][k] + corners[2][k]) / 3)
    const normal = normalize(centre)
    return {
      colour: COLOURS[c],
      grain: Math.floor(random() * 3),
      local: corners.map((p) => p.map((n, k) => n - centre[k])),
      centre,
      drift: [
        normal[0] * (0.7 + random() * 0.7) + (random() - 0.5) * 0.7,
        normal[1] * (0.5 + random() * 0.5) + (random() - 0.5) * 0.6,
        normal[2] * 0.6,
      ],
      spin: [(random() - 0.5) * 3.4, (random() - 0.5) * 3.4, (random() - 0.5) * 2.4],
      delay: random() * 0.45,
    }
  })
})()

// Sprayed grain: a triangle of dots, dense at one corner and thinning out.
let grainCache = null
function grains() {
  if (grainCache) return grainCache
  const size = 420
  grainCache = [0, 1, 2].map((variant) => {
    const random = seeded(101 + variant * 37)
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = size
    const ctx = canvas.getContext('2d')
    for (let n = 0; n < 15000; n++) {
      let u = random()
      let v = random()
      if (u + v > 1) { u = 1 - u; v = 1 - v }
      const depth = 1 - u - v
      const dark = random() < Math.pow(depth, 1.5)
      const light = !dark && random() < Math.pow(variant === 1 ? u : v, 3) * 0.8
      if (!dark && !light) continue
      ctx.fillStyle = dark ? 'rgba(10,45,54,.5)' : 'rgba(255,255,255,.55)'
      const r = 0.7 + random() * 1.1
      ctx.fillRect(u * size, v * size, r, r)
    }
    return canvas
  })
  grainCache.size = size
  return grainCache
}

function rotate([x, y, z], [ax, ay, az]) {
  let c = Math.cos(ax), s = Math.sin(ax)
  ;[y, z] = [y * c - z * s, y * s + z * c]
  c = Math.cos(ay); s = Math.sin(ay)
  ;[x, z] = [x * c + z * s, -x * s + z * c]
  c = Math.cos(az); s = Math.sin(az)
  ;[x, y] = [x * c - y * s, x * s + y * c]
  return [x, y, z]
}

export const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

// One flat piece: colour first, then the grain stretched over it.
export function paintPiece(ctx, [a, b, c], colour, grain, line = 1) {
  const texture = grains()
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.beginPath()
  ctx.moveTo(a[0], a[1])
  ctx.lineTo(b[0], b[1])
  ctx.lineTo(c[0], c[1])
  ctx.closePath()
  ctx.fillStyle = colour
  ctx.strokeStyle = colour
  ctx.lineWidth = line
  ctx.lineJoin = 'round'
  ctx.fill()
  ctx.stroke()
  const s = texture.size
  ctx.setTransform((b[0] - a[0]) / s, (b[1] - a[1]) / s, (c[0] - a[0]) / s, (c[1] - a[1]) / s, a[0], a[1])
  ctx.drawImage(texture[grain], 0, 0)
}

export function drawGem(canvas, { assembled = 1, angle = [0.35, 0.5, 0], scale = 0.36, spread = 1, time = 0, box = null }) {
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
  const area = box || { x: w / 2, y: h / 2, size: Math.min(w, h) }
  const radius = area.size * scale * ratio
  const cx = area.x * ratio
  const cy = area.y * ratio

  const drawn = pieces.map((piece, i) => {
    const t = ease(Math.min(1, Math.max(0, (assembled * 1.45 - piece.delay) / 1)))
    const loose = 1 - t
    const float = loose * 0.05 * Math.sin(time * 0.8 + i)
    const points = piece.local.map((p) => {
      const turned = rotate(p, piece.spin.map((a) => a * loose))
      return rotate(turned.map((n, k) => n + piece.centre[k] + piece.drift[k] * spread * loose + (k === 1 ? float : 0)), angle)
    })
    const depth = (points[0][2] + points[1][2] + points[2][2]) / 3
    const flat = points.map(([x, y, z]) => {
      const k = 4.2 / (4.2 - z)
      return [cx + x * radius * k, cy - y * radius * k]
    })
    if (box) {
      const dx = Math.max(0, box.minX * ratio - Math.min(...flat.map((p) => p[0])))
      const dy = Math.max(0, box.minY * ratio - Math.min(...flat.map((p) => p[1])))
      for (const p of flat) { p[0] += dx; p[1] += dy }
    }
    return { piece, depth, flat }
  })

  drawn.sort((a, b) => a.depth - b.depth)
  for (const { piece, flat } of drawn) paintPiece(ctx, flat, piece.colour, piece.grain, ratio * 0.8)
}
