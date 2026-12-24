// Solar Ajo Card: a demo with made-up shops. Nothing is saved and no money moves.
{
  const MONTHS = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov']
  const NOW = 5, TODAY = 24, MONTHLY = 72000, START = 188000, PLAN = 12
  // name, area, first month (0 = July), day of the month it is due, December paid on (0 = not yet)
  const shops = [
    ['Mama Tola Provisions', 'Ajah', 0, 18, 0], ['Emeka Phone Repairs', 'Ikeja', 0, 20, 0], ['Blessing Hair Studio', 'Lekki', 1, 22, 0], ['Sule Cold Drinks', 'Ikorodu', 2, 23, 0],
    ['Grace Tailoring', 'Sangotedo', 0, 27, 0], ['Kunle Barbers', 'Agege', 1, 28, 0], ['Ada Business Centre', 'Yaba', 0, 30, 0],
    ['Bisi Pharmacy', 'Ajah', 0, 20, 20], ['Uche Electronics', 'Ikeja', 3, 21, 21], ['Hope Bakery', 'Epe', 2, 19, 18], ['Tunde Laundry', 'Surulere', 0, 19, 19], ['Halima Fabrics', 'Mushin', 1, 15, 15],
    ['Joy Cosmetics', 'Lekki', 0, 12, 11], ['Segun Printing', 'Yaba', 2, 10, 10], ['Ngozi Restaurant', 'Festac', 0, 14, 14], ['Musa Meat Shop', 'Agege', 3, 16, 16], ['Tope Gadgets', 'Ikeja', 1, 8, 8], ['Amaka Kids Wear', 'Ajah', 0, 5, 5],
    ['Dele Barbing Salon', 'Ikorodu', 2, 9, 9], ['Rose Mini Mart', 'Sangotedo', 0, 11, 11], ['Yemi Frozen Foods', 'Epe', 1, 13, 12], ['Chika Shoes', 'Surulere', 3, 17, 17], ['Bola Stationery', 'Yaba', 0, 6, 6], ['Ify Snacks', 'Festac', 2, 7, 7],
  ].map(([name, area, from, due, dec]) => ({ name, area, from, due, fault: false, paid: [...Array.from({ length: NOW - from }, () => due), ...(dec ? [dec] : [])] }))

  const app = document.getElementById('app')
  const naira = (n) => '₦' + n.toLocaleString('en-NG')
  const esc = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
  const first = (s) => esc(s.name.startsWith('Mama ') ? s.name.split(' ').slice(0, 2).join(' ') : s.name.split(' ')[0])
  const settled = (s) => s.from + s.paid.length > NOW
  const late = (s) => (settled(s) ? 0 : Math.max(0, TODAY - s.due))
  const days = (n) => `${n} ${n === 1 ? 'day' : 'days'}`
  const nth = (n) => n + (n > 10 && n < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th')
  const stamp = (date, turn) => `<svg class="stamp" viewBox="0 0 100 100" role="img" aria-label="Paid ${date}"${turn === undefined ? '' : ` style="transform:rotate(${turn}deg)"`}><circle cx="50" cy="50" r="46" fill="none" stroke="#2b1a8c" stroke-width="5"/><circle cx="50" cy="50" r="37" fill="none" stroke="#2b1a8c" stroke-width="1.6"/><text x="50" y="49" font-weight="900" font-size="30">PAID</text><text x="50" y="70" font-weight="700" font-size="20">${date}</text></svg>`
  const TURN = [-7, 5, -3, 8, -5, 4]
  const back = (text) => `<button class="back" data-do="back"><svg viewBox="0 0 28 20" aria-hidden="true"><path d="M10 2L2 10l8 8M2 10h25"/></svg>${text}</button>`
  const foot = (text, act, more = '') => `<div class="foot">${more}<button class="main" data-do="${act}">${text}</button></div>`

  let at = { page: 'board' }, note = ''
  const box = (s, i) => {
    const month = MONTHS[s.from + i], day = s.paid[i]
    if (day) return `<div class="box"><span>${i + 1}</span>${stamp(`${day} ${month}`, TURN[i % 6])}</div>`
    const now = s.from + i === NOW, d = late(s)
    return now && d ? `<div class="box open"><span>${month}</span>${days(d)}<br>late</div>` : `<div class="box"><span>${month}</span>${now ? `due ${nth(s.due)}` : ''}</div>`
  }

  const pages = {
    board() {
      const done = shops.filter(settled).length, owing = shops.filter((s) => late(s)), list = [...shops].sort((a, b) => late(b) - late(a) || settled(a) - settled(b) || a.due - b.due)
      return `<div class="top"><b>Bright Power Solar</b><span>Sample shops, 24 December</span></div>
        <h1>${done} of ${shops.length} shops have paid December</h1>
        <p class="sum">${naira(done * MONTHLY)} is in. ${naira((shops.length - done) * MONTHLY)} is still to come.</p>${note}
        <table><thead><tr><th scope="col">Shop</th>${MONTHS.slice(0, NOW + 1).map((m) => `<th scope="col">${m}</th>`).join('')}</tr></thead><tbody>${list.map((s) => `<tr><td><button data-do="shop" data-id="${shops.indexOf(s)}">${esc(s.name)}${s.fault ? ' (fault)' : ''}</button></td>${MONTHS.slice(0, NOW + 1).map((m, i) => `<td>${i < s.from ? '' : i < s.from + s.paid.length ? '<span class="dot" role="img" aria-label="paid"></span>' : late(s) ? `<span class="tag late" aria-label="${days(late(s))} late">${days(late(s))}</span>` : `<span class="tag" aria-label="due on the ${nth(s.due)}">${nth(s.due)}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>
        <p class="idea">An idea by <a href="../">Kwickbox</a>. Shops get solar and pay for it small small, like ajo. This is a demo, so no money moves.</p>
        ${foot('Add a shop', 'add', owing.length ? `<button class="link" data-do="shop" data-id="${shops.indexOf(list[0])}">Open the shop that is most late</button>` : '')}`
    },
    shop(s) {
      const left = PLAN - s.paid.length
      return `${back('All shops')}<h1>${esc(s.name)}</h1><p class="sum" style="margin-bottom:0">${esc(s.area)}. 1 kW solar. ${naira(MONTHLY)} every month.</p>
        ${s.fault ? '<p class="note" style="margin:14px 0 0">The owner says the solar is not working. Go and fix it first.</p>' : ''}
        <div class="boxes">${Array.from({ length: PLAN }, (_, i) => box(s, i)).join('')}</div>
        <p class="money"><span>Paid <b>${naira(START + s.paid.length * MONTHLY)}</b></span><span>Left <b>${naira(left * MONTHLY)}</b></span></p>
        ${s.fault ? foot('It is fixed', 'fixed') : foot(settled(s) ? `See what ${first(s)} sees` : `Remind ${first(s)}`, 'owner')}`
    },
    owner(s) {
      const i = s.paid.length, m = s.from + i, d = late(s), ok = settled(s)
      const month = { Dec: 'December', Jan: 'January' }[MONTHS[m]]
      return `<div class="top"><b>Bright Power Solar</b><span>What the shop owner sees</span></div>${back('The shop')}
        <h1>${first(s)}, ${month} is ${ok ? 'next' : 'still open'}</h1>
        <div class="strip"><div class="box"><span>${MONTHS[m - 1]}</span>${i ? stamp(`${s.paid[i - 1]} ${MONTHS[m - 1]}`, -7) : ''}</div><div class="box${ok ? '' : ' open'}"><span>${MONTHS[m]}</span>${ok ? '' : naira(MONTHLY)}</div><div class="box"><span>${MONTHS[m + 1]}</span></div></div>
        <p style="font-size:18px">${ok ? `You have ${i} stamps and ${PLAN - i} boxes left. Nothing to pay today.` : `It ${d ? 'was' : 'is'} due on the ${nth(s.due)}. Pay today and we stamp it. After this, ${PLAN - i - 1} boxes are left.`}</p>
        ${ok ? foot('Back to all shops', 'home') : foot(`Pay ${naira(MONTHLY)}`, 'pay', '<button class="link" data-do="fault">My solar is not working</button>')}`
    },
    pay: () => `${back('My card')}<h1>${naira(MONTHLY)} for December</h1>
        <fieldset><legend>How do you want to pay?</legend>${[['Bank transfer', 'Get an account number'], ['Card', 'Use your bank card'], ['USSD', 'No data needed']].map(([a, b], i) => `<label><input type="radio" name="way"${i ? '' : ' checked'}><span><strong>${a}</strong>${b}</span></label>`).join('')}</fieldset>
        <p class="idea">This is a demo. Nothing leaves your account.</p>${foot('Pay now', 'paid')}`,
    paid: (s) => `<div class="paid">${stamp('24 Dec')}</div><h1>${s.paid.length} stamped, ${PLAN - s.paid.length}&nbsp;to&nbsp;go</h1><p class="sum">Thank you, ${first(s)}. January is due on the ${nth(s.due)}.</p>${foot('See all the shops', 'home')}`,
    add: () => `${back('All shops')}<h1>Add a shop</h1><form id="new"><label class="text">Shop name<input id="name" name="name" required maxlength="40" autocomplete="off"></label><label class="text">Area<input id="area" name="area" required maxlength="30" autocomplete="off"></label></form><p class="idea">The shop pays ${naira(START)} at the start, then ${naira(MONTHLY)} a month for 12 months.</p><div class="foot"><button class="main" form="new">Give them a card</button></div>`,
  }

  function show(page, id = at.id, keepNote) {
    at = { page, id }
    if (!keepNote) note = ''
    app.innerHTML = pages[page](shops[id])
    scrollTo(0, 0)
    app.focus({ preventScroll: true })
  }
  const say = (text) => { note = `<p class="note" role="status">${text}</p>` }
  const BACK = { shop: 'board', owner: 'shop', pay: 'owner', add: 'board' }
  app.addEventListener('click', (e) => {
    const b = e.target.closest('[data-do]')
    if (!b) return
    const s = shops[at.id], act = b.dataset.do
    if (act === 'back') show(BACK[at.page])
    else if (act === 'home') show('board')
    else if (act === 'shop') show('shop', Number(b.dataset.id))
    else if (act === 'paid') { s.paid.push(TODAY); show('paid') }
    else if (act === 'fault') { s.fault = true; say(`${esc(s.name)} says the solar is not working.`); show('board', undefined, true) }
    else if (act === 'fixed') { s.fault = false; show('shop') }
    else show(act)
  })
  app.addEventListener('submit', (e) => {
    e.preventDefault()
    const d = new FormData(e.target), name = d.get('name').trim(), area = d.get('area').trim()
    if (!name || !area) return
    shops.push({ name, area, from: NOW, due: 28, fault: false, paid: [] })
    say(`${esc(name)} has a new card.`)
    show('board', undefined, true)
  })
  show('board')
}
