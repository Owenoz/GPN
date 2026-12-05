import puppeteer from 'puppeteer-core'
import fs from 'node:fs'

const URL = 'http://localhost:5173/'
const OUT = '/tmp/kombai-1000/312a8d/shots'
fs.mkdirSync(OUT, { recursive: true })

const report = { consoleErrors: [], checks: {} }

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  protocolTimeout: 180000,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--force-device-scale-factor=1', '--hide-scrollbars'],
})

const wait = (ms) => new Promise((r) => setTimeout(r, ms))

async function openPage(width, height, theme = 'light') {
  const page = await browser.newPage()
  await page.setViewport({ width, height, deviceScaleFactor: 1 })
  await page.evaluateOnNewDocument((t) => {
    try {
      localStorage.setItem('gpn-theme', t)
    } catch {
      /* ignore */
    }
  }, theme)
  page.on('console', (msg) => {
    if (msg.type() === 'error') report.consoleErrors.push(msg.text())
  })
  page.on('pageerror', (err) => report.consoleErrors.push(`PAGEERROR ${err.message}`))
  await page.goto(URL, { waitUntil: 'networkidle2', timeout: 60000 })
  await page.evaluate(() => document.fonts?.ready)
  await wait(1200)
  return page
}

async function sweep(page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.65)
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 130))
    }
    window.scrollTo(0, 0)
    await new Promise((r) => setTimeout(r, 1200))
  })
}

async function loadVisibleImages(page) {
  await page.evaluate(async () => {
    const inView = [...document.images].filter((img) => {
      const rect = img.getBoundingClientRect()
      return rect.bottom > -240 && rect.top < window.innerHeight + 240
    })
    await Promise.race([
      Promise.all(inView.map((img) => (img.decode ? img.decode().catch(() => {}) : null))),
      new Promise((resolve) => setTimeout(resolve, 3500)),
    ])
  })
  await wait(700)
}

async function shot(page, name) {
  await loadVisibleImages(page)
  await page.screenshot({ path: `${OUT}/${name}.png` })
}

async function scrollTo(page, id, extra = 0) {
  await page.evaluate(
    (target, offset) => {
      const el = document.getElementById(target)
      if (!el) return
      const y = el.getBoundingClientRect().top + window.scrollY - 80 + offset
      window.scrollTo({ top: Math.max(0, y), behavior: 'instant' })
    },
    id,
    extra,
  )
  await wait(1400)
}

// ---------- light desktop ----------
const page = await openPage(1440, 900, 'light')
await sweep(page)

report.checks.desktop = await page.evaluate(() => ({
  scrollHeight: document.body.scrollHeight,
  scrollWidth: document.documentElement.scrollWidth,
  innerWidth: window.innerWidth,
  theme: document.documentElement.dataset.theme,
  headingTexts: [...document.querySelectorAll('h1, h2')].map((h) => h.innerText.replace(/\s+/g, ' ').trim()),
  clippedHeadings: [...document.querySelectorAll('h1, h2')].filter((h) => {
    const style = getComputedStyle(h)
    return style.visibility === 'hidden' || style.opacity === '0'
  }).length,
  wrappedMaskLines: [...document.querySelectorAll('.mask-line > span')].filter((span) => {
    const style = getComputedStyle(span)
    const lineHeight = parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.1
    return span.getBoundingClientRect().height > lineHeight * 1.45
  }).map((span) => span.textContent.trim()),
  brokenImages: [...document.images]
    .filter((img) => img.complete && img.naturalWidth === 0)
    .map((img) => img.currentSrc || img.src),
  unlabeledButtons: [...document.querySelectorAll('button')].filter(
    (b) => !b.textContent.trim() && !b.getAttribute('aria-label'),
  ).length,
  deadLinks: [...document.querySelectorAll('a[href="#"]')].length,
}))

await shot(page, '01-hero')
await scrollTo(page, 'about')
await shot(page, '02-about')
await scrollTo(page, 'founder')
await shot(page, '03-founder')
await scrollTo(page, 'girl-power')
await shot(page, '04-girlpower')
await scrollTo(page, 'programs')
await shot(page, '05-programs')
await scrollTo(page, 'programs', 620)
await shot(page, '05b-programs-lower')
await scrollTo(page, 'impact')
await shot(page, '06-impact')
await scrollTo(page, 'gallery')
await shot(page, '07-gallery')
await scrollTo(page, 'events')
await shot(page, '08-events')
await scrollTo(page, 'contact')
await shot(page, '09-join')
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
await wait(1200)
await shot(page, '10-footer')

