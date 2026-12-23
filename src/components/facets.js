// Background: large, faint facets like the faces of the logo. The light on them shifts slowly.
// Each tone is [darkest, lightest], both close to the section's own colour so text stays readable.
export const TONES = {
  sun: ['#f4d338', '#fdea80'],
  paper: ['#eef6f5', '#ffffff'],
  mist: ['#d6eae7', '#f0f8f7'],
  aqua: ['#58bcb6', '#7ed3cd'],
  ink: ['#0b2e36', '#18505a'],
}

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))

// The same pseudo-random number for the same grid point, so the pattern never jumps.
const noise = (x, y, k) => {
  const n = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453
  return n - Math.floor(n)
}

export function drawFacets(canvas, tone, seconds) {
  const w = canvas.clientWidth
  const h = canvas.clientHeight
  if (!w || !h) return
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w
    canvas.height = h
  }
  const ctx = canvas.getContext('2d')
  const [dark, light] = TONES[tone].map(rgb)
  const cell = w < 700 ? 190 : 300
  const cols = Math.ceil(w / cell) + 2
  const rows = Math.ceil(h / cell) + 2
  const point = (i, j) => {
    const sway = seconds * 0.16
    return [
      (i - 1 + 0.15 + noise(i, j, 1) * 0.7 + 0.07 * Math.sin(sway + noise(i, j, 2) * 6.3)) * cell,
      (j - 1 + 0.15 + noise(i, j, 3) * 0.7 + 0.07 * Math.cos(sway + noise(i, j, 4) * 6.3)) * cell,
      Math.sin(seconds * 0.22 + noise(i, j, 5) * 6.3) * cell * 0.3,
    ]
  }
  const grid = []
  for (let j = 0; j <= rows; j++) {
    grid.push([])
    for (let i = 0; i <= cols; i++) grid[j].push(point(i, j))
  }
  const face = (a, b, c) => {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]
    const v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
    const lit = 0.5 + ((n[0] * 0.6 + n[1] * 0.8) / Math.hypot(...n)) * 0.75
    const k = Math.min(1, Math.max(0, lit))
    ctx.fillStyle = `rgb(${dark.map((d, i) => Math.round(d + (light[i] - d) * k)).join()})`
    ctx.strokeStyle = ctx.fillStyle
    ctx.beginPath()
    ctx.moveTo(a[0], a[1])
    ctx.lineTo(b[0], b[1])
    ctx.lineTo(c[0], c[1])
    ctx.closePath()
    ctx.fill()
    ctx.stroke()
  }
  ctx.lineWidth = 1
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const [a, b, c, d] = [grid[j][i], grid[j][i + 1], grid[j + 1][i + 1], grid[j + 1][i]]
      if (noise(i, j, 6) > 0.5) { face(a, b, c); face(a, c, d) } else { face(a, b, d); face(b, c, d) }
    }
  }
}
