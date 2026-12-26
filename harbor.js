function mast(t) {
  return { x: 215 + t * 151, y: 488 + 4 * Math.sin(4 * t), a: 0.035 * Math.sin(t * 3) }
}
function harbor(t, night = 0, c = ctx) {
  c.save()
  c.beginPath()
  c.rect(0, 0, 1440, 600)
  c.clip()
  Frames.cover(c, 'port', +night, 1440, 600, 1, 0.5, 0.52)
  if (night) {
    const y = 135 + 185 * Math.sin(t * 1.45)
    const beam = c.createLinearGradient(1205, 116, 178, y)
    beam.addColorStop(0, '#ffe9a999')
    beam.addColorStop(1, '#ffe9a900')
    c.fillStyle = beam
    c.beginPath()
    c.moveTo(1204, 104)
    c.lineTo(65, y - 98)
    c.lineTo(65, y + 96)
    c.lineTo(1204, 120)
    c.fill()
    glowAt(c, 1204, 114, 66, '#ffaf4e')
  } else gulls(c, t, 780 - t * 84, 148 + 9 * t, 4, 0.8)
  for (let i = 0; i < 140; i++) {
    const y = 390 + ((i * 53) % 205)
    c.fillStyle = 'rgba(255,241,204,' + (0.21 + 0.2 * Math.sin(i * 7 + t * 4)) + ')'
    c.fillRect((night ? 1192 : 258) + Math.sin(i * 8) * (y - 278), y, 14 + 10 * Math.sin(t + i), 1.8)
  }
  const { x, y, a } = mast(t)
  c.translate(x, y)
  c.rotate(a)
  Frames.shadow(c, 0, 1, 110, 9)
  for (let i = 0; i < 20; i++) {
    c.fillStyle = '#fff9e3a0'
    c.fillRect(-78 - ((t * 83 + i * 23) % 120), (i % 4) * 3 - 1, 16 + (i % 5), 1.2)
  }
  if (night) c.filter = 'brightness(0.75) saturate(.7)'
  Frames.sprite(c, 'objects', 4, 0, 0, 196, 0.52)
  c.fillStyle = '#ffcb46'
  c.beginPath()
  c.moveTo(0, -194)
  c.lineTo(-28, -189)
  c.lineTo(0, -184)
  c.fill()
  c.restore()
}
