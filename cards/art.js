// The cards. Each one is drawn on a 1080 x 1350 canvas, so the preview and the saved picture are the same.
const INK = '#1a1423'
const W = 1080
const H = 1350

function shape(c, fill, path, stroke, width) {
  const p = new Path2D(path)
  if (fill) { c.fillStyle = fill; c.fill(p) }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = width || 8; c.stroke(p) }
}
function disc(c, x, y, r, fill, stroke, width) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2)
  if (fill) { c.fillStyle = fill; c.fill() }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = width || 8; c.stroke() }
}
function box(c, x, y, w, h, r, fill, stroke, width) {
  c.beginPath(); c.roundRect(x, y, w, h, r)
  if (fill) { c.fillStyle = fill; c.fill() }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = width || 8; c.stroke() }
}
function star(c, x, y, r, points, inner, fill, turn) {
  c.beginPath()
  for (let i = 0; i < points * 2; i++) {
    const a = (Math.PI * i) / points - Math.PI / 2 + (turn || 0)
    const d = i % 2 ? r * inner : r
    c.lineTo(x + d * Math.cos(a), y + d * Math.sin(a))
  }
  c.closePath(); c.fillStyle = fill; c.fill()
}
// Fills a path with the visitor's photo, cropped to the middle.
function photoIn(c, path, photo, x, y, w, h) {
  c.save(); c.clip(path)
  const s = Math.max(w / photo.width, h / photo.height)
  c.drawImage(photo, x + (w - photo.width * s) / 2, y + (h - photo.height * s) / 2, photo.width * s, photo.height * s)
  c.restore()
}
function photoDisc(c, photo, x, y, r, ring, width) {
  const p = new Path2D(); p.arc(x, y, r, 0, Math.PI * 2)
  photoIn(c, p, photo, x - r, y - r, r * 2, r * 2)
  c.lineWidth = width || 14; c.strokeStyle = ring; c.stroke(p)
}
// Fireworks over a Lagos night skyline. Drawn in a 900 x 340 space.
function flyer(c, x, y, s) {
  c.save(); c.translate(x, y); c.scale(s, s)
  const burst = (bx, by, r, color) => {
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2
      shape(c, null, `M${bx} ${by}L${bx + Math.cos(a) * r} ${by + Math.sin(a) * r}`, color, 5)
      disc(c, bx + Math.cos(a) * r, by + Math.sin(a) * r, 5, color)
    }
    disc(c, bx, by, 8, '#fff6c8')
  }
  burst(210, 92, 62, '#ffcf3f'); burst(430, 70, 78, '#ffffff'); burst(650, 108, 58, '#4be0a0'); burst(790, 64, 46, '#ffd873')
  c.fillStyle = '#1a1423'
  const towers = [[40, 210, 70, 120], [120, 170, 54, 160], [190, 230, 80, 100], [290, 150, 48, 180], [360, 200, 90, 130], [470, 180, 60, 150], [550, 220, 74, 110], [640, 160, 52, 170], [710, 210, 86, 120], [810, 190, 58, 140]]
  for (const [tx, ty, tw, th] of towers) c.fillRect(tx, ty, tw, th)
  c.fillStyle = '#ffcf3f'
  for (const [tx, ty, tw, th] of towers) for (let i = 0; i < 8; i++) c.fillRect(tx + 10 + (i % 3) * 16, ty + 16 + Math.floor(i / 3) * 22, 8, 10)
  c.fillStyle = '#0b1a33'; c.fillRect(0, 328, 900, 20)
  c.restore()
}

