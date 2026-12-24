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
function tree(c, x, y, s, trunk) {
  c.save(); c.translate(x, y); c.scale(s, s)
  shape(c, trunk || '#7a4a21', 'M-12 90H12V130H-12z')
  shape(c, '#12804f', 'M0-130 62-40H34L84 34H48L104 100H-104L-48 34H-84L-34-40H-62z', INK, 7)
  for (const [a, b, f] of [[-20, -52, '#ff6fae'], [22, -10, '#ffcf3f'], [-34, 22, '#fff'], [44, 66, '#ff6fae'], [-6, 60, '#ffcf3f'], [-62, 78, '#fff']]) disc(c, a, b, 9, f)
  star(c, 0, -134, 30, 5, 0.45, '#ffcf3f')
  c.restore()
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
    id: 'eko', name: 'Eko Hotel roundabout', ground: '#221464', text: '#ffffff', title: '#ffcf3f',
    message: 'The lights are on in VI. Enjoy the holidays, and here is to a big 2027!',
    draw(c, photo) {
      c.fillStyle = this.ground; c.fillRect(0, 0, W, H)
      for (let i = 0; i < 40; i++) disc(c, (i * 271) % W, 20 + ((i * 131) % 330), 2 + (i % 3) * 1.5, '#b9a9f5')
      const bulbs = ['#ffcf3f', '#ff6fae', '#4be0a0', '#ffffff', '#8fa2ff']
      disc(c, 596, 470, 380, '#2b1a78'); disc(c, 596, 470, 290, '#35218c')
      flyer(c, 214, 14, 0.84)
      // The tower with round balconies, and the curved glass one beside it.
      for (let i = 0; i < 9; i++) { box(c, 34, 336 + i * 38, 170, 22, 11, '#cfc6f2'); c.fillStyle = '#5b4ca0'; c.fillRect(50, 358 + i * 38, 138, 16); for (let k = 0; k < 4; k++) if ((i + k) % 3) { c.fillStyle = '#ffe08a'; c.fillRect(58 + k * 34, 360 + i * 38, 18, 12) } }
      shape(c, '#3f7fd6', 'M176 314Q290 250 372 326V700H176z')
      c.save(); c.clip(new Path2D('M176 314Q290 250 372 326V700H176z'))
      for (let r = 0; r < 11; r++) for (let k = 0; k < 6; k++) { c.fillStyle = (r * 5 + k * 3) % 7 < 2 ? '#ffe08a' : '#6fa8ee'; c.fillRect(184 + k * 33, 326 + r * 36, 25, 27) }
      c.restore(); shape(c, null, 'M272 286V228', '#cfc6f2', 6); disc(c, 272, 224, 9, '#ff6fae')
      // The big tree, wrapped in lights.
      const limbs = ['M930 700V420', 'M930 520L800 380L770 270', 'M930 470L1010 340L1000 220', 'M930 430L900 290L930 180', 'M930 560L1050 460L1072 360', 'M850 434L826 300L850 210', 'M985 380L1050 290', 'M800 380L730 340']
      c.save(); c.translate(930, 700); c.scale(0.92, 0.74); c.translate(-930, -700)
      for (const limb of limbs) shape(c, null, limb, '#4d3a86', 20)
      for (const [n, limb] of limbs.entries()) { c.save(); c.setLineDash([1, 25]); c.lineDashOffset = n * 7; shape(c, null, limb, bulbs[n % 5], 15); c.restore() }
      c.restore()
      // The road goes round the island.
      c.fillStyle = '#0f0a2e'; c.fillRect(0, 660, W, 140)
      c.beginPath(); c.ellipse(560, 704, 430, 74, 0, 0, 7); c.fillStyle = '#ffffff'; c.fill()
      c.beginPath(); c.ellipse(560, 698, 418, 66, 0, 0, 7); c.fillStyle = '#19a974'; c.fill()
      // The ring of lights, with a tree or the visitor's photo inside.
      const X = 596; const Y = 462; const R = 178
      box(c, X - 70, 610, 140, 76, 12, '#2e2170', '#ffcf3f', 8)
      if (photo) photoDisc(c, photo, X, Y, R - 24, '#2e2170', 6)
      else {
        disc(c, X, Y, R - 18, '#35248a'); c.save(); c.translate(X, Y); c.scale(0.86, 0.86); c.translate(-X, -Y)
        for (let r = 0; r < 9; r++) { const w = 12 + r * 14; shape(c, null, `M${X - w} ${Y - 88 + r * 25}Q${X} ${Y - 70 + r * 26} ${X + w} ${Y - 88 + r * 25}`, r % 2 ? '#4be0a0' : '#19a974', 15) }
        for (let r = 1; r < 9; r++) for (let k = 0; k <= r; k++) disc(c, X - (12 + r * 14) * 0.86 + (k * (12 + r * 14) * 1.72) / r, Y - 82 + r * 25.5, 6, bulbs[(r + k * 2) % 5])
        box(c, X - 13, Y + 124, 26, 36, 4, '#ffcf3f'); star(c, X, Y - 122, 40, 5, 0.43, '#ffcf3f'); c.restore()
      }
      for (let i = 0; i < 44; i++) { const a = (i / 44) * Math.PI * 2; disc(c, X + R * Math.cos(a), Y + R * Math.sin(a), 11, i % 2 ? '#ffcf3f' : '#ffffff') }
      // A reindeer made of light tubes.
      for (const [x, s] of [[850, -1]]) {
        c.save(); c.translate(x, 696); c.scale(s, 1)
        shape(c, null, 'M-52 0V-58Q-52-84-24-84H22L46-124H82L70-98H56L42-52V0M-30 0V-46H22V0M50-124C44-150 30-154 24-176M40-146L18-150M60-126C66-150 82-154 86-176M70-146L92-152', '#ffffff', 8)
        disc(c, 84, -112, 9, '#ff4d6d'); c.restore()
      }
      // The road sign.
      c.fillStyle = '#cfc6f2'; c.fillRect(76, 640, 12, 128); c.fillRect(296, 640, 12, 128)
      box(c, 32, 560, 320, 112, 12, '#00703f', '#ffffff', 7)
      c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.font = '800 42px Bricolage'; c.fillText('Eko Hotel', 192, 609); c.fillText('Roundabout', 192, 652)
      for (const [x, y, s, f] of [[470, 740, 1, '#ffc91f'], [700, 748, 1, '#ff6fae'], [930, 736, 1, '#8fd3ff']]) {
        c.save(); c.translate(x, y); c.scale(s, s)
        if (f === '#ffc91f') { box(c, -84, -56, 168, 72, 14, f, INK, 6); for (let i = 0; i < 4; i++) box(c, -72 + i * 38, -44, 28, 24, 4, '#d9f1ff'); c.fillStyle = INK; c.fillRect(-81, -12, 162, 6) } else shape(c, f, 'M-70 16V-12L-44-18-22-46H26L48-18 70-10V16z', INK, 6)
        disc(c, -42, 18, 15, INK); disc(c, 42, 18, 15, INK); disc(c, -42, 18, 6, '#fff'); disc(c, 42, 18, 6, '#fff'); c.restore()
      }
      c.fillStyle = this.ground; c.fillRect(0, 790, W, H - 790)
      // Lights strung along the bottom of the card.
      for (let n = 0; n < 6; n++) { shape(c, null, `M${n * 180} 1236q90 56 180 0`, '#4d3aa8', 5); for (let k = 0; k < 5; k++) { const t = (k + 0.5) / 5; disc(c, n * 180 + t * 180, 1236 + 112 * t * (1 - t) + 12, 11, bulbs[(n + k) % 5]) } }
    },
  },
  {
    id: 'bridge', name: 'Lagos at night', ground: '#0d1f4d', text: '#ffffff', title: '#ffcf3f',
    message: 'From Lagos with love. May your Christmas be bright and your road be clear.',
    draw(c, photo) {
      c.fillStyle = this.ground; c.fillRect(0, 0, W, H)
      for (let i = 0; i < 46; i++) disc(c, (i * 277) % W, 24 + ((i * 163) % 520), 2 + (i % 3) * 1.6, '#c9d6ff')
      if (photo) photoDisc(c, photo, 250, 260, 180, '#fff3c4', 16)
      else { disc(c, 250, 250, 130, '#fff3c4'); disc(c, 210, 220, 20, '#f0dc9a'); disc(c, 290, 290, 28, '#f0dc9a'); disc(c, 275, 195, 12, '#f0dc9a') }
      const X = 720; const D = 690
      let cables = ''
      for (let i = 0; i < 8; i++) { const y = 210 + i * 34; const dx = 560 - i * 62; cables += `M${X - 14} ${y}L${X - dx} ${D}M${X + 14} ${y}L${X + dx} ${D}` }
      shape(c, null, cables, '#ffffff', 4)
      const colours = ['#ff6fae', '#ffcf3f', '#4be0a0', '#8fa2ff']
      for (let i = 0; i < 8; i += 2) for (const side of [-1, 1]) {
        const y = 210 + i * 34; const dx = 560 - i * 62
        for (let k = 1; k < 9; k++) disc(c, X + side * (14 + ((dx - 14) * k) / 9), y + ((D - y) * k) / 9, 9, colours[(k + i) % 4])
      }
      for (const s of [-1, 1]) { const v = (n) => X + s * n; shape(c, '#ffffff', `M${v(58)} 90C${v(26)} 134 ${v(16)} 170 ${v(18)} 230C${v(20)} 430 ${v(56)} 590 ${v(104)} 790L${v(50)} 790C${v(12)} 610 ${v(-1)} 450 ${v(-2)} 310L${v(-1)} 170C${v(2)} 140 ${v(10)} 116 ${v(24)} 90Z`) }
      star(c, X, 62, 50, 5, 0.42, '#ffcf3f')
      c.fillStyle = '#ffcf3f'; c.fillRect(0, D - 6, W, 34)
      c.fillStyle = '#132c6b'; c.fillRect(0, 780, W, H - 780)
      for (let i = 0; i < 12; i++) box(c, (i * 97) % W, 798 + (i % 3) * 16, 60, 6, 3, '#2c4a9c')
    },
  },
  {
    id: 'bus', name: 'Yellow bus', ground: '#8fd3ff', text: INK, title: '#d11f45',
    message: 'Enter with joy! No change, no wahala. Next bus stop: Christmas.',
    draw(c, photo) {
      c.fillStyle = this.ground; c.fillRect(0, 0, W, H)
      for (const [x, y, s] of [[60, 90, 1], [820, 60, 1.2]]) { c.save(); c.translate(x, y); c.scale(s, s); shape(c, '#ffffff', 'M20 80a34 34 0 0 1 10-66 52 52 0 0 1 96-10 40 40 0 0 1 44 76z'); c.restore() }
      c.fillStyle = '#4b4356'; c.fillRect(0, 700, W, 90)
      c.fillStyle = '#ffffff'; for (let i = 0; i < 6; i++) c.fillRect(30 + i * 190, 742, 110, 12)
      tree(c, 540, 200, 1.15)
      shape(c, null, 'M430 322C500 262 580 262 650 322', INK, 9)
      box(c, 300, 640, 90, 110, 18, INK); box(c, 690, 640, 90, 110, 18, INK)
      box(c, 262, 318, 556, 376, 54, '#ffc91f', INK, 10)
      box(c, 214, 420, 48, 96, 14, INK); box(c, 818, 420, 48, 96, 14, INK)
      const glass = new Path2D(); glass.roundRect(312, 356, 456, 176, 26)
      if (photo) photoIn(c, glass, photo, 312, 356, 456, 176)
      else {
        c.fillStyle = '#d9f1ff'; c.fill(glass)
        for (const [x, f, h] of [[420, '#7a4a2b', '#3d5afe'], [540, '#5c3620', '#ff6fae'], [660, '#8a5736', '#19a974']]) {
          c.save(); c.clip(glass); shape(c, h, `M${x - 56} 540a56 60 0 0 1 112 0z`); disc(c, x, 446, 34, f)
          shape(c, '#d11f45', `M${x - 38} 432C${x - 30} 396 ${x + 10} 380 ${x + 44} 392L${x + 38} 432z`); disc(c, x + 46, 392, 11, '#fff'); box(c, x - 42, 426, 84, 14, 7, '#fff')
          shape(c, null, `M${x - 13} 456q13 14 26 0`, '#fff', 5); c.restore()
        }
      }
      c.lineWidth = 10; c.strokeStyle = INK; c.stroke(glass)
      c.fillStyle = INK; c.fillRect(267, 556, 546, 14); c.fillRect(267, 580, 546, 14)
      disc(c, 336, 640, 32, '#fff', INK, 9); disc(c, 744, 640, 32, '#fff', INK, 9)
      box(c, 434, 614, 212, 56, 10, '#fff', INK, 7)
      c.fillStyle = INK; c.textAlign = 'center'; c.font = '800 34px Bricolage'; c.fillText('JOY-2027', 540, 655)
      c.fillStyle = '#fff7df'; c.fillRect(0, 790, W, H - 790)
    },
  },
  {
    id: 'jollof', name: 'Christmas rice', ground: '#ffcf3f', text: INK, title: '#c21f2b',
    message: 'May your rice be hot, your meat be plenty and your house be full of people you love.',
    draw(c, photo) {
      c.fillStyle = this.ground; c.fillRect(0, 0, W, H)
      for (let i = 0; i < 18; i++) star(c, (i * 211 + 60) % W, 60 + ((i * 137) % 640), 16, 4, 0.35, '#fff3c4')
      for (const x of [420, 540, 660]) shape(c, null, `M${x} 210c-44-46 44-74 0-128`, '#ffffff', 18)
      c.fillStyle = '#19a974'; c.fillRect(0, 690, W, 110)
      for (let i = 0; i < 28; i++) { c.fillStyle = i % 2 ? '#fff' : '#19a974'; c.fillRect(i * 40, 690, 40, 26) }
      shape(c, '#f26a1b', 'M262 360C290 220 420 214 540 216S790 220 818 360z', INK, 10)
      c.save(); c.clip(new Path2D('M262 360C290 220 420 214 540 216S790 220 818 360z'))
      for (let i = 0; i < 120; i++) { c.save(); c.translate(270 + ((i * 83) % 545), 226 + ((i * 47) % 130)); c.rotate(i); box(c, -9, -3, 18, 6, 3, i % 5 ? '#ffa347' : i % 2 ? '#2e9e4f' : '#d11f45'); c.restore() }
      c.restore()
      for (const [x, y, r] of [[380, 270, -0.4], [690, 262, 0.5]]) { c.save(); c.translate(x, y); c.rotate(r); c.beginPath(); c.ellipse(0, 0, 54, 30, 0, 0, 7); c.fillStyle = '#ffd35a'; c.fill(); c.lineWidth = 7; c.strokeStyle = '#a65a12'; c.stroke(); c.restore() }
      box(c, 176, 420, 90, 60, 26, null, INK, 22); box(c, 814, 420, 90, 60, 26, null, INK, 22)
      shape(c, '#d11f45', 'M246 366H834L806 640a96 96 0 0 1-94 84H368a96 96 0 0 1-94-84z', INK, 10)
      box(c, 226, 340, 628, 56, 26, '#ff4d6d', INK, 10)
      if (photo) photoDisc(c, photo, 540, 556, 138, '#ffffff', 14)
      else { star(c, 540, 562, 116, 5, 0.45, '#ffcf3f'); for (const s of [-1, 1]) { star(c, 540 + s * 180, 530, 34, 4, 0.35, '#fff'); disc(c, 540 + s * 196, 620, 14, '#fff') } }
      c.fillStyle = '#fff7df'; c.fillRect(0, 800, W, H - 800)
    },
  },
  {
    id: 'coast', name: 'Coastal Road', ground: '#ff6fae', text: INK, title: '#ffffff', outline: true,
    message: 'Smooth road, sea breeze and plenty of joy. Safe journey into 2027!',
    draw(c, photo) {
      c.fillStyle = '#ffdf7a'; c.fillRect(0, 0, W, 340)
      disc(c, 250, 210, 190, '#ffe9a3'); disc(c, 250, 210, 118, '#ffffff')
      for (const [x, y, s2] of [[30, 40, 0.8], [440, 60, 0.9]]) { c.save(); c.translate(x, y); c.scale(s2, s2); shape(c, '#ffffff', 'M20 80a34 34 0 0 1 10-66 52 52 0 0 1 96-10 40 40 0 0 1 44 76z'); c.restore() }
      // The Atlantic, the beach and the grass.
      c.fillStyle = '#17a5b8'; c.fillRect(0, 336, W, 470)
      shape(c, '#0f8ba0', 'M0 336H560L300 520H0z')
      shape(c, '#8fe3e6', 'M548 336C480 400 380 440 330 520 270 600 210 640 120 800H1080V336z')
      shape(c, '#ffe6b0', 'M556 336C500 400 410 450 366 530 310 610 262 660 184 800H1080V336z')
      shape(c, '#2fae5f', 'M640 336L1080 520V336z')
      for (const [x, y, w] of [[40, 380, 90], [210, 366, 60], [330, 392, 70], [90, 440, 80], [20, 640, 90], [40, 740, 70]]) shape(c, null, `M${x} ${y}q${w / 4}-14 ${w / 2} 0t${w / 2} 0`, '#ffffff', 7)
      // The road runs to the horizon.
      shape(c, '#4b4356', 'M586 336H632L1080 640V800H262z')
      shape(c, null, 'M586 336L262 800M632 336L1080 640', '#ffffff', 9)
      for (const [a, b, q, d, w] of [[606, 366, 602, 392, 5], [597, 418, 588, 458, 8], [579, 496, 563, 556, 12], [548, 610, 524, 700, 17], [508, 750, 494, 800, 21]]) { c.lineCap = 'butt'; shape(c, null, `M${a} ${b}L${q} ${d}`, '#ffcf3f', w); c.lineCap = 'round' }
      // Palm trees with lights round their trunks.
      const bulbs = ['#ffcf3f', '#ff4d6d', '#ffffff', '#3d5afe']
      for (const [x, y, k] of [[690, 372, 0.34], [764, 416, 0.5], [1010, 560, 1.05]]) {
        c.save(); c.translate(x, y); c.scale(k, k)
        shape(c, null, 'M0 0C16-90-10-170 6-262', INK, 40); shape(c, null, 'M0 0C16-90-10-170 6-262', '#a8713c', 26)
        for (let i = 0; i < 8; i++) disc(c, (i % 2 ? 11 : -7) + 2, -18 - i * 30, 9, bulbs[i % 4])
        for (let i = 0; i < 7; i++) { c.save(); c.translate(6, -264); c.rotate(-2.7 + i * 0.75); shape(c, i % 2 ? '#19a974' : '#12804f', 'M0 0C40-50 110-50 150 4 110-18 50-14 0 0z', INK, 6); c.restore() }
        star(c, 6, -290, 40, 5, 0.45, '#ffcf3f'); c.restore()
      }
      // A billboard: a Christmas scene, or the visitor's photo.
      for (const x of [720, 940]) { box(c, x, 262, 18, 200, 3, '#c9bfd4', INK, 6) }
      const board = new Path2D(); board.roundRect(638, 40, 392, 230, 14)
      if (photo) photoIn(c, board, photo, 638, 40, 392, 230)
      else {
        c.fillStyle = '#12804f'; c.fill(board); c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.font = '800 52px Bricolage'; c.fillText('Coastal Road', 834, 118)
        c.font = '700 34px Bricolage'; c.fillText('Lagos to Calabar', 834, 166); star(c, 716, 218, 28, 5, 0.45, '#ffcf3f'); star(c, 834, 218, 28, 5, 0.45, '#ff6fae'); star(c, 952, 218, 28, 5, 0.45, '#ffcf3f')
      }
      c.lineWidth = 11; c.strokeStyle = INK; c.stroke(board)
      for (let i = 0; i < 10; i++) disc(c, 656 + i * 39.5, 40, 9, bulbs[i % 4], INK, 4)
      // A cow surfing in a Santa hat.
      c.save(); c.translate(150, 588); c.rotate(-0.12)
      shape(c, '#ffffff', 'M-150 66C-90 20-40 90 20 60 80 34 110 84 156 62 150 110-140 116-150 66z'); shape(c, '#ff4d6d', 'M-128 44C-60 74 70 74 146 22 130 84-90 100-128 44z', INK, 7)
      shape(c, null, 'M-100 54C-40 72 60 70 122 40', '#ffcf3f', 7); c.restore()
      cow(c, 140, 566, 0.82, '#8a5a2c')
      c.save(); c.translate(238, 474); c.rotate(-0.15); shape(c, '#d11f45', 'M-34 14C-34-30 4-52 44-32 26-30 26-10 30 14z', INK, 6); box(c, -42, 6, 80, 18, 9, '#fff', INK, 5); disc(c, 48, -30, 11, '#fff', INK, 5); c.restore()
      // The family car from behind, with the tree on the roof.
      c.save(); c.translate(738, 640)
      c.save(); c.translate(-6, -122); c.rotate(-1.5); c.scale(0.92, 0.92); tree(c, 0, 0, 1); c.restore()
      box(c, -114, 62, 48, 62, 12, INK); box(c, 66, 62, 48, 62, 12, INK)
      shape(c, '#3d5afe', 'M-84-84H84Q98-84 104-70L128 0Q134 10 134 26V78Q134 92 120 92H-120Q-134 92-134 78V26Q-134 10-128 0L-104-70Q-98-84-84-84z', INK, 9)
      shape(c, '#d9f1ff', 'M-76-64H76L96-6H-96z', INK, 7)
      for (const [x, f] of [[-40, '#7a4a2b'], [36, '#5c3620']]) { disc(c, x, -18, 19, f); shape(c, '#d11f45', `M${x - 21} -22C${x - 16} -46 ${x + 10} -52 ${x + 26} -42L${x + 21} -22z`); box(c, x - 23, -26, 46, 8, 4, '#fff') }
      box(c, -124, 24, 48, 28, 7, '#ff4d6d', INK, 6); box(c, 76, 24, 48, 28, 7, '#ff4d6d', INK, 6)
      box(c, -58, 34, 116, 42, 7, '#fff', INK, 6); c.fillStyle = INK; c.textAlign = 'center'; c.font = '800 22px Bricolage'; c.fillText('JOY-2027', 0, 63); c.restore()
      c.fillStyle = this.ground; c.fillRect(0, 790, W, H - 790)
    },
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
    id: 'train', name: 'Blue Line at Marina', ground: '#ff9a6b', text: '#ffffff', title: '#ffcf3f',
    message: 'Next stop: Christmas! No go-slow, only joy, all the way from Marina to you.',
    draw(c, photo) {
      c.fillStyle = this.ground; c.fillRect(0, 0, W, H)
      disc(c, 760, 230, 250, '#ffb07d'); disc(c, 760, 230, 200, '#ffc890')
      if (photo) photoDisc(c, photo, 760, 210, 158, '#fff3c4', 14)
      else disc(c, 760, 230, 140, '#ffe9a8')
      for (const [x, y, s2] of [[90, 70, 1], [420, 130, 0.7], [930, 40, 0.8]]) { c.save(); c.translate(x, y); c.scale(s2, s2); shape(c, '#ffe3cf', 'M20 80a34 34 0 0 1 10-66 52 52 0 0 1 96-10 40 40 0 0 1 44 76z'); c.restore() }
      // The Marina skyline.
      for (const [x, w, top] of [[0, 90, 330], [84, 74, 250], [168, 110, 300], [270, 64, 180], [342, 96, 270], [430, 80, 320], [520, 70, 240], [596, 96, 330], [880, 84, 290], [958, 122, 340]]) {
        c.fillStyle = (x / 2) % 4 < 2 ? '#7b3a78' : '#94477f'; c.fillRect(x, top, w, 460 - top + 140)
        for (let r = 0; r < Math.floor((520 - top) / 30); r++) for (let k = 0; k < Math.floor((w - 14) / 22); k++) if ((r * 3 + k * 5 + x) % 4) { c.fillStyle = '#ffd98a'; c.fillRect(x + 11 + k * 22, top + 14 + r * 30, 11, 15) }
      }
      shape(c, null, 'M302 180V96M302 130H284M302 130H320', '#7b3a78', 8); disc(c, 302, 92, 9, '#ff4d6d')
      // The lagoon, then the bridge the train runs on.
      c.fillStyle = '#0f6f8f'; c.fillRect(0, 640, W, 160)
      for (let i = 0; i < 16; i++) box(c, (i * 173) % W, 668 + (i % 4) * 30, 74, 7, 4, '#3fa3c0')
      for (const x of [120, 420, 720, 1020]) { shape(c, '#c9bfd4', `M${x - 70} 606H${x + 70}L${x + 28} 650V792H${x - 28}V650z`, INK, 8) }
      box(c, -20, 562, W + 40, 50, 4, '#e6dff0', INK, 8)
      // Train: light blue, white rounded front, red, yellow and green stripes.
      const body = 'M-20 352H800C880 352 926 400 944 470 952 504 950 536 930 546H-20z'
      shape(c, '#3d9be9', body, INK, 10)
      c.save(); c.clip(new Path2D(body))
      c.fillStyle = '#2b7cc7'; c.fillRect(-20, 512, 1000, 40)
      for (const [k, f] of ['#e23b4e', '#ffcf3f', '#2fae5f'].entries()) shape(c, null, `M${690 + k * 17} 340C${742 + k * 17} 410 ${724 + k * 17} 490 ${660 + k * 17} 560`, f, 17)
      shape(c, '#ffffff', 'M792 340C850 400 858 480 826 560H980V340z')
      shape(c, '#16233f', 'M846 366C884 384 914 420 928 474L872 482C868 440 860 404 836 366z')
      c.restore()
      shape(c, null, 'M430 356V544', INK, 8); shape(c, null, body, INK, 10)
      const people = [['#7a4a2b', '#ff6fae'], ['#5c3620', '#ffcf3f'], ['#8a5736', '#19a974']]
      for (const [n, x] of [16, 128, 312, 456, 568].entries()) {
        const pane = new Path2D(); pane.roundRect(x, 390, 92, 84, 12); c.fillStyle = '#d9f1ff'; c.fill(pane)
        const [skin, shirt] = people[n % 3]
        c.save(); c.clip(pane); shape(c, shirt, `M${x + 14} 482a32 32 0 0 1 64 0z`); disc(c, x + 46, 434, 20, skin)
        if (n % 2) shape(c, null, `M${x + 38} 440q8 9 16 0`, '#fff', 4)
        else { shape(c, '#d11f45', `M${x + 24} 428C${x + 28} 406 ${x + 54} 398 ${x + 74} 406L${x + 69} 428z`); disc(c, x + 75, 406, 6, '#fff'); box(c, x + 22, 424, 49, 9, 4, '#fff'); shape(c, null, `M${x + 38} 440q8 9 16 0`, '#fff', 4) }
        c.restore(); c.lineWidth = 7; c.strokeStyle = INK; c.stroke(pane)
      }
      box(c, 228, 386, 66, 156, 8, '#2b7cc7', INK, 6); shape(c, null, 'M261 386V542', INK, 5); box(c, 668, 386, 4, 4, 1, '#3d9be9')
      disc(c, 900, 512, 13, '#ffe9a8', INK, 6)
      // Christmas on the front: a wreath and a Santa hat.
      disc(c, 850, 512, 26, null, '#19a974', 15); for (let i = 0; i < 6; i++) disc(c, 850 + 26 * Math.cos(i * 1.05), 512 + 26 * Math.sin(i * 1.05), 5, '#d11f45')
      shape(c, '#d11f45', 'M770 344C776 276 836 254 902 288 868 288 864 312 872 344z', INK, 8); box(c, 756, 330, 128, 28, 14, '#fff', INK, 7); disc(c, 906, 292, 17, '#fff', INK, 7)
      // Lights strung under the rails.
      const bulbs = ['#ffcf3f', '#ff6fae', '#4be0a0', '#ffffff', '#8fa2ff']
      for (let n = 0; n < 9; n++) { shape(c, null, `M${n * 120} 588q60 44 120 0`, INK, 4); for (let k = 0; k < 4; k++) { const t = (k + 0.5) / 4; disc(c, n * 120 + t * 120, 588 + 88 * t * (1 - t) + 8, 10, bulbs[(n * 2 + k) % 5], INK, 4) } }
      // The station sign.
      shape(c, null, 'M70 0V214M282 0V214', INK, 9)
      box(c, 34, 208, 286, 92, 14, '#1f5fae', '#ffffff', 8)
      c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.font = '800 58px Bricolage'; c.fillText('Marina', 177, 274)
      c.fillStyle = '#0b4a63'; c.fillRect(0, 790, W, H - 790)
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
    id: 'theatre', name: 'National Theatre', ground: '#08402c', text: '#ffffff', title: '#ffcf3f',
    message: 'The drums are out and the lights are on. Dance into Christmas with joy!',
    draw(c, photo) {
      c.fillStyle = this.ground; c.fillRect(0, 0, W, H)
      const bulbs = ['#ffcf3f', '#ff6fae', '#ffffff', '#5fe0a4', '#8fa2ff']
      // Searchlights from behind the building.
      for (const p of ['M200 520L40 0H190z', 'M330 520L300 0H440z', 'M750 520L640 0H780z', 'M880 520L890 0H1040z']) shape(c, '#0f5a3f', p)
      const burst = (x, y, r, n, f, dot) => { for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; shape(c, null, `M${x + r * 0.45 * Math.cos(a)} ${y + r * 0.45 * Math.sin(a)}L${x + r * 0.84 * Math.cos(a)} ${y + r * 0.84 * Math.sin(a)}`, f, 7); disc(c, x + r * Math.cos(a), y + r * Math.sin(a), 8, dot) } }
      burst(140, 130, 96, 12, '#ff6fae', '#ffffff'); burst(946, 140, 110, 14, '#8fa2ff', '#ffcf3f')
      if (photo) { burst(540, 168, 214, 26, '#ffcf3f', '#ffffff'); photoDisc(c, photo, 540, 168, 142, '#ffcf3f', 12) }
      else { burst(540, 160, 150, 20, '#ffcf3f', '#ffffff'); star(c, 540, 160, 76, 5, 0.45, '#ffffff') }
      // The bowl: a roof that dips in the middle, with ribs that lean outwards.
      const roof = (t) => 306 + 62 * (1 - (2 * t - 1) ** 2)
      let edge = ''
      for (let i = 0; i <= 24; i++) edge += `${i ? 'L' : 'M'}${70 + (940 * i) / 24} ${roof(i / 24)}`
      shape(c, '#35594e', `${edge}L884 524Q540 566 196 524z`, INK, 9)
      shape(c, null, 'M112 400Q540 486 968 400M150 462Q540 528 930 462', '#557d70', 6)
      for (let i = 0; i <= 14; i++) {
        const t = i / 14; const x1 = 70 + 940 * t; const x2 = 196 + 688 * t; const y1 = roof(t) - 34; const y2 = 526 + 20 * (1 - (2 * t - 1) ** 2)
        const rib = `M${x1} ${y1}Q${x1 + (x2 - x1) * 0.28} ${(y1 + y2) / 2 + 24} ${x2} ${y2}`
        shape(c, null, rib, INK, 28); shape(c, null, rib, '#fff7e6', 15)
        disc(c, x1, y1 - 6, 12, bulbs[i % 5], INK, 5)
      }
      for (let i = 0; i < 28; i++) { const t = (i + 0.5) / 28; disc(c, 82 + 916 * t, roof(t) + 26, 7, bulbs[i % 5]) }
      // The base, with its long windows and the name.
      shape(c, '#fff7e6', 'M176 536H904L926 580H154z', INK, 8)
      box(c, 128, 580, 824, 76, 6, '#d9cfbd', INK, 8)
      for (let i = 0; i < 6; i++) { box(c, 148 + i * 34, 598, 24, 42, 4, '#ffcf3f'); box(c, 738 + i * 34, 598, 24, 42, 4, '#ffcf3f') }
      box(c, 366, 588, 348, 60, 8, '#0b6b3f', INK, 6)
      c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.font = '800 38px Bricolage'; c.fillText('National Theatre', 540, 631)
      c.fillStyle = '#19a974'; c.fillRect(0, 654, W, 150)
      shape(c, '#efe4cf', 'M400 656H680L800 800H280z')
      tree(c, 118, 594, 1.06); tree(c, 962, 594, 1.06)
      // Dancers in their Christmas clothes, and a talking drummer.
      const dancer = (x, y, skin, cloth, trim, kind) => {
        c.save(); c.translate(x, y); c.scale(0.8, 0.8)
        shape(c, null, 'M-14 40L-22 78M14 40L26 74', INK, 17); shape(c, null, 'M-14 40L-22 78M14 40L26 74', skin, 9)
        const arms = kind === 'drum' ? 'M-24-22L-54 8M24-22L52-2' : 'M-24-24L-58-62M24-24L58-58'
        shape(c, null, arms, INK, 21); shape(c, null, arms, cloth, 12); for (const [a, b] of kind === 'drum' ? [[-54, 8], [52, -2]] : [[-58, -62], [58, -58]]) disc(c, a, b, 9, skin, INK, 4)
        shape(c, cloth, kind === 'gele' ? 'M-26-36H26L46 52H-46z' : 'M-28-36H28L34 48H-34z', INK, 6); shape(c, null, kind === 'gele' ? 'M-36 20H36' : 'M0-32V6', trim, 7)
        disc(c, 0, -62, 25, skin, INK, 6); shape(c, null, 'M-10-56q10 10 20 0', '#ffffff', 5)
        if (kind === 'gele') shape(c, trim, 'M-28-70C-62-96-34-128-6-108 10-138 62-118 28-70 10-82-10-82-28-70z', INK, 6)
        else shape(c, trim, 'M-27-70C-30-102 14-112 34-96L26-68z', INK, 6)
        if (kind === 'drum') { shape(c, '#c47a3a', 'M34-10H94L74 16 94 44H34L54 16z', INK, 6); shape(c, null, 'M44-8L64 16 44 42M84-8L64 16 84 42', '#fff7e6', 4); shape(c, null, 'M52-2L84-30', INK, 7) }
        c.restore()
      }
      dancer(290, 722, '#7a4a2b', '#ff6fae', '#ffcf3f', 'gele'); dancer(440, 730, '#5c3620', '#3d5afe', '#d11f45', 'drum')
      dancer(640, 730, '#8a5736', '#ffffff', '#d11f45', 'cap'); dancer(786, 722, '#5c3620', '#ffcf3f', '#3d5afe', 'gele')
      c.fillStyle = this.ground; c.fillRect(0, 790, W, H - 790)
    },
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

function drawCard(canvas, card, photo) {
  const c = canvas.getContext('2d')
  const design = DESIGNS.find((item) => item.id === card.design) || DESIGNS[0]
  c.clearRect(0, 0, W, H)
  c.lineJoin = 'round'; c.lineCap = 'round'
  design.draw(c, photo)

  const top = 822; const bottom = design.id === 'eko' ? 1222 : 1262; const width = 920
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
