import { test, expect } from '@playwright/test'
import type { Page } from '@playwright/test'

function collectErrors(page: Page): string[] {
  const errors: string[] = []
  page.on('pageerror', (err) => errors.push(String(err)))
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  return errors
}

// Fonts and demo embeds come from other sites; answer them with a blank page so
// their network chatter stays out of these runs.
test.beforeEach(async ({ page }) => {
  await page.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (route) =>
    route.fulfill({
      status: 200,
      contentType: route.request().resourceType() === 'stylesheet' ? 'text/css' : 'text/html',
      body: '',
    }),
  )
})

test('home shows every section, and the collage folds and unfolds', async ({ page }) => {
  const errors = collectErrors(page)

  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1, name: 'Chloe Houvardas' })).toBeVisible()
  for (const name of ['Projects', 'Where I’ve perched', 'More about me', 'Skills', 'Come say hello']) {
    await expect(page.getByRole('heading', { level: 2, name })).toBeVisible()
  }

  // No button: the collage folds as you scroll away and opens as you return.
  const stage = page.locator('.portfolio-stage')
  await expect(page.getByRole('button', { name: /fold it/i })).toHaveCount(0)
  await expect(stage).toHaveAttribute('data-folded', 'false')
  await page.evaluate(() => window.scrollTo({ top: innerHeight * 1.5, behavior: 'instant' }))
  await expect(stage).toHaveAttribute('data-folded', 'true')
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await expect(stage).toHaveAttribute('data-folded', 'false')

  expect(errors).toEqual([])
})

test('section links scroll to their section', async ({ page }) => {
  await page.goto('/')
  const nav = page.getByRole('navigation', { name: 'Sections' })
  for (const [label, id] of [
    ['Contact', 'contact'],
    ['Skills', 'skills'],
    ['Experience', 'experience'],
    ['Projects', 'projects'],
  ]) {
    await nav.getByRole('link', { name: label }).press('Enter')
    await expect(page).toHaveURL(new RegExp(`#${id}$`))
    await expect(page.locator(`#${id}`)).toBeInViewport()
  }
})

test('a project opens from the keyboard and closes three ways', async ({ page }) => {
  const errors = collectErrors(page)

  await page.goto('/')
  const prism = page.getByRole('button', { name: 'Prism' })
  const dialog = page.getByRole('dialog', { name: 'Prism' })

  await prism.press('Enter')
  await expect(dialog).toBeVisible()
  await expect(dialog.getByText('eight kinds of misinformation')).toBeVisible()
  await expect(dialog.locator('iframe[title="Prism demo video"]')).toHaveCount(1)
  await expect(dialog.getByRole('link', { name: 'Devpost' })).toHaveAttribute(
    'href',
    'https://devpost.com/software/prism-5j2tda',
  )

  // Closing unmounts the demo and hands focus back to the card.
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(prism).toBeFocused()

  // The cards drift, so skip Playwright's wait for them to hold still.
  await prism.click({ force: true })
  await dialog.getByRole('button', { name: 'Close' }).click()
  await expect(dialog).toHaveCount(0)
  // Hidden is not gone: wait for the close event to unmount it before reopening.
  await expect(page.locator('dialog.portfolio-dialog--project')).toHaveCount(0)

  await prism.click({ force: true })
  await expect(dialog).toBeVisible()
  await page.mouse.click(5, 5)
  await expect(dialog).toHaveCount(0)

  expect(errors).toEqual([])
})

test('every project is out, and each one drifts', async ({ page }) => {
  await page.goto('/')
  const cards = page.locator('.portfolio-project')
  await expect(cards).toHaveCount(13)
  await expect(cards.first()).toContainText('Paper Cuts')
  await expect(cards.last()).toContainText('Bias Buddy')
  await expect(page.getByRole('button', { name: /more projects/ })).toHaveCount(0)

  const float = cards.nth(2).locator('.portfolio-project-float')
  await cards.nth(2).evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }))
  await expect(float).toHaveCSS('animation-name', 'portfolio-drift')
  const before = await float.evaluate((el) => getComputedStyle(el).transform)
  await page.waitForTimeout(600)
  const after = await float.evaluate((el) => getComputedStyle(el).transform)
  expect(after).not.toBe(before)
})

