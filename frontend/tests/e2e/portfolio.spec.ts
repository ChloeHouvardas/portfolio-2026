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
  for (const name of ['Projects', 'Where I’ve perched', 'Skills', 'Come say hello']) {
    await expect(page.getByRole('heading', { level: 2, name })).toBeVisible()
  }

  const stage = page.locator('.portfolio-stage')
  await page.getByRole('button', { name: 'Fold it up' }).click()
  await expect(stage).toHaveAttribute('data-folded', 'true')
  await page.getByRole('button', { name: 'Unfold it' }).click()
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

  await prism.click()
  await dialog.getByRole('button', { name: 'Close' }).click()
  await expect(dialog).toHaveCount(0)

  await prism.click()
  await expect(dialog).toBeVisible()
  await page.mouse.click(5, 5)
  await expect(dialog).toHaveCount(0)

  expect(errors).toEqual([])
})

test('the rest of the projects sit behind a button', async ({ page }) => {
  await page.goto('/')
  const cards = page.locator('.portfolio-project')
  await expect(cards).toHaveCount(8)
  await expect(cards.first()).toContainText('Paper Cuts')

  await page.getByRole('button', { name: 'Show 5 more projects' }).click()
  await expect(cards).toHaveCount(13)
  await expect(cards.last()).toContainText('Bias Buddy')

  await page.getByRole('button', { name: 'Show fewer projects' }).click()
  await expect(cards).toHaveCount(8)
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

  const more = page.getByRole('button', { name: 'School, clubs and more about me' })
  await more.click()
  await expect(page.getByRole('heading', { name: 'Education' })).toBeVisible()
  await page.getByRole('button', { name: 'Show less' }).click()
  await expect(page.getByRole('heading', { name: 'Education' })).toHaveCount(0)
})

test('the email dialog copies the address', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/')
  await page.getByRole('button', { name: 'Email' }).click()
  const dialog = page.getByRole('dialog', { name: 'Email' })
  await dialog.getByRole('button', { name: 'Copy address' }).click()
  await expect(dialog.getByRole('button', { name: 'Copied!' })).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('work@chloehouvardas.com')
})

for (const width of [320, 390, 768, 1100, 1440]) {
  test(`nothing spills sideways at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/')
    await page.getByRole('button', { name: 'Show 5 more projects' }).click()
    await page.getByRole('button', { name: 'School, clubs and more about me' }).click()
    const spill = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(spill).toBe(0)
  })
}