const DESIGNS = [
  {
    id: 'eko', name: 'Eko Hotel roundabout', ground: '#120f14', text: '#ffffff', title: '#ffd873', picture: 'eko.jpg',
    message: 'The lights are on in VI. Happy New Year, and may 2027 favour you well!',
    // The visitor's photo goes inside the glowing roundabout light.
    draw(c, photo) { drawPicture(c, this); if (photo) photoDisc(c, photo, 540, 530, 132, '#fff3d6', 8) },
  },
  {
    id: 'bridge', name: 'Third Mainland Bridge', ground: '#0c0e1c', text: '#ffffff', title: '#ffd873', picture: 'lagos.jpg',
    message: 'From Lagos with love. May your road be clear and your 2027 be bright.',
    draw(c, photo) { drawPicture(c, this); if (photo) printOf(c, photo, 232, 232, 0.95) },
  },
  {
    id: 'bus', name: 'Yellow bus', ground: '#17100d', text: '#ffffff', title: '#ffd873', picture: 'danfo.jpg',
    message: 'Enter with joy! No change, no wahala. Next bus stop: 2027.',
    draw(c, photo) { drawPicture(c, this); if (photo) printOf(c, photo, 228, 205, 0.92) },
  },
  {
    id: 'jollof', name: 'New Year jollof', ground: '#140b07', text: '#ffffff', title: '#ffd873', picture: 'rice.jpg',
    message: 'May your jollof be hot, your meat be plenty and your house be full of people you love.',
    draw(c, photo) { drawPicture(c, this); if (photo) printOf(c, photo, 540, 150, 0.72) },
  },
  {
    id: 'coast', name: 'Beach countdown', ground: '#17131a', text: '#ffffff', title: '#ffd873', picture: 'coast.jpg',
    message: 'Sea breeze, countdown lights and plenty of joy. Safe journey into 2027!',
    draw(c, photo) { drawPicture(c, this); if (photo) printOf(c, photo, 236, 214, 0.95) },
  },
  {
    id: 'bauble', retired: true, outline: true, name: 'Gold fireworks', ground: '#1a1423', text: '#ffffff', title: '#ffd873',
    message: 'Wishing you joy, rest and plenty of laughter in 2027.',
    draw(c, photo) {
      c.fillStyle = this.ground; c.fillRect(0, 0, W, H)
      for (const [x, y, r, f] of [[180, 220, 90, '#ffcf3f'], [860, 180, 110, '#ffffff'], [540, 160, 130, '#4be0a0'], [300, 420, 70, '#ffd873'], [800, 430, 80, '#ffcf3f']]) {
        for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; shape(c, null, `M${x} ${y}L${x + Math.cos(a) * r} ${y + Math.sin(a) * r}`, f, 6) }
        disc(c, x, y, 10, '#fff6c8')
      }
      const X = 540; const Y = 472; const R = 210
      disc(c, X, Y, R, '#221464'); disc(c, X, Y, R, null, '#ffcf3f', 12)
      if (photo) photoDisc(c, photo, X, Y, 168, '#ffcf3f', 16)
      else { c.fillStyle = '#ffd873'; c.font = '700 92px Bricolage'; c.textAlign = 'center'; c.fillText('2027', X, Y + 28) }
      c.fillStyle = '#1a1423'; c.fillRect(0, 772, W, H - 772)
    },
  },
  {
    id: 'train', name: 'Blue Line at Marina', ground: '#100d18', text: '#ffffff', title: '#ffd873', picture: 'marina.jpg',
    message: 'Next stop: 2027! No go-slow, only joy, all the way from Marina to you.',
    draw(c, photo) { drawPicture(c, this); if (photo) printOf(c, photo, 520, 196, 0.9) },
  },
  {
    id: 'adire', retired: true, name: 'Adire blue', ground: '#1c2f86', text: '#ffffff', title: '#ffffff',
    message: 'Peace in your home, love at your table and good news in 2027.',
    draw(c, photo) {
      c.fillStyle = this.ground; c.fillRect(0, 0, W, H)
      const L = '#dfe6ff'; const S = 180
      for (let r = 0; r < 5; r++) for (let k = 0; k < 6; k++) {
        c.save(); c.translate(k * S + 90, r * S + 90 - 60)
        box(c, -84, -84, 168, 168, 10, null, L, 5)
        const kind = (r * 2 + k) % 4
        if (kind === 0) for (const q of [62, 44, 26, 9]) disc(c, 0, 0, q, null, L, 6)
        if (kind === 1) { star(c, 0, 0, 70, 8, 0.4, L); disc(c, 0, 0, 17, '#1c2f86') }
        if (kind === 2) for (let i = 0; i < 25; i++) disc(c, -60 + (i % 5) * 30, -60 + Math.floor(i / 5) * 30, i % 2 ? 5 : 10, L)
        if (kind === 3) for (let i = 0; i < 4; i++) { c.rotate(Math.PI / 2); shape(c, L, 'M0-6C-34-30-26-66 0-76 26-66 34-30 0-6z'); }
        c.restore()
      }
      disc(c, 540, 400, 296, '#1c2f86'); disc(c, 540, 400, 280, null, L, 10)
      for (let i = 0; i < 36; i++) { const a = (i / 36) * Math.PI * 2; disc(c, 540 + 256 * Math.cos(a), 400 + 256 * Math.sin(a), 8, L) }
      if (photo) photoDisc(c, photo, 540, 400, 222, L, 12)
      else {
        star(c, 540, 400, 226, 8, 0.52, L); star(c, 540, 400, 168, 8, 0.5, '#1c2f86', Math.PI / 8); star(c, 540, 400, 108, 8, 0.45, '#ffcf3f'); disc(c, 540, 400, 22, '#1c2f86')
      }
      c.fillStyle = '#1c2f86'; c.fillRect(0, 772, W, H - 772); c.fillStyle = L; c.fillRect(0, 772, W, 10)
    },
  },
  {
    id: 'theatre', name: 'National Theatre', ground: '#0c0a10', text: '#ffffff', title: '#ffd873', picture: 'theatre.jpg',
    message: 'The lights are on and the music is playing. Happy New Year from Lagos!',
    draw(c, photo) { drawPicture(c, this); if (photo) printOf(c, photo, 540, 214, 1) },
  },
  {
    id: 'tree', name: 'Naija pride', ground: '#07140c', text: '#ffffff', title: '#ffd873', picture: 'tree-back.jpg',
    message: 'Green, white and green, and a bright 2027. We go make am!',
    draw(c, photo) { drawPicture(c, this); if (photo) printOf(c, photo, 742, 420, 0.95) },
  },
  {
    id: 'star', retired: true, name: 'Lagos fireworks', ground: '#2a1d57', text: '#ffffff', title: '#ffe9a8',
    message: 'May peace fill your home and good news find you in 2027.',
    draw(c, photo) {
      c.fillStyle = this.ground; c.fillRect(0, 0, W, H)
      for (let i = 0; i < 54; i++) star(c, (i * 233) % W, 20 + ((i * 149) % 500), 5 + (i % 3) * 3, 4, 0.35, '#b9a9f5')
      for (const [x, y, r, f] of [[220, 180, 80, '#ffe9a8'], [540, 140, 110, '#ffffff'], [860, 190, 86, '#ffcf3f']]) {
        for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; shape(c, null, `M${x} ${y}L${x + Math.cos(a) * r} ${y + Math.sin(a) * r}`, f, 5) }
      }
      shape(c, '#3f2f78', 'M0 600C180 480 340 520 520 590S900 520 1080 580V800H0z')
      shape(c, '#513e93', 'M0 690C240 600 420 660 600 690S940 640 1080 690V800H0z')
      c.fillStyle = '#1c1240'
      for (const [x, y, w, h] of [[80, 520, 70, 180], [170, 470, 50, 230], [250, 540, 80, 160], [760, 500, 60, 200], [850, 450, 70, 250], [940, 530, 80, 170]]) c.fillRect(x, y, w, h)
      if (photo) photoDisc(c, photo, 540, 430, 150, '#ffe9a8', 12)
      else { c.fillStyle = '#ffe9a8'; c.font = '700 88px Bricolage'; c.textAlign = 'center'; c.fillText('2027', 540, 450) }
      c.fillStyle = '#2a1d57'; c.fillRect(0, 760, W, H - 760)
    },
  },
]

