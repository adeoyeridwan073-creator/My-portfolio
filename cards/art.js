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

// The tree card: a soft background, lights that twinkle one by one, then the branch in front.
// Each light is x, y, size, tint, brightness.
const LIGHTS = [[717,551,20.3,0,0.68],[702,397,22.0,0,0.5],[738,323,18.2,4,0.93],[740,643,18.1,0,0.34],[653,401,20.3,0,0.85],[743,583,21.3,0,0.48],[911,779,21.5,0,0.45],[606,463,20.0,2,0.55],[849,765,19.0,3,0.61],[655,773,21.1,1,0.48],[680,320,21.8,0,0.46],[644,332,18.9,0,0.59],[742,401,21.2,0,0.57],[657,416,22.0,0,0.88],[680,415,21.2,0,0.94],[651,486,18.5,0,0.46],[657,620,22.8,0,0.67],[571,730,22.5,2,0.46],[780,405,21.0,0,0.37],[738,269,21.5,0,0.84],[631,618,21.6,0,0.45],[813,602,19.4,3,0.43],[687,236,18.3,0,0.54],[580,607,22.5,4,0.73],[730,659,18.2,0,0.89],[868,663,21.2,0,0.77],[818,480,20.7,1,0.89],[774,678,22.6,0,0.75],[854,743,22.0,2,0.67],[559,624,23.0,3,0.77],[762,518,20.2,2,0.35],[523,684,20.4,0,0.75],[597,443,21.4,0,0.41],[767,745,22.5,0,0.73],[798,572,21.6,4,0.48],[692,386,19.1,0,0.71],[646,571,22.9,0,0.35],[514,700,20.3,0,0.84],[627,432,21.1,0,0.71],[804,644,21.4,0,0.61],[614,393,21.6,0,0.48],[749,495,21.1,1,0.56],[857,701,22.7,1,0.38],[735,551,19.9,0,0.87],[873,702,21.3,0,0.77],[756,711,19.1,3,0.94],[716,772,19.6,3,0.86],[596,497,20.8,1,0.62],[722,255,22.0,0,0.52],[561,699,20.6,1,0.85],[523,761,20.6,0,0.77],[708,637,20.8,0,0.55],[861,722,22.3,4,0.64],[603,608,20.5,0,0.32],[724,704,21.5,0,0.65],[821,531,19.3,0,0.38],[786,541,20.4,0,0.42],[844,628,21.9,0,0.43],[737,425,19.8,0,0.37],[560,676,19.3,0,0.64],[665,543,20.6,0,0.43],[744,724,19.2,1,0.83],[623,744,22.6,0,0.95],[549,738,21.6,0,0.36],[670,716,18.6,0,0.75],[896,747,20.5,1,0.63],[589,657,18.5,0,0.66],[721,581,18.9,0,0.85],[887,776,18.3,4,0.6],[634,690,20.6,0,0.69],[710,230,18.9,0,0.78],[618,527,20.6,0,0.88],[777,704,21.1,0,0.69],[842,576,19.3,3,0.78],[821,695,22.5,3,0.75],[801,691,21.6,0,0.52],[557,559,21.2,0,0.45],[771,760,21.3,0,0.65],[832,519,21.5,1,0.94],[708,247,19.3,0,0.33],[785,440,20.5,4,0.67],[759,778,18.4,0,0.79],[603,560,21.1,0,0.91],[707,535,19.8,0,0.73],[631,602,19.5,0,0.46],[671,274,19.9,3,0.79],[745,307,20.4,4,0.46],[835,559,21.0,0,0.71],[583,587,21.3,0,0.47],[674,612,20.7,4,0.92],[603,677,22.5,2,0.71],[642,503,20.8,0,0.71],[583,685,22.9,3,0.87],[565,593,21.4,0,0.71],[694,510,19.7,1,0.85],[659,308,21.1,1,0.44],[635,537,19.8,0,0.94],[712,484,22.6,0,0.54],[708,316,21.4,0,0.8],[622,660,19.8,1,0.54],[729,346,22.6,4,0.89],[677,480,22.5,0,0.54],[665,506,19.9,0,0.67],[610,735,20.6,0,0.67],[705,297,18.4,0,0.78],[528,742,18.7,1,0.72],[644,437,20.6,1,0.56],[851,666,22.1,1,0.85],[810,667,20.1,0,0.78],[509,769,18.6,0,0.8],[834,613,18.5,0,0.44],[617,566,22.7,2,0.55],[705,587,23.0,0,0.45],[644,377,19.3,2,0.64],[870,636,20.7,0,0.8],[708,200,22.1,0,0.48],[623,726,20.1,3,0.36],[584,714,20.6,0,0.84],[692,473,19.8,1,0.37],[831,777,21.1,0,0.54],[744,520,19.0,1,0.51],[727,760,19.7,2,0.36],[588,528,20.1,0,0.72],[563,642,20.5,2,0.84],[589,625,22.5,0,0.53],[592,574,22.9,0,0.77],[716,436,19.6,3,0.53],[761,361,20.8,0,0.47],[789,463,20.9,2,0.42],[633,645,21.7,0,0.68],[540,638,18.7,4,0.69],[674,559,21.4,1,0.79],[680,586,19.6,0,0.77],[796,743,21.8,0,0.69],[669,575,21.5,0,0.46],[829,648,22.0,0,0.79],[486,762,19.5,0,0.34],[831,741,19.8,0,0.33],[827,573,20.4,0,0.49],[867,751,22.2,0,0.61],[763,388,19.0,0,0.42],[633,674,22.3,1,0.39],[709,277,19.3,2,0.36],[757,461,19.4,0,0.42],[772,555,22.6,0,0.42],[746,600,21.3,2,0.64],[688,431,21.9,2,0.45],[639,394,20.5,0,0.59],[599,700,19.6,0,0.5],[791,418,20.4,1,0.94],[693,368,18.2,0,0.88],[816,779,19.1,0,0.66],[685,737,22.2,0,0.81],[721,306,19.4,0,0.42],[678,447,21.6,0,0.53],[771,375,21.8,1,0.89],[707,692,20.0,0,0.33],[715,373,19.6,0,0.65],[731,361,21.6,1,0.4],[670,527,19.1,0,0.52],[611,418,21.2,0,0.83],[612,771,22.6,0,0.75],[856,649,19.2,0,0.36],[625,458,20.4,0,0.73],[604,536,21.5,0,0.76],[797,496,19.3,1,0.42],[719,505,21.9,0,0.7],[507,746,20.5,0,0.53],[548,772,19.1,1,0.45],[886,716,19.7,3,0.5],[618,590,19.6,0,0.63],[636,353,18.5,1,0.37],[658,702,19.3,1,0.51],[605,650,18.1,0,0.91],[736,534,22.7,4,0.33],[246,427,16.2,4,0.18],[198,580,17.6,0,0.27],[285,439,16.3,4,0.26],[281,464,17.6,4,0.19],[89,530,18.7,0,0.22],[270,433,16.7,0,0.22],[297,598,17.7,0,0.18],[55,527,16.6,4,0.19],[139,418,16.8,4,0.17],[64,414,19.6,4,0.24],[51,476,16.6,0,0.3],[162,407,17.4,4,0.19],[66,524,18.6,4,0.17],[102,465,17.0,4,0.22],[309,411,19.4,0,0.22],[236,461,16.1,4,0.18],[1005,235,18.8,0,0.29],[932,478,21.2,0,0.26],[1037,418,21.2,0,0.27],[1041,693,18.4,0,0.29],[988,561,19.0,0,0.28],[933,501,18.9,0,0.19],[984,539,21.2,0,0.19],[1023,396,19.1,0,0.28],[977,274,19.3,0,0.25],[717,898,20.8,0,0.08],[798,935,21.6,0,0.1],[604,897,24.0,1,0.05],[870,911,19.7,3,0.09],[786,1000,24.3,1,0.06],[629,925,20.1,0,0.14],[518,910,24.5,0,0.11],[590,976,22.8,0,0.1],[553,954,23.5,0,0.09],[785,1040,22.4,0,0.05],[611,1058,19.3,0,0.08],[830,895,23.4,0,0.12],[631,929,19.8,3,0.09],[555,929,23.7,0,0.06],[818,1038,19.4,2,0.11],[670,895,20.2,0,0.09],[588,979,19.4,0,0.12],[598,968,22.0,0,0.13],[662,944,21.2,0,0.05],[591,964,20.7,0,0.11],[612,1040,24.4,0,0.14],[861,892,24.7,3,0.1],[832,962,23.2,2,0.14],[550,872,20.1,0,0.11],[824,861,20.6,0,0.11],[827,1017,23.1,1,0.08],[702,945,21.5,1,0.09],[617,885,19.6,0,0.09],[717,1048,24.2,0,0.13],[607,929,21.9,0,0.09],[785,986,21.5,0,0.09]]
const TINTS = [[255, 186, 92], [255, 84, 58], [96, 220, 120], [104, 150, 255], [255, 232, 200]]
const BULBS = [[235, 172], [455, 147], [628, 219], [60, 202], [350, 56], [560, 57], [905, 127], [1010, 57], [34, 587], [775, 19]]
const sprites = {}
function softDisc(tint) {
  if (sprites[tint]) return sprites[tint]
  const s = document.createElement('canvas'); s.width = s.height = 96
  const c = s.getContext('2d'); const rgb = TINTS[tint].join()
  const g = c.createRadialGradient(48, 48, 0, 48, 48, 46)
  g.addColorStop(0, `rgba(${rgb},.50)`); g.addColorStop(0.74, `rgba(${rgb},.60)`); g.addColorStop(0.9, `rgba(${rgb},.95)`); g.addColorStop(0.965, `rgba(${rgb},.55)`); g.addColorStop(1, `rgba(${rgb},0)`)
  c.fillStyle = g; c.fillRect(0, 0, 96, 96); return (sprites[tint] = s)
}
function glint(c, x, y, r, power) {
  const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,214,150,${0.85 * power})`); g.addColorStop(0.25, `rgba(255,170,80,${0.3 * power})`); g.addColorStop(1, 'rgba(255,150,60,0)')
  c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2)
  c.fillStyle = `rgba(255,240,214,${power})`
  for (const [a, b] of [[r * 0.95, 1.5], [1.5, r * 0.95]]) { c.beginPath(); c.moveTo(x - a, y); c.quadraticCurveTo(x, y, x, y - b); c.quadraticCurveTo(x, y, x + a, y); c.quadraticCurveTo(x, y, x, y + b); c.quadraticCurveTo(x, y, x - a, y); c.fill() }
}
function drawSparkle(c, back, front, time = 0) {
  const t = 0.9 + time / 1000
  c.drawImage(back, 0, 0, 1080, 1350)
  c.save(); c.globalCompositeOperation = 'lighter'
  LIGHTS.forEach(([x, y, r, tint, power], i) => {
    const beat = 0.5 + 0.5 * Math.sin(t * (0.9 + (i % 7) * 0.23) + i * 2.4)
    c.globalAlpha = power * (0.45 + 0.55 * beat * beat); c.drawImage(softDisc(tint), x - r, y - r, r * 2, r * 2)
  })
  c.restore(); c.drawImage(front, 0, 0, 1080, 1350)
  c.save(); c.globalCompositeOperation = 'lighter'
  BULBS.forEach(([x, y], i) => { const beat = 0.5 + 0.5 * Math.sin(t * (1.1 + (i % 4) * 0.37) + i * 1.7); glint(c, x, y, 34 + 26 * beat, 0.35 + 0.6 * beat) })
  c.restore()
}

const DESIGNS = [
  {
    id: 'nye-eko', name: 'Eko Hotel roundabout', ground: '#120f14', text: '#ffffff', title: '#ffd873', picture: 'nye-eko.jpg',
    message: 'The lights are on in VI. Happy New Year, and may 2027 favour you well!',
    // The visitor's photo goes inside the glowing roundabout light.
    draw(c, photo) { drawPicture(c, this); if (photo) photoDisc(c, photo, 540, 530, 132, '#fff3d6', 8) },
  },
  {
    id: 'nye-bridge', name: 'Third Mainland Bridge', ground: '#0c0e1c', text: '#ffffff', title: '#ffd873', picture: 'nye-bridge.jpg',
    message: 'From Lagos with love. May your road be clear and your 2027 be bright.',
    draw(c, photo) { drawPicture(c, this); if (photo) printOf(c, photo, 232, 232, 0.95) },
  },
  {
    id: 'nye-bus', name: 'Yellow bus', ground: '#17100d', text: '#ffffff', title: '#ffd873', picture: 'nye-bus.jpg',
    message: 'Enter with joy! No change, no wahala. Next bus stop: 2027.',
    draw(c, photo) { drawPicture(c, this); if (photo) printOf(c, photo, 228, 205, 0.92) },
  },
  {
    id: 'nye-jollof', name: 'New Year jollof', ground: '#140b07', text: '#ffffff', title: '#ffd873', picture: 'nye-jollof.jpg',
    message: 'May your jollof be hot, your meat be plenty and your house be full of people you love.',
    draw(c, photo) { drawPicture(c, this); if (photo) printOf(c, photo, 540, 150, 0.72) },
  },
  {
    id: 'nye-coast', name: 'Beach countdown', ground: '#17131a', text: '#ffffff', title: '#ffd873', picture: 'nye-coast.jpg',
    message: 'Sea breeze, countdown lights and plenty of joy. Safe journey into 2027!',
    draw(c, photo) { drawPicture(c, this); if (photo) printOf(c, photo, 236, 214, 0.95) },
  },
  {
    id: 'nye-train', name: 'Blue Line at Marina', ground: '#100d18', text: '#ffffff', title: '#ffd873', picture: 'nye-train.jpg',
    message: 'Next stop: 2027! No go-slow, only joy, all the way from Marina to you.',
    draw(c, photo) { drawPicture(c, this); if (photo) printOf(c, photo, 520, 196, 0.9) },
  },
  {
    id: 'nye-theatre', name: 'National Theatre', ground: '#0c0a10', text: '#ffffff', title: '#ffd873', picture: 'nye-theatre.jpg',
    message: 'The lights are on and the music is playing. Happy New Year from Lagos!',
    draw(c, photo) { drawPicture(c, this); if (photo) printOf(c, photo, 540, 214, 1) },
  },
  {
    id: 'nye-tree', name: 'Naija pride', ground: '#07140c', text: '#ffffff', title: '#ffd873', picture: 'nye-tree.jpg',
    message: 'Green, white and green, and a bright 2027. We go make am!',
    draw(c, photo) { drawPicture(c, this); if (photo) printOf(c, photo, 742, 420, 0.95) },
  },
  {
    id: 'eko', name: 'Eko Hotel roundabout', ground: '#120f14', text: '#ffffff', title: '#ffd873', picture: 'eko.jpg',
    christmas: true, footer: 'Made by Kwickbox',
    message: 'The lights are on in VI. Enjoy the holidays, and here is to a big 2027!',
    // The visitor's photo goes inside the ring of lights.
    draw(c, photo) { drawPicture(c, this); if (photo) photoDisc(c, photo, 596, 436, 146, '#fff3d6', 8) },
  },
  {
    id: 'bridge', name: 'Lagos at night', ground: '#0c0e1c', text: '#ffffff', title: '#ffd873', picture: 'lagos.jpg',
    christmas: true, footer: 'Made by Kwickbox',
    message: 'From Lagos with love. May your Christmas be bright and your road be clear.',
    draw(c, photo) { drawPicture(c, this); if (photo) printOf(c, photo, 232, 232, 0.95) },
  },
  {
    id: 'bus', name: 'Yellow bus', ground: '#17100d', text: '#ffffff', title: '#ffd873', picture: 'danfo.jpg',
    christmas: true, footer: 'Made by Kwickbox',
    message: 'Enter with joy! No change, no wahala. Next bus stop: Christmas.',
    draw(c, photo) { drawPicture(c, this); if (photo) printOf(c, photo, 228, 205, 0.92) },
  },
  {
    id: 'jollof', name: 'Christmas rice', ground: '#140b07', text: '#ffffff', title: '#ffd873', picture: 'rice.jpg',
    christmas: true, footer: 'Made by Kwickbox',
    message: 'May your rice be hot, your meat be plenty and your house be full of people you love.',
    draw(c, photo) { drawPicture(c, this); if (photo) printOf(c, photo, 540, 150, 0.72) },
  },
  {
    id: 'coast', name: 'Coastal Road', ground: '#17131a', text: '#ffffff', title: '#ffd873', picture: 'coast.jpg',
    christmas: true, footer: 'Made by Kwickbox',
    message: 'Smooth road, sea breeze and plenty of joy. Safe journey into 2027!',
    draw(c, photo) { drawPicture(c, this); if (photo) printOf(c, photo, 236, 214, 0.95) },
  },
  {
    id: 'bauble', retired: true, outline: true, name: 'Big bauble', ground: '#ff6fae', text: INK, title: '#ffffff',
    christmas: true, footer: 'Made by Kwickbox',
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
    christmas: true, footer: 'Made by Kwickbox',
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
    christmas: true, footer: 'Made by Kwickbox',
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
    christmas: true, footer: 'Made by Kwickbox',
    message: 'The lights are on and the music is playing. Have a beautiful Christmas!',
    draw(c, photo) { drawPicture(c, this); if (photo) printOf(c, photo, 540, 214, 1) },
  },
  {
    id: 'tree', name: 'Christmas tree', ground: '#160d0d', text: '#ffffff', title: '#ffd873', picture: 'tree-back.jpg', moving: 'tree-front.webp',
    christmas: true, footer: 'Made by Kwickbox',
    message: 'May your Christmas sparkle, and may 2027 shine even brighter.',
    draw(c, photo, time) {
      drawPicture(c, this)
      const front = pictures[this.moving]
      if (front && pictures[this.picture]) drawSparkle(c, pictures[this.picture], front, time)
      if (photo) printOf(c, photo, 742, 520, 0.95)
    },
  },
  {
    id: 'star', retired: true, name: 'The first Christmas', ground: '#2a1d57', text: '#ffffff', title: '#ffe9a8',
    christmas: true, footer: 'Made by Kwickbox',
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

// Some cards use pictures. The page opens without waiting for them.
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

  c.font = '700 28px Bricolage'; c.fillStyle = design.text; c.fillText(design.footer || '2027  ·  Made by Kwickbox', W / 2, 1318)
}
