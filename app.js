'use strict'
const $ = (s, root = document) => root.querySelector(s)
const $$ = (s, root = document) => [...root.querySelectorAll(s)]
const root = document.documentElement
if (window.innerWidth > root.clientWidth) root.classList.add('classic-scroll')

const pages = window.vsedoPages
const siteUrl = (path) => (pages ? pages.url(path) : path)
const page = document.body.dataset.page
const format = (n) =>
  n.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' BYN'
const toast = $('.toast')
let toastTimer
function notify(message, href, label) {
  clearTimeout(toastTimer)
  toast.textContent = message
  if (href) {
    const link = document.createElement('a')
    link.href = siteUrl(href)
    link.textContent = label
    toast.append(link)
  }
  toast.hidden = false
  toastTimer = setTimeout(() => (toast.hidden = true), 3200)
}

function closeMenus() {
  clearTimeout(searchTimer)
  controller?.abort()
  $$('.popover').forEach((el) => (el.hidden = true))
  $$('[data-panel]').forEach((b) => b.setAttribute('aria-expanded', 'false'))
  document.body.classList.remove('menu-open', 'filter-open')
}
document.addEventListener('click', (e) => {
  const target = e.target
  const toggle = target.closest('[data-panel]')
  if (toggle) {
    const panel = document.getElementById(toggle.dataset.panel)
    const open = panel.hidden
    closeMenus()
    if (open) {
      panel.hidden = false
      $$('[data-panel="' + panel.id + '"]').forEach((b) => b.setAttribute('aria-expanded', 'true'))
      if (panel.id === 'catalog-menu') document.body.classList.add('menu-open')
    }
    return
  }
  if (target.closest('[data-close]')) {
    target.closest('dialog')?.close()
    closeMenus()
    return
  }
  if (!target.closest('.popover,.search,.filter-box')) closeMenus()
  if (target.closest('[data-filters]')) document.body.classList.add('filter-open')
  if (target.closest('[data-callback]')) {
    closeMenus()
    $('#callback').showModal()
  }
  if (target.closest('[data-zoom]')) {
    const img = $('#zoom img')
    img.src = img.dataset.src
    $('#zoom').showModal()
  }
  if (target.matches('dialog')) {
    const rect = target.getBoundingClientRect()
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom)
      target.close()
  }
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMenus()
})
$('.sort-row select')?.addEventListener('change', () => $('#filters-form').requestSubmit())
$('#filters-form')?.addEventListener('submit', (e) => {
  const fields = e.currentTarget.elements
  if (fields.min.value && fields.max.value && +fields.min.value > +fields.max.value) {
    const min = fields.min.value
    fields.min.value = fields.max.value
    fields.max.value = min
  }
})
const searchInput = $('.search input')
const suggest = $('#suggest')
let searchTimer, controller
function autocomplete() {
  closeMenus()
  searchTimer = setTimeout(async () => {
    try {
      let markup
      if (pages) {
        markup = pages.suggest(searchInput.value)
      } else {
        controller = new AbortController()
        const response = await fetch('/suggest?q=' + encodeURIComponent(searchInput.value), {
          signal: controller.signal,
        })
        if (!response.ok) return
        markup = await response.text()
      }
      if (document.activeElement !== searchInput) return
      // Оба варианта подсказок экранируют данные до вставки в шаблон.
      suggest.innerHTML = markup
      suggest.hidden = false
    } catch {
      suggest.hidden = true
    }
  }, 160)
}
searchInput.addEventListener('input', autocomplete)
searchInput.addEventListener('focus', autocomplete)
$('.search').addEventListener('focusout', (e) => {
  if (!e.currentTarget.contains(e.relatedTarget)) suggest.hidden = true
})
$('.search').addEventListener('keydown', (e) => {
  if (suggest.hidden || !['ArrowDown', 'ArrowUp'].includes(e.key)) return
  const links = [searchInput, ...$$('a', suggest)]
  e.preventDefault()
  links[
    (links.indexOf(document.activeElement) + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length
  ].focus()
})

// Строка города и поиск сворачиваются вместе. Логотип и сравнение остаются на месте.
const header = $('.site-header')
const serviceBar = $('.service-bar')
const searchBar = $('.head-main .search')
const phonePanel = $('#phones')
const mobile = matchMedia('(max-width: 720px)')
let scrollAnchor = window.scrollY

function syncHeader() {
  const y = Math.max(0, Math.min(window.scrollY, document.documentElement.scrollHeight - window.innerHeight))
  const delta = y - scrollAnchor
  if (document.querySelector('dialog[open]') || document.body.matches('.menu-open,.filter-open')) return
  header.classList.toggle('scrolled', mobile.matches && y > 0)
  if (mobile.matches && y > 0 && Math.abs(delta) < 5) return
  const compact = mobile.matches && y > 0 && delta > 0
  if (compact && (!phonePanel.hidden || !suggest.hidden || searchBar.contains(document.activeElement))) {
    closeMenus()
    if (searchBar.contains(document.activeElement)) document.activeElement.blur()
  }
  serviceBar.inert = compact
  searchBar.inert = compact
  header.classList.toggle('compact', compact)
  scrollAnchor = y
}

window.addEventListener('scroll', syncHeader, { passive: true })
mobile.addEventListener('change', () => {
  closeMenus()
  scrollAnchor = 0
  syncHeader()
})

function saveCookie(name, value, maxAge) {
  const secure = location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${name}=${encodeURIComponent(value)}; max-age=${maxAge}; path=${siteUrl('/')}; SameSite=Lax${secure}`
}

const picker = $('#city-picker')
const citySearch = $('.city-search input', picker)
const cityOptions = $$('[data-city]', picker)
const cityButtons = cityOptions.map((button) => ({
  button,
  value: normalizeCity(button.dataset.city),
}))
function normalizeCity(value) {
  return value
    .trim()
    .toLowerCase()
    .replaceAll('ё', 'е')
    .replace(/[-\s]+/g, ' ')
}
function filterCities() {
  const query = normalizeCity(citySearch.value)
  let matches = 0
  for (const { button, value } of cityButtons) {
    button.hidden = !value.includes(query)
    if (!button.hidden) matches++
  }
  $$('.city-label', picker).forEach((label) => (label.hidden = !!query))
  $('.city-empty', picker).hidden = matches > 0
  $('.city-scroll', picker).scrollTop = 0
}
function showCity(name) {
  const match = cityOptions.find((button) => button.dataset.city === name)
  if (!match) return
  $('.location span').textContent = name
  $('.city-selected strong').textContent = name
  for (const el of cityOptions) el.setAttribute('aria-pressed', String(el === match))
}
$('.location').addEventListener('click', () => {
  closeMenus()
  citySearch.value = ''
  picker.showModal()
  filterCities()
})
citySearch.addEventListener('input', filterCities)
picker.addEventListener('click', (e) => {
  const button = e.target.closest('[data-city]')
  if (!button) return
  const name = button.dataset.city
  saveCookie('city', name, 31536000)
  showCity(name)
  picker.close()
})
picker.addEventListener('keydown', (e) => {
  if (e.isComposing) return
  const visible = cityOptions.filter((el) => !el.hidden)
  if (e.key === 'Enter' && e.target === citySearch) {
    const value = normalizeCity(citySearch.value)
    const chosen = visible.find((el) => normalizeCity(el.dataset.city) === value) || (value && visible[0])
    if (chosen) chosen.click()
  }
  if (!['ArrowDown', 'ArrowUp'].includes(e.key)) return
  const controls = [citySearch, ...visible]
  const index = controls.indexOf(e.target)
  if (index < 0) return
  e.preventDefault()
  controls[(index + (e.key === 'ArrowDown' ? 1 : -1) + controls.length) % controls.length].focus()
})
function restoreCity() {
  const value = document.cookie.match(/(?:^|; *)city=([^;]+)/)?.[1]
  const stored = cityOptions.find((button) => encodeURIComponent(button.dataset.city) === value)
  if (stored) showCity(stored.dataset.city)
}
if (pages) restoreCity()
window.addEventListener('pageshow', (event) => {
  if (event.persisted) restoreCity()
})

const slides = $$('.slide')
if (slides.length) {
  let active = 0,
    startX = 0,
    startY = 0
  function moveTo(i) {
    active = (i + slides.length) % slides.length
    slides.forEach((s, j) => (s.hidden = j !== active))
    $$('[data-slide]').forEach((el, j) => el.setAttribute('aria-pressed', String(j === active)))
  }
  for (const b of $$('[data-next]')) b.onclick = () => moveTo(active + Number(b.dataset.next))
  for (const b of $$('[data-slide]')) b.onclick = () => moveTo(Number(b.dataset.slide))
  $('.banner').addEventListener(
    'touchstart',
    (e) => {
      startX = e.touches[0].clientX
      startY = e.touches[0].clientY
    },
    { passive: true },
  )
  $('.banner').addEventListener(
    'touchend',
    (e) => {
      const dx = e.changedTouches[0].clientX - startX,
        dy = e.changedTouches[0].clientY - startY
      if (Math.abs(dx) > Math.max(45, Math.abs(dy))) moveTo(active + (dx < 0 ? 1 : -1))
    },
    { passive: true },
  )
  function tick() {
    const remaining = 86399 - ((Math.floor(Date.now() / 1000) + 3 * 3600) % 86400)
    $('#clock').textContent = new Date(remaining * 1000).toISOString().slice(11, 19)
  }
  tick()
  setInterval(tick, 1000)
}
for (const rail of $$('.rail')) {
  const track = $('.card-rail', rail)
  const buttons = $$('[data-shift]', rail)
  function check() {
    const max = track.scrollWidth - track.clientWidth
    buttons[0].disabled = track.scrollLeft < 2
    buttons[1].disabled = track.scrollLeft > max - 2
    $('.rail-controls', rail).hidden = max < 2
  }
  for (const b of buttons)
    b.onclick = () => {
      const step = track.children[1].offsetLeft - track.children[0].offsetLeft
      track.scrollBy({
        left: Number(b.dataset.shift) * step * Math.max(1, Math.floor((track.clientWidth / step) * 0.7)),
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      })
    }
  track.addEventListener('scroll', check, { passive: true })
  new ResizeObserver(check).observe(track)
  check()
}

function readState() {
  let data
  try {
    data = JSON.parse(
      decodeURIComponent(
        document.cookie
          .split('; ')
          .find((x) => x.startsWith('selection='))
          ?.slice(10) || '{}',
      ),
    )
  } catch {
    data = {}
  }
  const ids = (a) => (Array.isArray(a) ? [...new Set(a.filter(Number.isSafeInteger))] : [])
  const cart = Object.fromEntries(
    Object.entries(data?.cart || {}).filter(
      ([id, n]) => /^\d+$/.test(id) && Number.isInteger(n) && n >= 1 && n <= 99,
    ),
  )
  return { cart, favorites: ids(data?.favorites), compare: ids(data?.compare) }
}
function persist(state) {
  saveCookie('selection', JSON.stringify(state), 2592000)
  renderState(state)
}
function renderState(state) {
  for (const el of $$('[data-count]')) {
    const key = el.dataset.count
    const total = key === 'cart' ? Object.values(state.cart).reduce((a, b) => a + b, 0) : state[key].length
    el.textContent = total
    el.hidden = !total
  }
  for (const b of $$('[data-toggle]'))
    b.setAttribute('aria-pressed', String(state[b.dataset.toggle].includes(Number(b.dataset.id))))
  for (const b of $$('[data-add]')) {
    const inCart = !!state.cart[b.dataset.add]
    b.setAttribute('aria-pressed', String(inCart))
    b.setAttribute('aria-label', inCart ? 'Перейти в корзину' : 'В корзину')
  }
}
window.addEventListener('pageshow', (e) => {
  if (e.persisted && ['cart', 'checkout', 'favorites', 'compare', 'profile'].includes(page))
    return location.reload()
  renderState(readState())
})
window.addEventListener('focus', () => renderState(readState()))
document.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-add],button[data-toggle],button[data-remove],button[data-qty]')
  if (!b) return
  const state = readState()
  const key = b.dataset.toggle
  if (key) {
    const id = Number(b.dataset.id)
    const adding = !state[key].includes(id)
    if (adding) state[key].unshift(id)
    else state[key] = state[key].filter((n) => n !== id)
    persist(state)
    if (!adding && page === key) return location.reload()
    if (adding)
      notify(key === 'compare' ? 'Добавлено к сравнению' : 'Добавлено в избранное', '/' + key, 'Посмотреть')
    else notify(key === 'compare' ? 'Убрано из сравнения' : 'Убрано из избранного')
    return
  }
  if (b.dataset.add) {
    if (state.cart[b.dataset.add]) return location.assign(siteUrl('/cart'))
    state.cart[b.dataset.add] = 1
    persist(state)
    notify('Товар в корзине', '/cart', 'Перейти')
    return
  }
  const line = b.closest('.cart-line')
  const id = line.dataset.id
  if (b.hasAttribute('data-remove')) {
    delete state.cart[id]
    line.remove()
  } else {
    const n = Math.max(1, Math.min(99, (state.cart[id] || 0) + Number(b.dataset.qty)))
    state.cart[id] = n
    $('.stepper span', line).textContent = n
    $('[data-qty="-1"]', line).disabled = n === 1
    $('[data-qty="1"]', line).disabled = n === 99
    $('.line-total', line).textContent = format((Number(line.dataset.price) * n) / 100)
  }
  persist(state)
  const lines = $$('.cart-line')
  if (!lines.length) return location.reload()
  $('#total').textContent = format(
    lines.reduce((sum, row) => sum + Number(row.dataset.price) * state.cart[row.dataset.id], 0) / 100,
  )
})
for (const el of $$('input[name=delivery]'))
  el.onchange = () => {
    const visible = el.value === 'delivery'
    $('#address').hidden = !visible
    $('#address input').required = visible
  }

// В статической версии проверяем поля только в браузере, без сборки FormData.
function validateDemoForm(form) {
  const fields = form.elements
  if (!/^\p{L}[\p{L}\p{M} '.’-]{1,79}$/u.test(fields.namedItem('name').value.trim()))
    throw Error('Укажите имя от 2 до 80 символов.')
  if (!/^(?:\+?375|80)?[1-9]\d{8}$/.test(fields.phone.value.replace(/[() -]/g, '')))
    throw Error('Введите белорусский номер телефона, например +375 (29) 123-45-67.')
  if (fields.delivery?.value === 'delivery' && fields.address.value.trim().length < 5)
    throw Error('Укажите адрес доставки от 5 до 250 символов.')
}

// В хранилище попадают только номер заказа, коды товаров, количества и цены в копейках.
const historyKey = 'vsedo:orders:' + siteUrl('/')
function demoHistory() {
  let records
  try {
    records = JSON.parse(localStorage.getItem(historyKey))
  } catch {
    return []
  }
  if (!Array.isArray(records)) return []
  const orders = []
  for (const record of records.slice(0, 20)) {
    if (!Number.isSafeInteger(record?.id) || record.id < 1 || !Array.isArray(record.items)) continue
    if (!record.items.length || record.items.length > 100) continue
    const items = []
    let total = 0
    for (const row of record.items) {
      if (!pages.items.some((p) => p.id === row?.id)) break
      const { id, qty, price } = row
      if (!Number.isInteger(qty) || qty < 1 || qty > 99 || !Number.isSafeInteger(price) || price < 1) break
      total += price * qty
      items.push({ id, qty, price })
    }
    if (items.length === record.items.length && Number.isSafeInteger(total))
      orders.push({ id: record.id, items })
  }
  return orders
}
function saveDemoOrder(lines) {
  if (!lines.length || lines.length > 100 || new Set(lines.map((line) => line.id)).size !== lines.length)
    throw Error('Проверьте состав корзины.')
  const items = lines.map(({ id, qty }) => {
    const product = pages.items.find((p) => p.id === id)
    const price = Math.round(product?.price * 100)
    if (!product?.available || !Number.isSafeInteger(price) || price < 1)
      throw Error('Товар недоступен. Обновите корзину.')
    return { id, qty, price }
  })
  const id = 10000000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 90000000)
  try {
    localStorage.setItem(historyKey, JSON.stringify([{ id, items }, ...demoHistory().slice(0, 19)]))
  } catch {
    throw Error('Не удалось сохранить заказ в браузере. Проверьте настройки хранения данных.')
  }
  return id
}
async function submitRequest(form, requestId, items) {
  if (pages) {
    validateDemoForm(form)
    return items ? saveDemoOrder(items) : null
  }
  const data = Object.fromEntries(new FormData(form))
  data.requestId = requestId
  if (items) data.items = items
  const res = await fetch('/api/' + form.dataset.request, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  const answer = await res.json()
  if (!res.ok || !answer.ok) throw Error(answer.error || 'Не удалось сохранить заявку.')
  return answer.id
}
for (const form of $$('[data-request]')) {
  let requestId
  form.addEventListener('input', () => {
    requestId = null
  })
  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    const alert = $('[role=alert]', form)
    const submit = $('button', form)
    submit.disabled = true
    alert.hidden = true
    try {
      if (!pages) requestId ??= crypto.randomUUID()
      let items
      if (form.dataset.request === 'orders') {
        items = $$('.checkout-item').map((el) => ({
          id: Number(el.dataset.id),
          qty: Number(el.dataset.n),
        }))
        const { cart } = readState()
        if (Object.keys(cart).length !== items.length || items.some(({ id, qty }) => cart[id] !== qty))
          throw Error('Корзина изменилась. Обновите страницу для проверки заказа.')
      }
      const id = await submitRequest(form, requestId, items)
      requestId = null
      form.reset()
      if (items) {
        const state = readState()
        state.cart = {}
        persist(state)
        $('#checkout-layout').hidden = true
        $('#receipt h2').textContent = 'Пробный заказ № ' + id
        $('#receipt').hidden = false
        window.scrollTo(0, 0)
      } else {
        $('#callback').close()
        notify(pages ? 'Пробная заявка принята. Данные не сохранены.' : 'Заявка сохранена локально')
      }
    } catch (err) {
      alert.textContent =
        err instanceof TypeError || err instanceof SyntaxError
          ? 'Ошибка соединения. Повторите попытку.'
          : err.message
      alert.hidden = false
      alert.scrollIntoView({ block: 'nearest' })
    } finally {
      submit.disabled = false
    }
  })
}
async function orderHistory() {
  if (pages)
    return demoHistory().map(({ id, items }) => ({
      id,
      items: items.map((item) => ({
        ...item,
        name: pages.items.find((p) => p.id === item.id).name,
      })),
      total: items.reduce((sum, item) => sum + item.price * item.qty, 0) / 100,
    }))
  const res = await fetch('/api/orders')
  if (!res.ok) throw Error()
  return (await res.json()).orders
}
async function loadOrders() {
  const target = $('#orders')
  try {
    const orders = await orderHistory()
    if (orders.length) target.replaceChildren()
    for (const order of orders) {
      const section = document.createElement('section')
      section.className = 'order stack'
      function add(type, text) {
        const el = document.createElement(type)
        el.textContent = text
        section.append(el)
        return el
      }
      add('h3', 'Заказ № ' + order.id)
      add('p', pages ? 'Сохранён в этом браузере' : new Date(order.createdAt).toLocaleDateString('ru-RU') + ' · Сохранён локально')
      for (const row of order.items)
        add('a', row.name + ' × ' + row.qty).href = siteUrl('/product/' + row.id)
      add('strong', 'Итого ' + format(order.total))
      target.append(section)
    }
  } catch {
    target.textContent = 'Не удалось загрузить заказы. Попробуйте обновить страницу.'
  }
}
if (page === 'profile') loadOrders()