// lightbox
await scrollTo(page, 'gallery')
await page.evaluate(() => document.querySelector('.shot')?.click())
await wait(900)
await shot(page, '11-lightbox')
report.checks.lightboxOpen = await page.evaluate(() => Boolean(document.querySelector('.lightbox')))
await page.keyboard.press('ArrowRight')
await wait(500)
report.checks.lightboxCounter = await page.evaluate(
  () => document.querySelector('.lightbox figcaption span:last-child')?.textContent,
)
await page.keyboard.press('Escape')
await wait(400)

// region card + form validation
await page.evaluate(() => window.scrollTo(0, 0))
await wait(400)
await page.evaluate(() => document.querySelector('.fold-grip')?.click())
await wait(800)
await shot(page, '12-region-card')

await scrollTo(page, 'contact')
await page.evaluate(() => document.querySelectorAll('.way')[2]?.click())
await wait(500)
report.checks.waySelection = await page.evaluate(() => ({
  pressed: document.querySelector('.way[aria-pressed="true"]')?.textContent.trim().slice(0, 40),
  intent: document.querySelector('#f-intent')?.value,
}))

await page.evaluate(() => document.querySelector('.submit')?.click())
await wait(500)
report.checks.formErrors = await page.evaluate(() =>
  [...document.querySelectorAll('.field-error')].map((el) => el.textContent),
)
await shot(page, '09b-form-errors')

// events filter
await scrollTo(page, 'events')
await page.evaluate(() => [...document.querySelectorAll('.filter')].find((b) => b.textContent === 'Workshops')?.click())
await wait(700)
report.checks.filteredEvents = await page.evaluate(
  () => document.querySelectorAll('.ev-row').length,
)
await shot(page, '08b-events-filtered')

// ---------- dark desktop ----------
const dark = await openPage(1440, 900, 'dark')
report.checks.darkTheme = await dark.evaluate(() => document.documentElement.dataset.theme)
await shot(dark, '13-hero-dark')
await scrollTo(dark, 'about')
await shot(dark, '14-about-dark')
await scrollTo(dark, 'programs')
await shot(dark, '15-programs-dark')
await scrollTo(dark, 'gallery')
await shot(dark, '16-gallery-dark')
await scrollTo(dark, 'contact')
await shot(dark, '17-join-dark')

// ---------- mobile ----------
const mobile = await openPage(390, 844, 'light')
report.checks.mobile = await mobile.evaluate(() => ({
  scrollWidth: document.documentElement.scrollWidth,
  innerWidth: window.innerWidth,
  heroTitle: document.querySelector('.hero-title')?.innerText.replace(/\s+/g, ' '),
  clippedHeadings: [...document.querySelectorAll('h1, h2')].filter((h) => {
    const r = h.getBoundingClientRect()
    return r.width === 0 || r.height === 0
  }).length,
}))
await shot(mobile, '20-mobile-hero')
await mobile.evaluate(() => document.querySelector('.nav-burger')?.click())
await wait(700)
await shot(mobile, '21-mobile-menu')
await mobile.keyboard.press('Escape')
await wait(400)
for (const [id, name, extra] of [
  ['about', '22-mobile-about', 40],
  ['founder', '23-mobile-founder', 40],
  ['girl-power', '24-mobile-girlpower', 40],
  ['programs', '25-mobile-programs', 40],
  ['programs', '25b-mobile-programs-lower', 700],
  ['impact', '26-mobile-impact', 40],
  ['gallery', '27-mobile-gallery', 40],
  ['contact', '28-mobile-join', 40],
]) {
  await scrollTo(mobile, id, extra)
  await shot(mobile, name)
}
report.checks.mobileHeight = await mobile.evaluate(() => document.body.scrollHeight)

// ---------- tablet ----------
const tablet = await openPage(768, 1024, 'light')
await shot(tablet, '30-tablet-hero')
await scrollTo(tablet, 'programs')
await shot(tablet, '31-tablet-programs')
await scrollTo(tablet, 'impact')
await shot(tablet, '32-tablet-impact')

fs.writeFileSync('/tmp/kombai-1000/312a8d/report.json', JSON.stringify(report, null, 2))
console.log(JSON.stringify(report, null, 2))
await browser.close()
