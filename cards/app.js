const HOME = 'https://adeoyeridwan073-creator.github.io/My-portfolio/cards/'
// Counts visits and cards with GoatCounter, without cookies. Only the name of what happened is sent:
// never the names, the message, the photo or the link. Nothing is counted while the code is empty.
const COUNTER = 'kwickbox'
function count(name, visit) {
  if (!COUNTER) return
  // keepalive lets the count finish even when the tap opens another page.
  fetch(`https://${COUNTER}.goatcounter.com/count?${new URLSearchParams({ p: name, t: name, e: visit ? '0' : '1', rnd: Math.random().toString(36).slice(2) })}`, { mode: 'no-cors', keepalive: true, referrerPolicy: 'no-referrer' }).catch(() => {})
}
for (const link of document.querySelectorAll('a[href*="/My-portfolio/"]')) link.addEventListener('click', () => count('went-to-portfolio'))
const TITLES = ['Happy New Year', 'Cheers to 2027', 'Ayo ni o']
// What the card says until the visitor writes their own words. Each New Year card has its own.
const WORDS = {
  [TITLES[1]]: 'May 2027 bring you peace, good health and plenty of good news.',
  [TITLES[2]]: 'Ayo ni o! Joy, peace and plenty for you and your people.',
}
// How each greeting is written in a link, and in the WhatsApp message that carries it.
const MARKS = ['', 'cheers:', 'ayo:']
const HELLOS = ['Happy New Year', 'Cheers to 2027', 'Ayo ni o']
// Christmas links already sent keep the greeting they were written with.
const CHRISTMAS_TITLES = ['Merry Christmas', 'Happy New Year 2027', 'Season’s greetings']
const CHRISTMAS_MARKS = ['', 'new-year:', 'season:']
// New Christmas shares use their own marks, so an older unmarked link still opens as Merry Christmas.
const CHRISTMAS_SHARE_MARKS = ['hny:', 'toast:', 'joy:']
// Older holiday links used these marks. They still open, with the New Year greeting.
const OLD_MARKS = ['new-year:', 'season:']
// For a short time the New Year cards used the Christmas ids. cheers: and ayo: were only written then.
const NY_IDS = { eko: 'nye-eko', bridge: 'nye-bridge', bus: 'nye-bus', jollof: 'nye-jollof', coast: 'nye-coast', train: 'nye-train', theatre: 'nye-theatre', tree: 'nye-tree' }
const LIMITS = { to: 24, from: 24, message: 180 }
const $ = (id) => document.getElementById(id)

const card = { design: 'nye-eko', title: TITLES[0], to: '', from: '', message: DESIGNS[0].message }
let photo = null
let wroteOwn = false

const usualWords = (design, title) => WORDS[title] || DESIGNS.find((item) => item.id === design).message

