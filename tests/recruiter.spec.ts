import { expect, test, type Page } from '@playwright/test'

const PT_ORIGIN = process.env.PLAYWRIGHT_PT_ORIGIN ?? 'http://127.0.0.1:4175'

async function horizontalOverflow(page: Page) {
  return page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
}

test.describe('hire route — recruiter view', () => {
  test('first screen answers role, stack, location, authorization and availability', async ({ page }) => {
    await page.goto('/hire/')

    await expect(page.getByRole('heading', { level: 1 })).toContainText('Denis Surkov — Full-Stack Web Engineer')
    await expect(page.getByText('TypeScript/React · PHP/WordPress/WooCommerce · AI-assisted automation')).toBeVisible()
    await expect(page.getByText('Porto, Portugal · Remote EU / Porto hybrid')).toBeVisible()
    await expect(page.getByText('Portuguese residence permit — work authorized in Portugal', { exact: false })).toBeVisible()
    await expect(
      page.getByText('Open to new IT opportunities; currently employed, start date by agreement'),
    ).toBeVisible()
  })

  test('CV, GitHub and LinkedIn are the exact public targets', async ({ page, request }) => {
    await page.goto('/hire/')

    const cv = page.locator('a[href$="/denis-surkov-full-stack-en.pdf"]').first()
    await expect(cv).toHaveAttribute('href', '/cv/denis-surkov-full-stack-en.pdf')

    const response = await request.get('/cv/denis-surkov-full-stack-en.pdf')
    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toContain('application/pdf')

    const actions = page.locator('.hire-actions')
    await expect(actions.getByRole('link', { name: 'GitHub', exact: true })).toHaveAttribute(
      'href',
      'https://github.com/dsurkov',
    )
    await expect(actions.getByRole('link', { name: 'LinkedIn', exact: true })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/denjamins/',
    )
    await expect(actions.getByRole('link', { name: 'denjamins@gmail.com' })).toHaveAttribute(
      'href',
      'mailto:denjamins@gmail.com',
    )

    const footerProfiles = page.locator('.footer-profiles')
    await expect(footerProfiles.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/dsurkov',
    )
  })

  test('three proof cards lead to the claimed places', async ({ page }) => {
    await page.goto('/hire/')

    const cards = page.locator('.hire-card')
    await expect(cards).toHaveCount(3)

    const artilekt = page.locator('.hire-card', { hasText: 'ARTILEKT' })
    await expect(artilekt.getByRole('link', { name: /quality report/ })).toHaveAttribute('href', '/report')
    await expect(artilekt.getByRole('link', { name: /Source on GitHub/ })).toHaveAttribute(
      'href',
      'https://github.com/dsurkov/artilekt-site',
    )

    const yerevan = page.locator('.hire-card', { hasText: 'Yerevan Open 26' })
    await expect(yerevan.getByRole('link', { name: /Read the case/ })).toHaveAttribute('href', '/cases/dance-fest')
    await expect(yerevan.getByRole('link', { name: /Visit live site/ })).toHaveAttribute(
      'href',
      'https://dance-fest.am/en/',
    )

    const tiva = page.locator('.hire-card', { hasText: 'TIVA BEAUTY' })
    await expect(tiva.getByRole('link', { name: /Read the case/ })).toHaveAttribute('href', '/cases/tiva-beauty')
    await expect(tiva.getByRole('link', { name: /Visit live site/ })).toHaveAttribute('href', 'https://tivabeauty.ca/')
  })

  test('keyboard reaches the CV download', async ({ page }) => {
    await page.goto('/hire/')

    let reached = false
    for (let index = 0; index < 60 && !reached; index += 1) {
      await page.keyboard.press('Tab')
      reached = await page.evaluate(() => {
        const active = document.activeElement as HTMLAnchorElement | null
        return Boolean(active?.href?.endsWith('/denis-surkov-full-stack-en.pdf'))
      })
    }

    expect(reached).toBe(true)
  })

  test('no horizontal overflow at phone and desktop widths', async ({ page }) => {
    for (const viewport of [
      { width: 390, height: 844 },
      { width: 1440, height: 1000 },
    ]) {
      await page.setViewportSize(viewport)
      for (const path of ['/hire/', '/']) {
        await page.goto(path)
        expect(await horizontalOverflow(page), `${path} at ${viewport.width}px`).toBeLessThanOrEqual(0)
      }
    }
  })

  test('mobile menu exposes the recruiter route', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/hire/')

    await page.getByRole('button', { name: 'Open menu' }).click()
    await expect(page.locator('#mobile-menu').getByRole('link', { name: 'For employers' })).toBeVisible()
  })

  test('reduced motion keeps the content usable', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/hire/')

    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    expect(await horizontalOverflow(page)).toBeLessThanOrEqual(0)
  })
})

test.describe('pt hire route', () => {
  test('keeps the same structure with Portuguese labels', async ({ page, request }) => {
    await page.goto(`${PT_ORIGIN}/pt/hire/`)

    await expect(page.getByRole('heading', { level: 1 })).toContainText('Engenheiro Web Full-Stack')
    await expect(page.getByText('Autorização de residência portuguesa', { exact: false })).toBeVisible()
    await expect(page.getByText('Aberto a novas oportunidades de TI', { exact: false })).toBeVisible()
    await expect(page.locator('.hire-card')).toHaveCount(3)

    const cv = page.locator('a[href$="/denis-surkov-full-stack-en.pdf"]').first()
    await expect(cv).toHaveAttribute('href', '/pt/cv/denis-surkov-full-stack-en.pdf')

    const response = await request.get(`${PT_ORIGIN}/pt/cv/denis-surkov-full-stack-en.pdf`)
    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toContain('application/pdf')
  })

  test('no horizontal overflow at phone width', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(`${PT_ORIGIN}/pt/hire/`)
    expect(await horizontalOverflow(page)).toBeLessThanOrEqual(0)
  })
})

test.describe('client pages stay a sales site', () => {
  test('long case exposes the live site and the case study tradeoffs', async ({ page }) => {
    await page.goto('/cases/dance-fest/')

    const live = page.getByRole('link', { name: 'Visit live site' })
    await expect(live).toHaveAttribute('href', 'https://dance-fest.am/en/')
    await expect(live).toHaveAttribute('target', '_blank')

    await expect(page.getByRole('heading', { name: 'Constraints, decisions and tradeoffs' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Verification and reliability' })).toBeVisible()

    const response = await page.request.get('https://dance-fest.am/en/')
    expect(response.status()).toBeLessThan(400)
  })

  test('TIVA keeps the honest performance pair and CAD prices', async ({ page }) => {
    await page.goto('/cases/tiva-beauty/')
    await expect(page.getByText('73 mobile / 86 desktop').first()).toBeVisible()
    await expect(page.getByText(/CA\$220/).first()).toBeVisible()
  })

  test('client call to action leads to the contacts page', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('link', { name: 'Get in touch' }).first().click()
    await expect(page).toHaveURL(/\/contacts\/?$/)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  })

  test('no cookie banner intercepts the first screen', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('.consent')).toHaveCount(0)
    await expect(page.locator('aside[role="region"]')).toHaveCount(0)
  })
})