test('every job has a logo, a term and a year', async ({ page }) => {
  await page.goto('/')
  const jobs = page.locator('.portfolio-jobs li')
  await expect(jobs).toHaveCount(5)
  await expect(jobs.locator('.portfolio-logo--leaf')).toHaveCount(0)
  for (const [i, text] of [
    'Winter 2027',
    'Fall 2026',
    'Summer 2026',
    'Summer 2025',
    'Summer 2024',
  ].entries()) {
    await expect(jobs.nth(i)).toContainText(text)
  }
})

test('more about me lists everything without a click', async ({ page }) => {
  await page.goto('/')
  const more = page.getByRole('region', { name: 'More about me' })
  for (const name of ['Education', 'Earlier jobs', 'Clubs', 'Articles I’m in']) {
    await expect(more.getByRole('heading', { name })).toBeVisible()
  }
  await expect(more.locator('.portfolio-entries li')).toHaveCount(9)
  await expect(more.getByRole('list', { name: 'Fun facts' }).getByRole('listitem')).toHaveCount(4)

  const articles = more.locator('.portfolio-clippings').getByRole('link')
  await expect(articles).toHaveCount(5)
  await expect(articles.first()).toHaveAttribute('href', /queensjournal\.ca/)
})

test('the email dialog copies the address', async ({ page, context, browserName }) => {
  test.skip(browserName !== 'chromium', 'Only Chromium lets a test read the clipboard')
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/')
  await page.getByRole('button', { name: 'Email' }).click()
  const dialog = page.getByRole('dialog', { name: 'Email' })
  await dialog.getByRole('button', { name: 'Copy address' }).click()
  await expect(dialog.getByRole('button', { name: 'Copied!' })).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('work@chloehouvardas.com')
})

const VIEWPORTS = [
  [320, 568],
  [375, 667],
  [390, 844],
  [768, 1024],
  [1024, 768],
  [1280, 800],
  [1512, 860],
  [1920, 1080],
] as const

/** Scrolls top to bottom so every lazy image loads, then waits for them. */
async function loadEverything(page: Page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y < height; y += 400) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y)
  }
  await page.waitForFunction(() =>
    [...document.images].every((img) => img.complete || img.loading === 'lazy'),
  )
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
}

