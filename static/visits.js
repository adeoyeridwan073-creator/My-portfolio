// Counts visits and taps with GoatCounter, without cookies and without names.
// Only runs on the live website, so tests and copies are not counted.
(() => {
  if (location.hostname !== 'adeoyeridwan073-creator.github.io') return
  const count = (name, visit) => fetch(`https://kwickbox.goatcounter.com/count?${new URLSearchParams({ p: name, t: name, e: visit ? '0' : '1', rnd: Math.random().toString(36).slice(2) })}`, { mode: 'no-cors', keepalive: true, referrerPolicy: 'no-referrer' }).catch(() => {})
  const NAMES = [['My-portfolio/shop', 'work-shop-page'], ['My-portfolio/school', 'work-school'], ['My-portfolio/solar', 'work-solar'], ['oyealuminium', 'work-oye-aluminium'], ['roadrescue', 'work-roadrescue'], ['mailto:', 'contact-email'], ['wa.me', 'contact-whatsapp'], ['instagram', 'follow-instagram'], ['tiktok', 'follow-tiktok'], ['github.com', 'opened-github']]
  count('/portfolio/', true)
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]')
    const found = link && NAMES.find(([part]) => link.getAttribute('href').includes(part))
    if (found) count(found[1])
  })
})()
