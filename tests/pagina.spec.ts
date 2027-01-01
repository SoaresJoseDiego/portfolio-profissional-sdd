import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

// Os textos são repetidos aqui de propósito: se alguém mudar `perfil.ts` sem querer, o teste avisa.
const nome = 'Diego Soares'
const atuacao = 'Desenvolvedor de Software Full Stack, com foco em back-end .NET'
const competencias = [
  'Criar APIs com ASP.NET.',
  'Acessar e modelar dados através do código com Entity Framework Core/Dapper.',
  'Acessar dados com SQL Server.',
  'Criar telas integradas a APIs com Angular/Next.js e, em mobile, com Flutter.',
]
const tecnologias = [
  'C#/.NET',
  'ASP.NET',
  'Azure',
  'Flutter',
  'React',
  'Next.js',
  'Entity Framework Core',
  'Dapper',
  'SQL Server',
  'JavaScript/TypeScript',
  'Angular',
  'Spec-Driven Development (SDD)',
]
const canais = [
  { nome: 'LinkedIn', endereco: 'https://www.linkedin.com/in/diegoj-soares' },
  { nome: 'GitHub', endereco: 'https://github.com/SoaresJoseDiego' },
]

for (const javaScriptEnabled of [true, false]) {
  test.describe(javaScriptEnabled ? 'com JavaScript' : 'sem JavaScript', () => {
    test.use({ javaScriptEnabled })

    test('conteúdo', async ({ page }) => {
      await page.goto('/')

      await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
      await expect(page.getByRole('heading', { level: 1 })).toHaveText([nome])
      await expect(page.getByText(atuacao, { exact: true })).toBeVisible()
      await expect(page.getByRole('heading', { level: 2 })).toHaveText([
        'Competências',
        'Tecnologias e práticas que aplico',
      ])
      await expect(
        page.getByRole('region', { name: 'Competências' }).getByRole('listitem'),
      ).toHaveText(competencias)
      await expect(
        page.getByRole('region', { name: 'Tecnologias e práticas que aplico' }).getByRole('listitem'),
      ).toHaveText(tecnologias)

      await expect(page).toHaveTitle('Diego Soares: Desenvolvedor de Software Full Stack')
      await expect(page.locator('meta[name="description"]')).toHaveAttribute(
        'content',
        'Diego Soares é Desenvolvedor de Software Full Stack, com foco em back-end .NET.',
      )
      await expect(page.locator('meta[content*="noindex"]')).toHaveCount(0)

      const palavras = (await page.locator('body').innerText()).trim().split(/\s+/)
      expect(palavras.length).toBeLessThanOrEqual(100)

      const escondidos = await page.locator('main, main *').evaluateAll((elementos) =>
        elementos
          .filter((e) => {
            const estilo = getComputedStyle(e)
            return estilo.opacity !== '1' || estilo.visibility !== 'visible'
          })
          .map((e) => e.outerHTML.slice(0, 80)),
      )
      expect(escondidos).toEqual([])
    })
  })
}

test('links', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('link')).toHaveText(canais.map((canal) => canal.nome))

  for (const canal of canais) {
    await page.keyboard.press('Tab')
    const link = page.getByRole('link', { name: `${canal.nome} de Diego Soares`, exact: true })
    await expect(link).toBeFocused()
    await expect(link).toHaveAttribute('href', canal.endereco)
    await expect(link).not.toHaveAttribute('target')
    await expect(link).toHaveCSS('outline-style', 'solid')
    await expect(link).toHaveCSS('outline-width', '3px')

    const area = await link.boundingBox()
    expect(Math.min(area!.width, area!.height)).toBeGreaterThanOrEqual(24)
  }
})

test('tela de 360 x 640px', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)

  for (const elemento of [
    page.getByRole('heading', { level: 1 }),
    page.getByText(atuacao, { exact: true }),
    ...canais.map((canal) => page.getByRole('link', { name: canal.nome })),
  ]) {
    await expect(elemento).toBeInViewport({ ratio: 1 })
  }

  const largura = await page.evaluate(() => document.documentElement.scrollWidth)
  expect(largura).toBeLessThanOrEqual(360)
})

test('movimento reduzido', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  // Anota, a cada quadro desde a abertura, qualquer deslocamento de um bloco ou do que o envolve.
  await page.addInitScript(() => {
    const deslocamentos = new Set<string>()
    Object.assign(window, { deslocamentos })
    const anotar = () => {
      for (const bloco of document.querySelectorAll('main section')) {
        for (let e: Element | null = bloco; e; e = e.parentElement) {
          const { transform, translate } = getComputedStyle(e)
          if (!['none', 'matrix(1, 0, 0, 1, 0, 0)'].includes(transform)) deslocamentos.add(transform)
          if (translate !== 'none') deslocamentos.add(translate)
        }
      }
      requestAnimationFrame(anotar)
    }
    anotar()
  })
  await page.goto('/')

  for (const bloco of await page.getByRole('region').all()) {
    await bloco.scrollIntoViewIfNeeded()
    await page.waitForTimeout(900)
  }
  await expect(page.getByRole('region')).toHaveCount(2)
  const vistos = await page.evaluate(() => [
    ...(window as unknown as { deslocamentos: Set<string> }).deslocamentos,
  ])
  expect(vistos).toEqual([])
})

test('acessibilidade', async ({ page }) => {
  await page.goto('/')
  const resultado = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  expect(resultado.violations).toEqual([])
})