for (const [width, height] of VIEWPORTS) {
  test.describe(`at ${width}×${height}`, () => {
    test.use({ viewport: { width, height }, contextOptions: { reducedMotion: 'reduce' } })

    test('nothing spills sideways', async ({ page }) => {
      await page.goto('/')
      const spill = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      )
      expect(spill).toBe(0)
    })

    // Samples points across every line of text and asks the browser what is
    // painted on top there. Art, or another block of text, means it's covered.
    test('no text is covered by art or other text', async ({ page }) => {
      await page.goto('/')
      await loadEverything(page)
      const covered = await page.evaluate(() => {
        const unblock = document.createElement('style')
        unblock.textContent = '* { pointer-events: auto !important; }'
        document.head.append(unblock)

        const paints = (el: Element) => {
          if (el.matches('img, svg, iframe, video, canvas')) return true
          const bg = getComputedStyle(el).backgroundColor
          if (bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') return !el.matches('html, body, .portfolio-page')
          return [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim())
        }

        const problems: string[] = []
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
          const text = node.textContent!.trim()
          const owner = node.parentElement!
          if (!text || owner.closest('[aria-hidden="true"], dialog, .sr-only, script, style')) continue
          const range = document.createRange()
          range.selectNodeContents(node)
          owner.scrollIntoView({ block: 'center', behavior: 'instant' })
          for (const r of range.getClientRects()) {
            if (r.width < 2 || r.height < 2) continue
            const y = r.top + r.height / 2
            for (const x of [r.left + 3, r.left + r.width / 2, r.right - 3]) {
              if (y < 0 || y > innerHeight || x < 0 || x > innerWidth) continue
              const hit = document.elementFromPoint(x, y)
              if (!hit || owner.contains(hit) || hit.contains(owner)) continue
              const card = owner.closest('.portfolio-project')
              if (card && card.contains(hit)) continue
              if (paints(hit)) {
                problems.push(`“${text.slice(0, 24)}” under ${hit.tagName.toLowerCase()}.${hit.className}`)
                break
              }
            }
          }
        }
        unblock.remove()
        return [...new Set(problems)]
      })
      expect(covered).toEqual([])
    })

    test('the cardinal is whole and clear of the contact links', async ({ page }) => {
      await page.goto('/')
      await loadEverything(page)
      const bird = page.locator('.portfolio-pile-bird')
      await bird.scrollIntoViewIfNeeded()
      const { birdBox, pileBox, links, birdOnTop } = await page.evaluate(() => {
        const box = (el: Element) => el.getBoundingClientRect().toJSON() as DOMRect
        const b = document.querySelector('.portfolio-pile-bird')!
        const r = b.getBoundingClientRect()
        const unblock = document.createElement('style')
        unblock.textContent = '* { pointer-events: auto !important; }'
        document.head.append(unblock)
        // The bird's chest, head and tail should be the topmost thing painted.
        const onTop = [
          [0.6, 0.35],
          [0.45, 0.55],
          [0.3, 0.75],
        ].every(([fx, fy]) => b.contains(document.elementFromPoint(r.left + r.width * fx, r.top + r.height * fy)))
        unblock.remove()
        return {
          birdBox: box(b),
          pileBox: box(document.querySelector('.portfolio-pile')!),
          // The text itself, not the full-width block it sits in.
          links: [...document.querySelectorAll('#contact h2, #contact li > *')].map((el) => {
            const range = document.createRange()
            range.selectNodeContents(el)
            return range.getBoundingClientRect().toJSON() as DOMRect
          }),
          birdOnTop: onTop,
        }
      })
      expect(birdOnTop).toBe(true)
      // Inside the pile, so it is never clipped.
      expect(birdBox.top).toBeGreaterThanOrEqual(pileBox.top)
      expect(birdBox.right).toBeLessThanOrEqual(pileBox.right + 1)
      for (const l of links) {
        const overlaps =
          l.left < birdBox.right && l.right > birdBox.left && l.top < birdBox.bottom && l.bottom > birdBox.top
        expect(overlaps).toBe(false)
      }
    })

    test('the contact icons are clickable and clear of the leaves', async ({ page }) => {
      await page.goto('/')
      await loadEverything(page)
      const links = page.locator('.portfolio-contact-links .portfolio-icon-link')
      await expect(links).toHaveCount(3)
      await links.first().scrollIntoViewIfNeeded()
      for (const name of ['Email', 'LinkedIn', 'GitHub']) {
        await expect(page.locator('#contact').getByRole(name === 'Email' ? 'button' : 'link', { name })).toBeVisible()
      }
      const problems = await page.evaluate(() => {
        const unblock = document.createElement('style')
        unblock.textContent = '* { pointer-events: auto !important; }'
        document.head.append(unblock)
        const out: string[] = []
        const art = [...document.querySelectorAll('.portfolio-pile img')].map((img) => ({
          img,
          r: img.getBoundingClientRect(),
        }))
        for (const link of document.querySelectorAll('.portfolio-contact-links .portfolio-icon-link')) {
          const r = link.getBoundingClientRect()
          const name = link.getAttribute('aria-label')
          // Is the badge itself what a tap at its centre and edges would hit?
          for (const [x, y] of [
            [r.left + r.width / 2, r.top + r.height / 2],
            [r.left + 8, r.top + r.height / 2],
            [r.right - 8, r.top + r.height / 2],
          ]) {
            if (!link.contains(document.elementFromPoint(x, y))) out.push(`${name} is under something`)
          }
          // And no leaf or the bird even touches it.
          for (const { img, r: a } of art) {
            if (a.left < r.right && a.right > r.left && a.top < r.bottom && a.bottom > r.top) {
              out.push(`${name} overlaps ${img.className || 'the cardinal'}`)
            }
          }
        }
        unblock.remove()
        return [...new Set(out)]
      })
      expect(problems).toEqual([])
    })

    test('project cards never overlap one another', async ({ page }) => {
      await page.goto('/')
      await loadEverything(page)
      const boxes = await page
        .locator('.portfolio-project')
        .evaluateAll((els) => els.map((el) => el.getBoundingClientRect().toJSON() as DOMRect))
      // 20px of room for the drift, which moves a card at most 14px.
      const pad = 20
      for (let i = 0; i < boxes.length; i++) {
        for (let j = i + 1; j < boxes.length; j++) {
          const a = boxes[i]
          const b = boxes[j]
          const overlap =
            a.left - pad < b.right && a.right + pad > b.left && a.top - pad < b.bottom && a.bottom + pad > b.top
          expect(overlap, `cards ${i} and ${j}`).toBe(false)
        }
      }
    })
  })
}

