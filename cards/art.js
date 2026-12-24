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
// A long-horned cow in mid-air, facing right. About 230 wide.
function cow(c, x, y, s, patch) {
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(-0.1)
  shape(c, null, 'M-86-18C-120-30-124-64-148-60', INK, 15); shape(c, null, 'M-86-18C-120-30-124-64-148-60', '#fff', 7); disc(c, -150, -60, 9, '#8a5a2c', INK, 5)
  for (const leg of ['M-62 22L-104 58L-128 50', 'M-40 30L-74 74L-100 72', 'M48 28L86 58L112 44', 'M66 18L108 38L130 20']) { shape(c, null, leg, INK, 26); shape(c, null, leg, '#fff', 15) }
  for (const [a, b] of [[-128, 50], [-100, 72], [112, 44], [130, 20]]) disc(c, a, b, 10, INK)
  shape(c, '#ffffff', 'M-92 0C-94-40-50-46-10-44 10-66 44-68 56-42 84-36 92-6 78 18 60 42-60 44-82 26-90 18-92 10-92 0z', INK, 7)
  c.save(); c.clip(new Path2D('M-92 0C-94-40-50-46-10-44 10-66 44-68 56-42 84-36 92-6 78 18 60 42-60 44-82 26-90 18-92 10-92 0z'))
  disc(c, -56, -22, 30, patch); disc(c, -8, 26, 24, patch); disc(c, 40, -50, 26, patch); c.restore()
  shape(c, null, 'M112-74C96-120 104-150 126-168M132-76C150-112 172-124 196-124', INK, 17); shape(c, null, 'M112-74C96-120 104-150 126-168M132-76C150-112 172-124 196-124', '#ffe9b8', 8)
  shape(c, '#ffffff', 'M58-34C70-70 92-88 122-86 150-84 160-66 184-50 196-40 190-20 172-20 140-18 112-20 96 2 84 14 62-6 58-34z', INK, 7)
  shape(c, patch, 'M94-72L62-86 72-58z', INK, 6); disc(c, 128, -62, 7, INK); shape(c, '#ffb7cf', 'M164-56C196-48 196-22 170-22 158-22 154-48 164-56z', INK, 6); disc(c, 176, -40, 4, INK)
  shape(c, null, 'M66-20C76-4 88 2 98 0', '#d11f45', 12); disc(c, 84, 10, 12, '#ffcf3f', INK, 5)
  c.restore()
}
// Two flying cows pulling a yellow car full of gifts. Drawn in a 900 x 340 space.
function flyer(c, x, y, s) {
  c.save(); c.translate(x, y); c.scale(s, s)
  const trail = ['#ffcf3f', '#ffffff', '#ff6fae', '#4be0a0']
  for (let i = 0; i < 22; i++) star(c, 96 - i * 17, 262 + Math.sin(i * 0.8) * 16 + i * 3 + (i % 3) * 16, 13 - i * 0.4, 4, 0.35, trail[i % 4])
  shape(c, null, 'M330 214C400 238 440 220 486 196M330 206C450 170 600 236 716 132', '#ffcf3f', 7)
  for (const [a, b, w, h, f, r] of [[150, 84, 62, 66, '#ff6fae', '#fff'], [214, 62, 70, 88, '#19a974', '#ffcf3f'], [120, 116, 46, 40, '#3d5afe', '#fff']]) { box(c, a, b, w, h, 6, f, INK, 6); c.fillStyle = r; c.fillRect(a + w / 2 - 6, b + 3, 12, h - 6); shape(c, null, `M${a + w / 2} ${b}c-26-26-34 4 0 0c26-26 34 4 0 0`, r, 7) }
  shape(c, '#ffc91f', 'M84 236V190Q86 172 108 168L140 162 172 116Q178 108 190 108H262Q274 108 282 118L314 164 340 174Q352 180 352 194V236Q352 246 342 246H94Q84 246 84 236z', INK, 8)
  shape(c, '#d9f1ff', 'M164 162L188 126H222V162zM234 126H262L288 162H234z', INK, 6)
  c.fillStyle = INK; c.fillRect(88, 194, 260, 9)
  disc(c, 262, 146, 13, '#7a4a2b'); shape(c, '#d11f45', 'M248 140Q256 122 274 130L278 140z')
  for (const w of [142, 294]) { disc(c, w, 244, 32, INK); disc(c, w, 244, 13, '#fff') }
  disc(c, 346, 208, 11, '#fff', INK, 6)
  cow(c, 560, 200, 0.82, '#8a5a2c'); cow(c, 764, 142, 0.82, '#3a3247')
  c.restore()
}