// The card travels inside the link itself, in words people can read: cards/eko/#Tolu/Ade
// The message is only added when it is not the usual one for that card. Nothing is stored anywhere.
function linkFor(data) {
  const words = data.message.trim()
  const parts = [data.to, data.from, words === usualWords(data.design, data.title) ? null : words].map((part) => {
    if (part === null) return ''
    const text = part.trim()
    // Everything but letters, numbers and dashes is encoded, so WhatsApp keeps the whole link.
    return !text ? '-' : text === '-' ? '%2D' : encodeURIComponent(text).replace(/[!'()*._~]/g, (ch) => `%${ch.charCodeAt(0).toString(16).toUpperCase()}`).replace(/%20/g, '+')
  })
  if (!parts[2]) { parts.pop(); if (parts[1] === '-') { parts.pop(); if (parts[0] === '-') parts.pop() } }
  const design = DESIGNS.find((item) => item.id === data.design)
  const marks = design && design.christmas ? CHRISTMAS_SHARE_MARKS : MARKS
  const tail = marks[Math.max(TITLES.indexOf(data.title), 0)] + parts.join('/')
  return `${HOME}${data.design}/#${tail || 'card'}`
}
function readLink(text) {
  try {
    const cut = text.indexOf('/')
    let design = text.slice(0, cut); let rest = text.slice(cut + 1)
    if (cut < 0) return null
    if (NY_IDS[design] && (rest.startsWith('cheers:') || rest.startsWith('ayo:'))) design = NY_IDS[design]
    const item = DESIGNS.find((entry) => entry.id === design)
    if (!item) return null
    let title
    if (item.christmas) {
      const share = CHRISTMAS_SHARE_MARKS.findIndex((mark) => rest.startsWith(mark))
      if (share >= 0) {
        rest = rest.slice(CHRISTMAS_SHARE_MARKS[share].length)
        title = TITLES[share]
      } else {
        const mark = CHRISTMAS_MARKS.findIndex((mark) => mark && rest.startsWith(mark))
        if (mark > 0) rest = rest.slice(CHRISTMAS_MARKS[mark].length)
        title = CHRISTMAS_TITLES[Math.max(mark, 0)]
      }
    } else {
      const oldMark = OLD_MARKS.find((mark) => rest.startsWith(mark))
      if (oldMark) rest = rest.slice(oldMark.length)
      const mark = oldMark ? 0 : MARKS.findIndex((mark) => mark && rest.startsWith(mark))
      if (mark > 0) rest = rest.slice(MARKS[mark].length)
      title = TITLES[Math.max(mark, 0)]
    }
    if (rest === 'card') rest = ''
    const [to, from, message] = rest.split('/').map((part) => part === '-' ? '' : decodeURIComponent(part.replace(/\+/g, ' ')))
    return { design, title, to: (to || '').slice(0, LIMITS.to), from: (from || '').slice(0, LIMITS.from), message: message === undefined ? usualWords(design, title) : message.slice(0, LIMITS.message) }
  } catch { return null }
}
// Reads the older kind of link, so cards already sent still open.
function decode(text) {
  try {
    const bytes = Uint8Array.from(atob(text.replace(/-/g, '+').replace(/_/g, '/')), (ch) => ch.charCodeAt(0))
    const [design, title, to, message, from] = JSON.parse(new TextDecoder().decode(bytes))
    const item = DESIGNS.find((entry) => entry.id === design)
    if (!item) return null
    const saved = String(title || '')
    const fallback = item.christmas ? CHRISTMAS_TITLES[0] : TITLES[0]
    return { design, title: saved || fallback, to: String(to).slice(0, LIMITS.to), message: String(message).slice(0, LIMITS.message), from: String(from).slice(0, LIMITS.from) }
  } catch { return null }
}

function describe(data) {
  return `${data.title}. ${data.to ? `Dear ${data.to}, ` : ''}${data.message}${data.from ? ` Love, ${data.from}` : ''}`
}

// Plays a card that has something moving in it, for as long as it is the one on show.
let playing = 0
function show(canvas, data, picture) {
  cancelAnimationFrame(playing)
  drawCard(canvas, data, picture)
  const design = DESIGNS.find((item) => item.id === data.design)
  if (!design.moving || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const frame = (now) => { drawCard(canvas, data, picture, now - began); playing = requestAnimationFrame(frame) }
  playing = requestAnimationFrame(frame)
}
let began = 0

function refresh() {
  show($('card'), card, photo)
  $('card').setAttribute('aria-label', describe(card))
  $('send').href = `https://wa.me/?text=${encodeURIComponent(`${greet()}\n${linkFor(card)}`)}`
  $('link').hidden = true
  $('left').textContent = `${LIMITS.message - card.message.length} letters left`
  $('photo-note').hidden = !photo
  $('remove-photo').hidden = !photo
  $('photo-word').textContent = photo ? 'Change the photo' : 'Add a photo'
}

const chosen = () => DESIGNS.find((item) => item.id === card.design)
async function picture() {
  await loadCard(chosen()).catch(() => {})
  // Drawn afresh, so a card with something moving is saved standing still.
  const canvas = document.createElement('canvas'); canvas.width = 1080; canvas.height = 1350
  drawCard(canvas, card, photo)
  return new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.93))
}
function say(text) { $('status').textContent = text }
// Some apps, Snapchat and Instagram among them, open pages in their own small browser where the newer way to copy is blocked.
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true } catch {}
  const box = document.createElement('textarea'); box.value = text; box.readOnly = true; box.style.cssText = 'position:fixed;top:0;opacity:0'
  document.body.append(box); box.select(); box.setSelectionRange(0, text.length)
  let done = false
  try { done = document.execCommand('copy') } catch {}
  box.remove(); return done
}
const greet = () => `${HELLOS[TITLES.indexOf(card.title)]}${card.to.trim() ? `, ${card.to.trim()}` : ''}! I made you a card. Tap to open it:`

function suggestWords() {
  if (wroteOwn) return
  card.message = usualWords(card.design, card.title)
  $('message').value = card.message
}

function pickDesign(id) {
  card.design = id
  began = performance.now()
  suggestWords()
  loadCard(chosen()).then(() => { if (card.design === id) { began = performance.now(); refresh() } }, () => {})
  for (const button of document.querySelectorAll('[data-design]')) button.setAttribute('aria-pressed', button.dataset.design === id)
  refresh()
}