test('skills drift on their own and spread away from the mouse', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/')
  const list = page.locator('.portfolio-wind')
  await list.scrollIntoViewIfNeeded()
  await expect(list.locator('li > span').first()).toHaveCSS('animation-name', 'portfolio-bob')

  const react = list.locator('li', { hasText: /^React$/ })
  const laravel = list.locator('li', { hasText: /^Laravel$/ })
  const a = (await laravel.boundingBox())!
  const b = (await react.boundingBox())!
  // Halfway between two neighbours, so each should lean away from the other.
  await page.mouse.move(a.x - 200, a.y - 200)
  await page.mouse.move((a.x + a.width / 2 + b.x + b.width / 2) / 2, (a.y + b.y + b.height) / 2, {
    steps: 6,
  })
  const push = (li: typeof react) =>
    li.evaluate((el) => parseFloat((el as HTMLElement).style.getPropertyValue('--px') || '0'))
  await expect.poll(() => push(laravel)).toBeLessThan(0)
  await expect.poll(() => push(react)).toBeGreaterThan(0)

  // Words far from the mouse stay put.
  expect(await push(list.locator('li', { hasText: /^Playwright$/ }))).toBe(0)

  // Leaving the words lets them settle back.
  await page.mouse.move(5, 5, { steps: 4 })
  await expect.poll(() => push(laravel)).toBe(0)
})

test.describe('on a touch screen', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
  test.skip(({ browserName }) => browserName === 'firefox', 'Firefox does not emulate mobile')

  test('a tap scatters the skills, then they drift back', async ({ page }) => {
    await page.goto('/')
    const word = page.locator('.portfolio-wind li', { hasText: /^TypeScript$/ })
    await word.scrollIntoViewIfNeeded()
    const box = (await word.boundingBox())!
    await page.touchscreen.tap(box.x + box.width + 6, box.y + box.height / 2)
    const pushed = () =>
      word.evaluate((el) => (el as HTMLElement).style.getPropertyValue('--px') || '0')
    await expect.poll(async () => parseFloat(await pushed())).toBeLessThan(0)
    await expect.poll(async () => parseFloat(await pushed()), { timeout: 3000 }).toBe(0)
  })

  test('pressing a project card gives feedback instead of hover, and opens it', async ({ page }) => {
    await page.goto('/')
    const card = page.locator('.portfolio-project', { hasText: 'Orca' })
    await card.scrollIntoViewIfNeeded()
    // No hover lift on touch screens.
    await expect(card.locator('.portfolio-project-float')).toHaveCSS('scale', 'none')
    await card.locator('.portfolio-project-picture').tap({ force: true })
    await expect(page.getByRole('dialog', { name: 'Orca' })).toBeVisible()
  })

  test('swiping over drifting cards and skills still scrolls the page', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'Scroll gestures need the Chromium DevTools protocol')
    await page.goto('/')
    const cdp = await page.context().newCDPSession(page)
    for (const target of ['.portfolio-project:nth-child(3)', '.portfolio-wind']) {
      const el = page.locator(target)
      await el.scrollIntoViewIfNeeded()
      const box = (await el.boundingBox())!
      const before = await page.evaluate(() => window.scrollY)
      await cdp.send('Input.synthesizeScrollGesture', {
        x: Math.round(box.x + box.width / 2),
        y: Math.round(Math.min(box.y + box.height / 2, 700)),
        yDistance: -300,
        gestureSourceType: 'touch',
        speed: 1200,
      })
      await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(before + 150)
    }
  })
})

test('a mouse over a card stops its drift and lifts it', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/')
  const card = page.locator('.portfolio-project', { hasText: 'Helios' })
  await card.scrollIntoViewIfNeeded()
  await card.locator('.portfolio-project-picture').hover({ force: true })
  const float = card.locator('.portfolio-project-float')
  await expect(float).toHaveCSS('animation-play-state', 'paused')
  await expect(float).toHaveCSS('scale', '1.035')
})