// Some cards use pictures. The page opens without waiting for them.
const pictures = {}
async function loadPicture(file) {
  if (pictures[file]) return
  const image = new Image(); image.src = file; await image.decode(); pictures[file] = image
}
const smallOf = (design) => design.picture.replace('.jpg', '-small.jpg')
// The full-size pictures for one card. Until they arrive, the small one is shown in their place.
function loadCard(design) {
  return Promise.all([design.picture, design.moving].filter(Boolean).map(loadPicture))
}
function drawPicture(c, design) {
  c.fillStyle = design.ground; c.fillRect(0, 0, W, H)
  const picture = pictures[design.picture] || pictures[smallOf(design)]
  if (picture) c.drawImage(picture, 0, 0, W, H)
}
// The visitor's photo, as a print resting on the picture.
function printOf(c, photo, x, y, size) {
  c.save(); c.translate(x, y); c.scale(size, size); c.rotate(-0.06)
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 36; c.shadowOffsetY = 14
  c.fillStyle = '#fbf8f1'; c.fillRect(-176, -178, 352, 372); c.shadowColor = 'transparent'
  const print = new Path2D(); print.rect(-156, -158, 312, 304); photoIn(c, print, photo, -156, -158, 312, 304); c.restore()
}

function wrap(c, text, width) {
  const lines = []
  for (const part of text.split('\n')) {
    let line = ''
    for (const word of part.split(/\s+/)) {
      let next = word
      // A very long word is cut rather than running off the card.
      while (c.measureText(next).width > width) {
        let n = next.length
        while (c.measureText(next.slice(0, n)).width > width) n--
        if (line) { lines.push(line); line = '' }
        lines.push(next.slice(0, n)); next = next.slice(n)
      }
      const joined = line ? `${line} ${next}` : next
      if (c.measureText(joined).width > width) { lines.push(line); line = next } else line = joined
    }
    lines.push(line)
  }
  return lines
}
function fitSize(c, text, font, size, width) {
  c.font = font.replace('$', size)
  while (size > 26 && c.measureText(text).width > width) { size -= 2; c.font = font.replace('$', size) }
  return size
}