function startMaker() {
  // Retired cards stay out of the list, but cards already sent with them still open.
  $('designs').append(...DESIGNS.filter((design) => !design.retired).map((design) => {
    const button = document.createElement('button')
    button.type = 'button'; button.dataset.design = design.id
    const small = document.createElement('canvas'); small.width = 216; small.height = 270
    const paint = () => {
      const big = document.createElement('canvas'); big.width = 1080; big.height = 1350
      drawCard(big, { ...card, title: TITLES[0], to: '', from: '', design: design.id, message: '' }, null)
      const context = small.getContext('2d'); context.imageSmoothingQuality = 'high'; context.drawImage(big, 0, 0, 216, 270)
    }
    paint()
    if (design.picture) loadPicture(smallOf(design)).then(() => { paint(); if (card.design === design.id) refresh() }, () => {})
    const name = document.createElement('span'); name.textContent = design.name
    button.append(small, name); button.onclick = () => pickDesign(design.id)
    return button
  }))
  $('titles').append(...TITLES.map((title) => {
    const button = document.createElement('button')
    button.type = 'button'; button.textContent = title; button.setAttribute('aria-pressed', title === card.title)
    button.onclick = () => {
      card.title = title
      suggestWords()
      for (const other of $('titles').children) other.setAttribute('aria-pressed', other === button)
      refresh()
    }
    return button
  }))
  for (const key of ['to', 'from', 'message']) {
    $(key).maxLength = LIMITS[key]
    $(key).oninput = () => { card[key] = $(key).value; if (key === 'message') wroteOwn = true; refresh() }
  }
  $('photo').onchange = async () => {
    const file = $('photo').files[0]
    if (!file) return
    try {
      photo = await createImageBitmap(file, { imageOrientation: 'from-image' })
      say('Photo added. It stays on your phone until you share the picture.')
    } catch { say('That photo would not open. Try a JPG or PNG picture.') }
    $('photo').value = ''
    refresh()
  }
  $('remove-photo').onclick = () => { photo = null; say('Photo removed.'); refresh(); $('photo').focus() }

  $('send').onclick = () => count(`card-sent-${card.design}`)
  $('other').hidden = !navigator.share
  if (!navigator.share) $('copy').textContent = 'Copy the link for Snapchat'
  $('other').onclick = async () => {
    try { await navigator.share({ text: greet(), url: linkFor(card) }); count(`card-shared-${card.design}`) } catch (error) { if (error.name !== 'AbortError') say('That did not work here. Copy the link instead.') }
  }
  $('copy').onclick = async () => {
    const link = linkFor(card)
    count('link-copied')
    if (await copyText(link)) return say('Copied. Now paste it in Snapchat, Instagram, a text or anywhere.')
    $('link').value = link; $('link').hidden = false; $('link').focus(); $('link').select(); say('Press and hold the link above to copy it.')
  }
  const probe = new File([''], 'card.jpg', { type: 'image/jpeg' })
  const canShare = !!(navigator.canShare && navigator.canShare({ files: [probe] }))
  $('share').hidden = !canShare
  $('share').onclick = async () => {
    const file = new File([await picture()], 'new-year-card.jpg', { type: 'image/jpeg' })
    try { await navigator.share({ files: [file] }); count('picture-shared') } catch (error) { if (error.name !== 'AbortError') say('Sharing did not work here. Save the picture, then send it from your photos.') }
  }
  $('save').onclick = async () => {
    const link = document.createElement('a')
    link.href = URL.createObjectURL(await picture()); link.download = 'new-year-card.jpg'; link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 5000)
    count('picture-saved')
    say('Saved. Look in your downloads or photos.')
  }
  pickDesign(card.design)
}

function showReceived(data) {
  $('maker').hidden = true; $('intro').hidden = true; $('received').hidden = false; $('from-who').hidden = false
  document.title = data.from ? `${data.from} sent you a card` : 'You have a card'
  $('from-who').textContent = data.from ? `${data.from} sent you a card` : 'Someone sent you a card'
  $('for-who').textContent = data.to ? `For ${data.to}` : 'For you'
  const design = DESIGNS.find((item) => item.id === data.design)
  const again = () => { if ($('opened').hidden) drawCard($('received-card'), data, null); else show($('received-card'), data, null) }
  again()
  if (design.picture) { loadPicture(smallOf(design)).then(again, () => {}); loadCard(design).then(() => { began = performance.now(); again() }, () => {}) }
  $('received-card').setAttribute('aria-label', describe(data))
  $('tell').onclick = async () => {
    const told = (text) => { $('told').textContent = text }
    if (navigator.share) {
      try { await navigator.share({ text: 'Make a free New Year card and send it to someone:', url: HOME }); count('page-shared'); return } catch (error) { if (error.name === 'AbortError') return }
    }
    count('page-shared')
    told(await copyText(HOME) ? 'Link copied. Paste it anywhere.' : HOME)
  }
  $('envelope').onclick = () => {
    count('card-opened')
    $('envelope').classList.add('open'); $('envelope').disabled = true
    setTimeout(() => { $('envelope').hidden = true; $('opened').hidden = false; $('opened').focus(); began = performance.now(); show($('received-card'), data, null) }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 650)
  }
}

async function start() {
  // The card is a picture, so its lettering must be loaded before the first drawing.
  await Promise.all(['700 40px Oleo', '500 40px Bricolage', '700 40px Bricolage', '800 40px Bricolage'].map((font) => document.fonts.load(font)))
  const sky = $('flyer').getContext('2d'); sky.lineJoin = 'round'; sky.lineCap = 'round'; flyer(sky, 40, 40, 1.13)
  const received = location.hash.startsWith('#card-') ? decode(location.hash.slice(6)) : readLink(location.hash.slice(1))
  if (received) showReceived(received)
  else { startMaker(); count('/cards/', true) }
}
addEventListener('hashchange', () => location.reload())
start()