test.describe('with reduced motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' }, viewport: { width: 1280, height: 800 } })

  test('nothing drifts and the mouse leaves the skills alone', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('.portfolio-project-float').first()).toHaveCSS('animation-name', 'none')
    await expect(page.locator('.portfolio-wind li > span').first()).toHaveCSS('animation-name', 'none')

    const word = page.locator('.portfolio-wind li', { hasText: /^React$/ })
    await word.scrollIntoViewIfNeeded()
    const box = (await word.boundingBox())!
    await page.mouse.move(box.x - 10, box.y + box.height / 2, { steps: 4 })
    await page.waitForTimeout(200)
    expect(await word.evaluate((el) => (el as HTMLElement).style.getPropertyValue('--px'))).toBe('')
  })
})

test('a link straight to a section opens at that section', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#contact')
  await expect(page.locator('#contact')).toBeInViewport()
  await page.goto('/#skills')
  await expect(page.getByRole('heading', { name: 'Skills' })).toBeInViewport()
})

test('the cardinal hops and sings when a mouse comes near', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/#contact')
  const bird = page.locator('.portfolio-pile-bird')
  await expect(bird).toHaveAttribute('data-hopping', 'false')
  const box = (await bird.boundingBox())!
  await page.mouse.move(box.x + box.width * 0.6, box.y + box.height * 0.4, { steps: 3 })
  await expect(bird).toHaveAttribute('data-hopping', 'true')
  await expect(bird.locator('.portfolio-cardinal')).toHaveCSS('animation-name', 'portfolio-hop')
  await expect(bird.locator('.portfolio-song')).toHaveCSS('animation-name', 'portfolio-sing')
  // It settles by itself once the hop is done.
  await expect(bird).toHaveAttribute('data-hopping', 'false', { timeout: 3000 })
})

test.describe('the cardinal on a touch screen', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })

  test('hops when tapped, and the contact icons are big enough to tap', async ({ page }) => {
    await page.goto('/#contact')
    const bird = page.locator('.portfolio-pile-bird')
    const box = (await bird.boundingBox())!
    await page.touchscreen.tap(box.x + box.width * 0.6, box.y + box.height * 0.4)
    await expect(bird).toHaveAttribute('data-hopping', 'true')

    for (const icon of await page.locator('.portfolio-icon-link').all()) {
      const b = (await icon.boundingBox())!
      expect(b.width).toBeGreaterThanOrEqual(64)
      expect(b.height).toBeGreaterThanOrEqual(64)
    }
  })
})

test.describe('the cardinal with reduced motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' }, viewport: { width: 1280, height: 800 } })

  test('stays still', async ({ page }) => {
    await page.goto('/#contact')
    const bird = page.locator('.portfolio-pile-bird')
    const box = (await bird.boundingBox())!
    await page.mouse.move(box.x + box.width * 0.6, box.y + box.height * 0.4, { steps: 3 })
    await expect(bird.locator('.portfolio-cardinal')).toHaveCSS('animation-name', 'none')
  })
})

test('the cardinal at the top hops and sings too', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/')
  const bird = page.locator('.portfolio-hopper--hero')
  await expect(bird.getByRole('img', { name: 'A male northern cardinal' })).toBeVisible()
  // Let the collage finish unfolding before reaching for the bird.
  await page.waitForTimeout(2500)
  const box = (await bird.boundingBox())!
  // Its head, above the name that overlaps its lower half.
  await page.mouse.move(box.x + box.width * 0.6, box.y + box.height * 0.2, { steps: 3 })
  await expect(bird).toHaveAttribute('data-hopping', 'true')
  await expect(bird.locator('.portfolio-cardinal')).toHaveCSS('animation-name', 'portfolio-hop')
  await expect(bird.locator('.portfolio-song')).toHaveCSS('animation-name', 'portfolio-sing')
  await expect(bird).toHaveAttribute('data-hopping', 'false', { timeout: 3000 })
})

