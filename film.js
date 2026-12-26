const canvas = document.querySelector('#source')
const ctx = canvas.getContext('2d')
const overlay = canvas.cloneNode().getContext('2d')
const clamp01 = (n) => Math.min(1, Math.max(0, n))
const ease01 = (n) => (1 - Math.cos(Math.PI * clamp01(n))) / 2
function glowAt(c, x, y, r, color) {
  c.save()
  const g = c.createRadialGradient(x, y, 0, x, y, r)
  g.addColorStop(0, color)
  g.addColorStop(1, 'transparent')
  c.globalCompositeOperation = 'screen'
  c.fillStyle = g
  c.fillRect(x - r, y - r, r * 2, r * 2)
  c.restore()
}
function dust(c, t, w = 1440, h = 600) {
  c.save()
  for (let i = 0; i < 48; i++) {
    c.fillStyle = 'rgba(255,244,198,' + (0.22 + 0.19 * Math.sin(i + t * 2)) + ')'
    c.beginPath()
    c.arc(
      (i * 397 + Math.sin(t + i) * 9) % w,
      (i * 173 + h - t * (7 + (i % 6))) % h,
      1 + (i % 4) * 0.57,
      0,
      Math.PI * 2,
    )
    c.fill()
  }
  c.restore()
}
function gulls(c, t, x, y, n = 5, scale = 1) {
  c.save()
  c.strokeStyle = '#223745'
  c.lineCap = 'round'
  c.lineWidth = 2.3
  c.translate(x, y)
  c.scale(scale, scale)
  for (let i = 0; i < n; i++) {
    const a = -i * 94,
      b = Math.sin(i * 10) * 45 - i * 11,
      wing = 10 * Math.sin(5 * t + 2 * i)
    c.beginPath()
    c.moveTo(a - 20, b - wing)
    c.quadraticCurveTo(a - 9, b - 6, a, b + 3)
    c.quadraticCurveTo(a + 9, b - 6, a + 20, b - wing)
    c.stroke()
  }
  c.restore()
}
// Both discs share a precise match point.
function shot(t, night = 0, c = ctx) {
  c.save()
  c.beginPath()
  c.rect(0, 0, 1440, 600)
  c.clip()
  Frames.cover(c, 'vista', night ? 2 : 1, 1440, 600, 1, 0.5, 0.68)
  glowAt(c, 925, 165, 224, night ? '#83cfff80' : '#ff9d49dc')
  c.fillStyle = night ? '#e4faff' : '#fff6bf'
  c.beginPath()
  c.arc(925, 165, 63, 0, Math.PI * 2)
  c.fill()
  if (!night) gulls(c, t, 490 + 70 * t, 215, 4, 0.68)
  for (let i = 0; i < 2; i++) Frames.sprite(c, 'station', 3, i * 832 - 98, 484, 209, 0, 0, 836)
  for (let i = 0; i < 8; i++) {
    const x = 455 + t * 251 - 246 * i
    Frames.sprite(c, 'station', 0, x, 488, 84, 1, 1, 248)
    if (!i) glowAt(c, x - 8, 454, 29, '#fff2aca0')
  }
  for (let i = 0; i < 8; i++) {
    const x = i * 220 - 36
    c.fillStyle = night ? '#111928' : '#493538'
    c.fillRect(x, 360, 4, 130)
    c.fillRect(x - 5, 364, 27, 4)
    c.beginPath()
    c.moveTo(x, 366)
    c.quadraticCurveTo(x + 110, 383, x + 220, 366)
    c.strokeStyle = c.fillStyle
    c.lineWidth = 1.4
    c.stroke()
  }
  c.restore()
}
