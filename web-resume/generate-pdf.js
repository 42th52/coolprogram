const puppeteer = require('puppeteer-core')
const path = require('path')

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const HTML = 'file:///' + path.join(__dirname, 'cv-print.html').replace(/\\/g, '/')
const OUT = path.join(__dirname, 'jaegul-choo-cv.pdf')

;(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  })
  const page = await browser.newPage()

  await page.goto(HTML, { waitUntil: 'networkidle0', timeout: 30000 })

  await page.pdf({
    path: OUT,
    format: 'A4',
    printBackground: true,
    margin: { top: '0', right: '0', bottom: '0', left: '0' }
  })

  await browser.close()
  console.log('PDF 생성 완료:', OUT)
})()