// The opening collage, name and intro all fit the first screen,
// including short laptop windows and phones held sideways.
for (const [width, height] of [
  ...VIEWPORTS,
  [844, 390],
  [1180, 820],
  [1280, 649],
  [1366, 657],
  [1440, 760],
] as const) {
  test(`the whole opening is in frame at ${width}×${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    await page.goto('/')
    const box = (sel: string) => page.locator(sel).first().evaluate((el) => el.getBoundingClientRect().toJSON() as DOMRect)
    const nav = await box('.portfolio-nav')
    const collage = await box('.portfolio-collage')
    const intro = await box('.portfolio-intro')
    expect(nav.top).toBeGreaterThanOrEqual(0)
    expect(collage.left).toBeGreaterThanOrEqual(0)
    expect(collage.right).toBeLessThanOrEqual(width)
    expect(intro.bottom).toBeLessThanOrEqual(height)
  })
}

// Refreshing should go straight from a blank page in the paper colour to the
// real hero: never a plain dark name first, never unstyled text, never a
// black or white flash in dark mode. The page's code and styles are slowed
// down here so any in-between frame has time to show.
test.describe('loading the page', () => {
  test.use({ colorScheme: 'dark' })

  test('shows no stand-in or unstyled name before the hero', async ({ page }) => {
    await page.route(/PortfolioPage-.*\.js$/, async (route) => {
      await new Promise((r) => setTimeout(r, 700))
      await route.continue()
    })
    await page.route(/PortfolioPage-.*\.css$/, async (route) => {
      await new Promise((r) => setTimeout(r, 1400))
      await route.continue()
    })
    await page.addInitScript(() => {
      const seen: string[] = []
      ;(window as unknown as { __frames: string[] }).__frames = seen
      const sample = () => {
        const bg = getComputedStyle(document.documentElement).backgroundColor
        if (document.body && bg !== 'rgb(228, 228, 228)') seen.push(`background ${bg}`)
        const text = document.body?.innerText.trim()
        if (text) {
          const name = document.querySelector('.portfolio-name')
          // Any text before the hero exists, or a name not yet in its cream colour.
          if (!name) seen.push(`text before the hero: ${text.slice(0, 30)}`)
          else if (getComputedStyle(name).color !== 'rgb(255, 251, 242)') seen.push('unstyled name')
          else return
        }
        requestAnimationFrame(sample)
      }
      requestAnimationFrame(sample)
    })
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1, name: 'Chloe Houvardas' })).toBeVisible()
    await expect(page.locator('.portfolio-name')).toHaveCSS('color', 'rgb(255, 251, 242)')
    const frames = await page.evaluate(() => (window as unknown as { __frames: string[] }).__frames)
    expect([...new Set(frames)]).toEqual([])
  })
})

test.describe('the collage with reduced motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } })

  test('stays open while scrolling, since folding would only blink', async ({ page }) => {
    await page.goto('/')
    const stage = page.locator('.portfolio-stage')
    await page.evaluate(() => window.scrollTo({ top: innerHeight * 1.5, behavior: 'instant' }))
    await page.waitForTimeout(300)
    await expect(stage).toHaveAttribute('data-folded', 'false')
  })
})

test('More about me sits between experience and skills, always open, and moves', async ({ page }) => {
  await page.goto('/')
  // The page loads lazily: wait for it before reading the order.
  await expect(page.locator('#more')).toBeAttached()
  const order = await page.evaluate(() =>
    [...document.querySelectorAll('main > section')].map((s) => s.id),
  )
  expect(order.indexOf('more')).toBe(order.indexOf('experience') + 1)
  expect(order.indexOf('skills')).toBe(order.indexOf('more') + 1)
  await expect(page.getByRole('button', { name: /School, clubs/ })).toHaveCount(0)
  await expect(page.getByRole('heading', { name: 'More about me' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Education' })).toBeVisible()

  await expect(page.locator('.portfolio-more-intro img')).toHaveCSS('animation-name', 'portfolio-sway')
  await expect(page.locator('.portfolio-clippings li').first()).toHaveCSS('animation-name', 'portfolio-bob')
  await expect(page.locator('.portfolio-clipping-pin').first()).toHaveCSS('animation-name', 'portfolio-flutter')
})

test.describe('More about me with reduced motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } })

  test('holds still', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('.portfolio-more-intro img')).toHaveCSS('animation-name', 'none')
    await expect(page.locator('.portfolio-clippings li').first()).toHaveCSS('animation-name', 'none')
  })
})

test.describe('More about me on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })

  test('clippings are easy to tap and press in', async ({ page }) => {
    await page.goto('/#more')
    const first = page.locator('.portfolio-clippings a').first()
    const box = (await first.boundingBox())!
    expect(box.height).toBeGreaterThanOrEqual(44)
    // No hover lift on a touch screen.
    await expect(first.locator('.portfolio-clipping-picture')).toHaveCSS('scale', 'none')
  })
})
