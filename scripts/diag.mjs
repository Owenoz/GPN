import puppeteer from 'puppeteer-core'
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox','--disable-dev-shm-usage','--hide-scrollbars'] })
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 900 })
const logs = []
page.on('console', m => logs.push(`${m.type()}: ${m.text()}`))
page.on('pageerror', e => logs.push('PAGEERROR: ' + e.message + '\n' + (e.stack||'').split('\n').slice(0,4).join('\n')))
page.on('requestfailed', r => logs.push('REQFAIL: ' + r.url() + ' ' + r.failure()?.errorText))
await page.goto('http://localhost:5173/', { waitUntil: 'networkidle2', timeout: 45000 }).catch(e => logs.push('GOTO: '+e.message))
await new Promise(r => setTimeout(r, 3000))
const info = await page.evaluate(() => ({
  rootChildren: document.getElementById('root')?.children.length,
  text: (document.body.innerText || '').slice(0, 300),
  imgs: document.images.length,
}))
console.log('INFO', JSON.stringify(info, null, 2))
console.log('LOGS\n' + logs.slice(0, 25).join('\n'))
await page.screenshot({ path: '/tmp/kombai-1000/312a8d/diag.png' })
await browser.close()
