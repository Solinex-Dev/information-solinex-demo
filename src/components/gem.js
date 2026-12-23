// The Solinex logo as a real icosahedron: 20 triangles in the logo's own colours.
// `hard` goes from 0 (a round drop of water) to 1 (the cut shape). It is one solid all the way through.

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

const GRAINS = [0, 2, 2, 0, 1, 1, 0, 1, 1, 1, 1, 0, 2, 0, 2, 2, 1, 2, 2, 2]
const faces = (() => {
  const used = []
  return FACES.map((corners, i) => {
    const taken = used.filter((_, j) => shares(FACES[j], corners))
    let c = (i * 3) % COLOURS.length
    while (taken.includes(COLOURS[c])) c = (c + 1) % COLOURS.length
    used.push(COLOURS[c])
    const normal = normalize([0, 1, 2].map((k) => corners.reduce((sum, v) => sum + VERTICES[v][k], 0)))
    return { corners, normal, colour: COLOURS[c], grain: GRAINS[i] }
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

const DISTANCE = 4.2
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const smooth = (from, to, x) => {
  const t = Math.min(1, Math.max(0, (x - from) / (to - from)))
  return t * t * (3 - 2 * t)
}
const INSIDE = dot(VERTICES[0], faces[0].normal) // from the centre to the middle of a flat face
const LIGHT = normalize([-0.55, 0.7, 0.5])
const SWEEP = 1.1

// How hard the surface is in one direction. It sets from the lit side and spreads around.
const hardness = (dir, hard) => {
  const k = hard * (1 + SWEEP) - (SWEEP * (1 - dot(dir, LIGHT))) / 2
  return smooth(0, 1, k)
}

// The liquid surface: a ball that wobbles slowly.
const ripple = ([x, y, z], time) => 1
  + 0.03 * Math.sin(time * 3.4 + 0.6) * (1.5 * y * y - 0.5)
  + 0.024 * Math.sin(time * 2.6 + 2) * (x * x - z * z)
  + 0.045 * Math.sin(time * 4.1) * x * y

const RIM = 144
const LIMB = Array.from({ length: 13 }, (_, i) => -0.36 + i * 0.08)
const EDGE = 10

function mix(a, b, t) {
  const [p, q] = [a, b].map((hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)))
  return `rgb(${p.map((n, i) => Math.round(n + (q[i] - n) * t)).join()})`
}

function trace(ctx, points) {
  ctx.beginPath()
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
  ctx.closePath()
}

// Water: light comes in at the top left, so the far side glows and the edge nearest the light is deep.
function paintWater(ctx, cx, cy, r, shine, time) {
  const glow = (x, y, from, to, stops) => {
    const g = ctx.createRadialGradient(cx + x * r, cy + y * r, from * r, cx + x * r, cy + y * r, to * r)
    stops.forEach(([at, colour]) => g.addColorStop(at, colour))
    ctx.fillStyle = g
    ctx.fillRect(cx - r * 1.3, cy - r * 1.3, r * 2.6, r * 2.6)
  }
  glow(0.34, 0.42, 0, 1.55, [[0, '#d3f5e6'], [0.26, '#93dfd3'], [0.58, '#4fbabb'], [1, '#22737f']])
  glow(-0.13, -0.16, 0.86, 1.22, [[0, 'rgba(240,255,246,0)'], [0.55, 'rgba(240,255,246,.5)'], [1, 'rgba(214,247,236,.55)']])
  glow(0.1, 0.12, 0.84, 1.2, [[0, 'rgba(16,80,94,0)'], [1, 'rgba(16,80,94,.42)']])
  if (shine <= 0) return
  ctx.save()
  ctx.globalAlpha = shine
  ctx.translate(cx - (0.42 + 0.012 * Math.sin(time * 3.4)) * r, cy - (0.5 + 0.012 * Math.sin(time * 2.6)) * r)
  ctx.rotate(-0.7)
  ctx.scale(1, 0.52)
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 0.27)
  g.addColorStop(0, 'rgba(255,255,255,.98)')
  g.addColorStop(0.62, 'rgba(255,255,255,.9)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(-r * 0.3, -r * 0.3, r * 0.6, r * 0.6)
  ctx.restore()
}

export function drawGem(canvas, { hard = 1, angle = [0.35, 0.5, 0], scale = 0.36, time = 0 }) {
  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  const w = canvas.clientWidth
  const h = canvas.clientHeight
  if (!w || !h) return
  if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
    canvas.width = Math.round(w * ratio)
    canvas.height = Math.round(h * ratio)
  }
  grains() // made while the shape is still liquid, so the cutting never stutters
  const ctx = canvas.getContext('2d')
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  const radius = Math.min(w, h) * scale * ratio
  const cx = (w / 2) * ratio
  const cy = (h / 2) * ratio
  const project = ([x, y, z]) => {
    const k = (DISTANCE / (DISTANCE - z)) * radius
    return [cx + x * k, cy - y * k]
  }

  const corners = VERTICES.map((v) => rotate(v, angle))
  const turned = faces
    .map((face) => ({ ...face, normal: rotate(face.normal, angle), points: face.corners.map((v) => corners[v]) }))
    .sort((a, b) => a.normal[2] - b.normal[2])

  if (hard >= 1) {
    for (const face of turned) paintPiece(ctx, face.points.map(project), face.colour, face.grain, ratio * 0.8)
    return
  }

  // The surface in one direction: liquid where it is still soft, a flat face where it has set.
  const reach = (dir) => {
    const k = hardness(dir, hard)
    let facing = 0
    for (const face of turned) facing = Math.max(facing, dot(face.normal, dir))
    return ripple(dir, time) * (1 - k) + (INSIDE / facing) * k
  }

  // Outline of the solid as seen from the front.
  const rim = Array.from({ length: RIM }, (_, i) => {
    const a = (i / RIM) * Math.PI * 2
    let far = 0
    for (const tilt of LIMB) {
      const dir = [Math.cos(a) * Math.cos(tilt), Math.sin(a) * Math.cos(tilt), Math.sin(tilt)]
      const r = reach(dir)
      far = Math.max(far, (r * Math.cos(tilt) * DISTANCE) / (DISTANCE - r * Math.sin(tilt)))
    }
    return far
  })
  const rimAt = (x, y) => {
    const at = ((Math.atan2(y, x) / (Math.PI * 2) + 1) % 1) * RIM
    const i = Math.floor(at)
    return rim[i % RIM] + (rim[(i + 1) % RIM] - rim[i % RIM]) * (at - i)
  }
  trace(ctx, rim.map((r, i) => {
    const a = (i / RIM) * Math.PI * 2
    return [cx + Math.cos(a) * r * radius, cy - Math.sin(a) * r * radius]
  }))
  ctx.fillStyle = '#4fbabb'
  ctx.fill()
  ctx.save()
  ctx.clip()
  paintWater(ctx, cx, cy, radius, 1 - smooth(0.3, 0.75, hard), time)
  ctx.restore()

  for (const face of turned) {
    const outline = []
    let set = 0
    let seen = false
    for (let e = 0; e < 3; e++) {
      const [a, b] = [face.points[e], face.points[(e + 1) % 3]]
      for (let n = 0; n < EDGE; n++) {
        const dir = normalize(a.map((v, i) => v + ((b[i] - v) * n) / EDGE))
        const k = hardness(dir, hard)
        const p = dir.map((v) => v * reach(dir))
        const flat = project(p)
        set += k / (3 * EDGE)
        // On the round part of the solid, whatever lies past the horizon is drawn on the horizon.
        const hidden = smooth(0.26, 0.2, p[2]) * (1 - smooth(0.7, 1, k))
        if (p[2] > 0.2) seen = true
        if (hidden > 0) {
          const r = rimAt(p[0], p[1]) * radius
          const l = Math.hypot(p[0], p[1]) || 1
          flat[0] += (cx + (p[0] / l) * r - flat[0]) * hidden
          flat[1] += (cy - (p[1] / l) * r - flat[1]) * hidden
        }
        outline.push(flat)
      }
    }
    if (!seen && face.normal[2] < 0) continue
    const tint = smooth(0.08, 0.7, set)
    if (tint <= 0) continue
    if (set > 0.999) {
      paintPiece(ctx, face.points.map(project), face.colour, face.grain, ratio * 0.8)
      continue
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    trace(ctx, outline)
    ctx.globalAlpha = tint
    ctx.fillStyle = mix('#8fdcd0', face.colour, smooth(0.2, 0.85, set))
    ctx.fill()
    // The new edge catches the light for a moment as it is cut.
    ctx.globalAlpha = 0.75 * smooth(0.12, 0.45, set) * (1 - smooth(0.6, 1, set))
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = ratio * 1.4
    ctx.lineJoin = 'round'
    ctx.stroke()
    const spray = smooth(0.5, 1, set)
    if (spray > 0) {
      const texture = grains()
      const s = texture.size
      const [a, b, c] = [outline[0], outline[EDGE], outline[EDGE * 2]]
      ctx.save()
      ctx.globalAlpha = spray
      ctx.setTransform((b[0] - a[0]) / s, (b[1] - a[1]) / s, (c[0] - a[0]) / s, (c[1] - a[1]) / s, a[0], a[1])
      ctx.drawImage(texture[face.grain], 0, 0)
      ctx.restore()
    }
    ctx.globalAlpha = 1
  }
}