const DESIGNS = [
  {
    id: 'eko', name: 'Eko Hotel roundabout', ground: '#120f14', text: '#ffffff', title: '#ffd873', picture: 'eko.jpg',
    message: 'The lights are on in VI. Enjoy the holidays, and here is to a big 2027!',
    // The visitor's photo goes inside the ring of lights.
    draw(c, photo) { drawPicture(c, this); if (photo) photoDisc(c, photo, 596, 436, 146, '#fff3d6', 8) },
  },
  {
    id: 'bridge', name: 'Lagos at night', ground: '#0c0e1c', text: '#ffffff', title: '#ffd873', picture: 'lagos.jpg',
    message: 'From Lagos with love. May your Christmas be bright and your road be clear.',
    draw(c, photo) { drawPicture(c, this); if (photo) printOf(c, photo, 232, 232, 0.95) },
  },
  {
    id: 'bus', name: 'Yellow bus', ground: '#17100d', text: '#ffffff', title: '#ffd873', picture: 'danfo.jpg',
    message: 'Enter with joy! No change, no wahala. Next bus stop: Christmas.',
    draw(c, photo) { drawPicture(c, this); if (photo) printOf(c, photo, 228, 205, 0.92) },
  },
  {
    id: 'jollof', name: 'Christmas rice', ground: '#140b07', text: '#ffffff', title: '#ffd873', picture: 'rice.jpg',
    message: 'May your rice be hot, your meat be plenty and your house be full of people you love.',
    draw(c, photo) { drawPicture(c, this); if (photo) printOf(c, photo, 540, 150, 0.72) },
  },
  {
    id: 'coast', name: 'Coastal Road', ground: '#17131a', text: '#ffffff', title: '#ffd873', picture: 'coast.jpg',
    message: 'Smooth road, sea breeze and plenty of joy. Safe journey into 2027!',
    draw(c, photo) { drawPicture(c, this); if (photo) printOf(c, photo, 236, 214, 0.95) },
  },
  {
    id: 'bauble', retired: true, outline: true, name: 'Big bauble', ground: '#ff6fae', text: INK, title: '#ffffff',
    message: 'Wishing you joy, rest and plenty of laughter this season.',
    draw(c, photo) {
      c.fillStyle = this.ground; c.fillRect(0, 0, W, H)
      for (const [x, y, r, f] of [[92, 340, 62, '#ffcf3f'], [984, 300, 68, '#19a974'], [872, 690, 44, '#ffcf3f'], [212, 690, 58, '#3d5afe']]) {
        shape(c, null, `M${x} 0V${y - r}`, INK, 6); disc(c, x, y, r, f, INK, 9); box(c, x - 16, y - r - 18, 32, 24, 5, '#fff', INK, 7); shape(c, null, `M${x - r * 0.5} ${y - r * 0.2}a${r * 0.55} ${r * 0.55} 0 0 1 ${r * 0.4} ${-r * 0.4}`, '#fff', 9)
      }
      for (let i = 0; i < 28; i++) { c.save(); c.translate(i * 42 - 20, 0); c.rotate(((i % 5) - 2) * 0.16); shape(c, i % 2 ? '#12804f' : '#19a974', 'M-20-10L0 118 20-10z', INK, 5); c.restore() }
      shape(c, null, 'M540 60V176', INK, 8)
      box(c, 492, 158, 96, 62, 12, '#ffcf3f', INK, 10)
      const X = 540; const Y = 472; const R = 262
      disc(c, X, Y, R, '#3d5afe')
      c.save(); c.beginPath(); c.arc(X, Y, R, 0, 7); c.clip()
      const zig = (y, f, w) => { let p = `M${X - 290} ${y}`; for (let i = 0; i < 15; i++) p += `l20 ${i % 2 ? 44 : -44}l20 0`; shape(c, null, p, f, w) }
      c.fillStyle = '#ffcf3f'; c.fillRect(X - R, Y - 122, R * 2, 26); c.fillRect(X - R, Y + 100, R * 2, 26)
      zig(Y - 158, '#fff', 14); zig(Y + 196, '#fff', 14)
      for (let i = 0; i < 9; i++) star(c, X - 248 + i * 62, Y + 4, 26, 4, 0.38, i % 2 ? '#ff6fae' : '#fff')
      c.restore()
      disc(c, X, Y, R, null, INK, 11)
      if (photo) photoDisc(c, photo, X, Y, 196, '#ffcf3f', 16)
    },
  },
  {
    id: 'train', name: 'Blue Line at Marina', ground: '#100d18', text: '#ffffff', title: '#ffd873', picture: 'marina.jpg', moving: 'train.webp',
    message: 'Next stop: Christmas! No go-slow, only joy, all the way from Marina to you.',
    // The train pulls in from the left, waits at Marina, then leaves. With no time given it is standing still.
    draw(c, photo, time) {
      drawPicture(c, this)
      const train = pictures['train.webp']
      if (train && pictures[this.picture]) {
        let shift = 0
        if (time !== undefined) {
          const t = (time / 1000) % 17
          if (t < 6) shift = -1010 * (1 - t / 6) ** 2.2
          else if (t > 10) shift = 2150 * Math.min(1, (t - 10) / 6) ** 2.2
        }
        c.drawImage(train, -1047 + shift, 436)
        // The posts of the station sign stand in front of the train.
        const scene = pictures[this.picture]
        if (scene) for (const x of SIGN_POSTS) c.drawImage(scene, x, 430, 7, 142, x, 430, 7, 142)
      }
      if (photo) printOf(c, photo, 520, 196, 0.9)
    },
  },
  {
    id: 'adire', retired: true, name: 'Adire blue', ground: '#1c2f86', text: '#ffffff', title: '#ffffff',
    message: 'Peace in your home, love at your table and good news in the new year.',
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
    message: 'The lights are on and the music is playing. Have a beautiful Christmas!',
    draw(c, photo) { drawPicture(c, this); if (photo) printOf(c, photo, 540, 214, 1) },
  },
  {
    id: 'star', retired: true, name: 'The first Christmas', ground: '#2a1d57', text: '#ffffff', title: '#ffe9a8',
    message: 'Unto us a child is born. May His peace fill your home this Christmas.',
    draw(c, photo) {
      c.fillStyle = this.ground; c.fillRect(0, 0, W, H)
      for (let i = 0; i < 54; i++) star(c, (i * 233) % W, 20 + ((i * 149) % 500), 5 + (i % 3) * 3, 4, 0.35, '#b9a9f5')
      star(c, 540, 170, 150, 4, 0.13, '#ffe9a8'); star(c, 540, 170, 86, 4, 0.2, '#ffe9a8', Math.PI / 4); disc(c, 540, 170, 24, '#ffffff')
      shape(c, '#ffe9a8', 'M534 180H546L556 420H524z')
      shape(c, '#3f2f78', 'M0 600C180 480 340 520 520 590S900 520 1080 580V800H0z')
      shape(c, '#513e93', 'M0 690C240 600 420 660 600 690S940 640 1080 690V800H0z')
      for (const [x, y, s] of [[110, 566, 1], [196, 590, 0.8], [960, 566, 1.05]]) { c.save(); c.translate(x, y); c.scale(s, s); shape(c, null, 'M0 110C6 60-6 40 0 0', '#1c1240', 13); for (let i = 0; i < 6; i++) { c.save(); c.rotate(-1.9 + i * 0.76); shape(c, '#1c1240', 'M0 0C20-30 60-34 88-8 58-16 26-10 0 0z'); c.restore() } c.restore() }
      shape(c, '#e9dfc9', 'M322 760V480L540 384 758 480V760z')
      shape(c, '#8a5a2c', 'M286 500L540 380 794 500 778 540 540 428 302 540z')
      const arch = new Path2D('M396 760V600a144 144 0 0 1 288 0V760z')
      if (photo) { photoIn(c, arch, photo, 396, 456, 288, 304) } else {
        c.fillStyle = '#ffcf6b'; c.fill(arch)
        shape(c, '#3d5afe', 'M446 752C440 676 452 626 482 622 512 626 520 676 516 752z'); disc(c, 480, 602, 25, '#8a5736'); shape(c, '#3d5afe', 'M450 612C446 566 516 564 510 612 500 588 462 588 450 612z')
        shape(c, '#7a4a21', 'M566 752C562 660 574 616 604 612 634 616 646 660 640 752z'); disc(c, 604, 590, 25, '#5c3620'); shape(c, null, 'M650 752V580', '#5c3620', 9)
        shape(c, '#fff7df', 'M500 712H584L570 744H514z'); disc(c, 524, 704, 14, '#8a5736'); shape(c, '#ffffff', 'M534 696C560 692 578 700 582 712H530z')
        shape(c, null, 'M506 756L578 736M578 756L506 736', '#7a4a21', 8)
      }
      c.lineWidth = 10; c.strokeStyle = '#8a5a2c'; c.stroke(arch)
      c.fillStyle = '#2a1d57'; c.fillRect(0, 760, W, H - 760)
    },
  },
]

// Some cards use pictures, made from 3D models. The page opens without waiting for them.
const pictures = {}
const SIGN_POSTS = [65, 246]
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

  c.font = '700 28px Bricolage'; c.fillText('Made by Kwickbox', W / 2, 1318)
}