// time is only given while a card with something moving is being played.
function drawCard(canvas, card, photo, time) {
  const c = canvas.getContext('2d')
  const design = DESIGNS.find((item) => item.id === card.design) || DESIGNS[0]
  c.clearRect(0, 0, W, H)
  c.lineJoin = 'round'; c.lineCap = 'round'
  design.draw(c, photo, time)

  const top = 822; const bottom = 1262; const width = 920
  c.textAlign = 'center'; c.textBaseline = 'alphabetic'
  const titleFont = '700 $px Oleo'; const nameFont = '700 $px Bricolage'
  const title = fitSize(c, card.title, titleFont, 118, width)
  const to = card.to ? `Dear ${card.to},` : ''
  const from = card.from ? `Love, ${card.from}` : ''
  const toSize = to ? fitSize(c, to, nameFont, 46, width) : 0
  const fromSize = from ? fitSize(c, from, nameFont, 46, width) : 0
  let size = 46; let lines; let height
  do {
    c.font = `500 ${size}px Bricolage`
    lines = card.message.trim() ? wrap(c, card.message.trim(), width) : []
    height = title * 0.95 + (to ? 24 + toSize : 0) + (lines.length ? 18 + lines.length * size * 1.28 : 0) + (from ? 24 + fromSize : 0)
    size -= 2
  } while (height > bottom - top && size > 22)
  size += 2

  let y = top + Math.max(0, (bottom - top - height) / 2) + title * 0.78
  c.font = titleFont.replace('$', title); c.fillStyle = design.title
  if (design.outline) { c.lineWidth = 16; c.strokeStyle = INK; c.strokeText(card.title, W / 2, y) }
  c.fillText(card.title, W / 2, y)
  y += title * 0.17
  c.fillStyle = design.text
  if (to) { y += 24 + toSize * 0.8; c.font = nameFont.replace('$', toSize); c.fillText(to, W / 2, y); y += toSize * 0.2 }
  if (lines.length) { y += 18; c.font = `500 ${size}px Bricolage`; for (const line of lines) { y += size * 1.28; c.fillText(line, W / 2, y - size * 0.28) } }
  if (from) { y += 24 + fromSize * 0.8; c.font = nameFont.replace('$', fromSize); c.fillText(from, W / 2, y) }

  c.font = '700 28px Bricolage'; c.fillStyle = design.text; c.fillText('2027  ·  Made by Kwickbox', W / 2, 1318)
}
