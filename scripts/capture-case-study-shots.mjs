/**
 * Capture desktop/mobile screenshots and compose 1600x1000 cover WebPs.
 * Usage: node scripts/capture-case-study-shots.mjs
 */
import { chromium } from 'playwright'
import sharp from 'sharp'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')
const publicDir = path.join(root, 'public')

const targets = [
  {
    slug: 'hourcess',
    url: 'https://hourcess.vercel.app',
    brandBg: '#120a1f',
  },
  {
    slug: 'pencils-before-pixels',
    url: 'https://www.pencilsbeforepixels.org/',
    brandBg: '#1a1510',
  },
  {
    slug: 'dubdubai',
    url: 'https://www.dubdubai.com',
    brandBg: '#0b1220',
    waitForText: 'Property for Sale|AED',
  },
  {
    slug: 'onescreen',
    url: 'https://www.onescreensolutions.com/en/',
    brandBg: '#0a1628',
  },
  {
    slug: 'quizwiz',
    url: 'https://quizwiz2.onescreensolutions.com/',
    brandBg: '#0c1a2e',
    coverOnly: false,
  },
]

async function captureViewport(page, url, width, height, { waitForText } = {}) {
  await page.setViewportSize({ width, height })
  await page.goto(url, { waitUntil: 'networkidle', timeout: 120000 })
  if (waitForText) {
    try {
      await page.waitForFunction(
        (needle) => {
          const text = document.body?.innerText || ''
          const imgs = [...document.querySelectorAll('img')].filter(
            (img) => img.naturalWidth > 60 && img.complete
          )
          return imgs.length >= 3 && new RegExp(needle, 'i').test(text)
        },
        waitForText,
        { timeout: 45000 }
      )
    } catch {
      console.log(`  waitForText "${waitForText}" timed out for ${url}`)
    }
  }
  await page.waitForTimeout(2000)
  try {
    await page.evaluate(async () => {
      for (const y of [400, 900, 0]) {
        window.scrollTo(0, y)
        await new Promise((r) => setTimeout(r, 400))
      }
    })
  } catch {
    /* ignore */
  }
  await page.waitForTimeout(1000)
  const hero = await page.screenshot({ type: 'png', fullPage: false })
  const full = await page.screenshot({ type: 'png', fullPage: true })
  return { hero, full }
}

async function composeCover(desktopHero, mobileHero, brandBg, outPath) {
  const W = 1600
  const H = 1000
  const deskW = 980
  const deskH = 620
  const mobW = 280
  const mobH = 560

  const desktop = await sharp(desktopHero)
    .resize(deskW, deskH, { fit: 'cover', position: 'top' })
    .png()
    .toBuffer()
  const mobile = await sharp(mobileHero)
    .resize(mobW, mobH, { fit: 'cover', position: 'top' })
    .png()
    .toBuffer()

  const deskFrame = Buffer.from(
    `<svg width="${deskW + 24}" height="${deskH + 40}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" rx="16" fill="#111"/>
      <rect x="12" y="28" width="${deskW}" height="${deskH}" rx="4" fill="#000"/>
    </svg>`
  )
  const mobFrame = Buffer.from(
    `<svg width="${mobW + 20}" height="${mobH + 40}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" rx="28" fill="#111"/>
      <rect x="10" y="20" width="${mobW}" height="${mobH}" rx="8" fill="#000"/>
    </svg>`
  )

  const deskComposite = await sharp(deskFrame)
    .composite([{ input: desktop, left: 12, top: 28 }])
    .png()
    .toBuffer()
  const mobComposite = await sharp(mobFrame)
    .composite([{ input: mobile, left: 10, top: 20 }])
    .png()
    .toBuffer()

  await sharp({
    create: {
      width: W,
      height: H,
      channels: 3,
      background: brandBg,
    },
  })
    .composite([
      { input: deskComposite, left: 80, top: 160 },
      { input: mobComposite, left: 1180, top: 200 },
    ])
    .webp({ quality: 82 })
    .toFile(outPath)
}

async function writePlaceholder(slug, brandBg, label) {
  const dir = path.join(publicDir, slug)
  await mkdir(dir, { recursive: true })
  const svg = Buffer.from(
    `<svg width="1600" height="1000" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="${brandBg}"/>
      <text x="50%" y="48%" fill="#ffffff99" font-family="system-ui,sans-serif" font-size="42" text-anchor="middle">${label}</text>
      <text x="50%" y="56%" fill="#ffffff66" font-family="system-ui,sans-serif" font-size="22" text-anchor="middle">[TODO: Adnan to supply images]</text>
    </svg>`
  )
  await sharp(svg).webp({ quality: 80 }).toFile(path.join(dir, 'cover.webp'))
  for (const name of ['placeholder-audience', 'placeholder-privacy', 'placeholder-product']) {
    await sharp(svg)
      .resize(1200, 800)
      .webp({ quality: 80 })
      .toFile(path.join(dir, `${name}.webp`))
  }
}

async function processTarget(browser, target) {
  const dir = path.join(publicDir, target.slug)
  await mkdir(dir, { recursive: true })
  const page = await browser.newPage()
  console.log(`Capturing ${target.slug} → ${target.url}`)

  try {
    const opts = { waitForText: target.waitForText }
    const desktop = await captureViewport(page, target.url, 1440, 900, opts)
    const mobile = await captureViewport(page, target.url, 390, 844, opts)

    await composeCover(
      desktop.hero,
      mobile.hero,
      target.brandBg,
      path.join(dir, 'cover.webp')
    )

    await sharp(desktop.hero)
      .resize(1400, null, { withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(path.join(dir, 'detail-1.webp'))

    await sharp(desktop.full)
      .resize(1200, 1600, { fit: 'cover', position: 'top' })
      .webp({ quality: 78 })
      .toFile(path.join(dir, 'detail-2.webp'))

    await sharp(mobile.hero)
      .resize(780, 1400, { fit: 'cover', position: 'top' })
      .webp({ quality: 80 })
      .toFile(path.join(dir, 'detail-3.webp'))

    await writeFile(path.join(dir, 'desktop-full.png'), desktop.full)
    console.log(`✓ ${target.slug}`)
  } catch (err) {
    console.error(`✗ ${target.slug}:`, err.message)
    await writePlaceholder(target.slug, target.brandBg, target.slug)
  } finally {
    await page.close()
  }
}

async function main() {
  await writePlaceholder('moodia', '#0b1f1a', 'Moodia')

  const browser = await chromium.launch({ headless: true })
  for (const target of targets) {
    await processTarget(browser, target)
  }
  await browser.close()
  console.log('Done.')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
