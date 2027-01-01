import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

// Os textos são repetidos aqui de propósito: se alguém mudar `perfil.ts` sem querer, o teste avisa.
const nome = 'Diego Soares'
const atuacao = 'Desenvolvedor de Software Full Stack, com foco em back-end .NET'
const competencias = [
  'Desenvolver APIs REST com ASP.NET Core.',
  'Modelar dados com Entity Framework Core e criar consultas com Dapper.',
  'Criar tabelas, consultas e procedures em SQL Server.',
  'Criar telas com Angular e Next.js e aplicativos com Flutter, integrados a APIs.',
  'Trabalhar com Azure App Service e Functions e criar pipelines de CI/CD com testes unitários.',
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

const celular = { width: 360, height: 640 }
const computador = { width: 1280, height: 800 }
const telasDosIcones = [celular, { width: 1024, height: 768 }, computador]
const iconesDoCelular = ['.NET', 'C#', 'SQL Server', 'Azure', 'Flutter']
const iconesDoComputador = [
  ...iconesDoCelular,
  'JavaScript',
  'TypeScript',
  'Angular',
  'Next.js',
  'Spec-Driven Development',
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
        'Portfólio de Diego Soares, desenvolvedor full stack com foco em .NET, SQL Server, Angular, Next.js e Flutter.',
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

  await page.keyboard.press('Tab')
  const pausar = page.getByRole('button', { name: 'Pausar animação', exact: true })
  await expect(pausar).toBeFocused()
  await expect(pausar).toHaveCSS('outline-style', 'solid')
  await expect(pausar).toHaveCSS('outline-width', '3px')
})

for (const tela of [celular, computador]) {
  test(`tela de ${tela.width} x ${tela.height}px`, async ({ page }) => {
    await page.setViewportSize(tela)
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)

    const links = canais.map((canal) => page.getByRole('link', { name: canal.nome }))
    for (const elemento of [
      page.getByRole('heading', { level: 1 }),
      page.getByText(atuacao, { exact: true }),
      ...links,
      page.getByRole('button', { name: 'Pausar animação', exact: true }),
    ]) {
      await expect(elemento).toBeInViewport({ ratio: 1 })
    }

    const largura = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(largura).toBeLessThanOrEqual(tela.width)

    const topo = await page.locator('header').boundingBox()
    expect(topo!.height).toBeGreaterThanOrEqual(tela.height)

    const [linkedin, github] = await Promise.all(links.map((link) => link.boundingBox()))
    expect(linkedin!.y).toBe(github!.y)
    expect(linkedin!.x + linkedin!.width).toBeLessThan(github!.x)

    // A seta: visível, decorativa, sem nada por cima e com movimento de até 6px.
    const seta = page.locator('header [data-seta]')
    await expect(seta).toBeInViewport({ ratio: 1 })
    expect(
      await seta.evaluate((e) => !!e.closest('[aria-hidden="true"]') && !e.closest('a, button')),
    ).toBe(true)
    const alturas: number[] = []
    for (let ponto = 0; ponto <= 1; ponto += 1 / 16) {
      expect(await irPara(page, 'header [data-seta]', ponto)).toBe(1)
      await irPara(page, 'header [data-icone]', ponto)
      expect(await cobertos(page, 'header [data-seta]')).toEqual([])
      alturas.push((await seta.boundingBox())!.y)
    }
    const percurso = Math.max(...alturas) - Math.min(...alturas)
    expect(percurso).toBeGreaterThan(0)
    expect(percurso).toBeLessThanOrEqual(6)
  })
}

test('cartões em linhas inteiras', async ({ page }) => {
  await page.goto('/')
  const lista = page.getByRole('region', { name: 'Competências' }).getByRole('list')
  for (const [width, porLinha] of [
    [360, [1, 1, 1, 1, 1]],
    [768, [2, 2, 1]],
    [1024, [3, 2]],
    [1280, [3, 2]],
  ] as const) {
    await page.setViewportSize({ width, height: 800 })
    const linhas = await lista.evaluate((e) => {
      const area = e.getBoundingClientRect()
      const cartoes = [...e.children].map((cartao) => cartao.getBoundingClientRect())
      return [...new Set(cartoes.map((cartao) => cartao.top))].map((topo) => {
        const linha = cartoes.filter((cartao) => cartao.top === topo)
        return {
          cartoes: linha.length,
          sobra: Math.round(area.right - Math.max(...linha.map((cartao) => cartao.right))),
        }
      })
    })
    expect(linhas).toEqual(porLinha.map((cartoes) => ({ cartoes, sobra: 0 })))
  }
})

for (const tela of telasDosIcones) {
  test(`ícones em ${tela.width} x ${tela.height}px`, async ({ page }) => {
    const pedidos: string[] = []
    page.on('request', (pedido) => pedidos.push(new URL(pedido.url()).pathname))
    await page.setViewportSize(tela)
    await gravarAbertura(page)
    await page.goto('/', { waitUntil: 'networkidle' })

    const blocos = page.locator('header [data-icone]')
    const visiveis = blocos.filter({ visible: true })
    const nomes = await visiveis.evaluateAll((lista) => lista.map((e) => e.getAttribute('data-icone')))
    expect(nomes.sort()).toEqual([...(tela === celular ? iconesDoCelular : iconesDoComputador)].sort())
    await expect(blocos).toHaveCount(10)

    // Vale com símbolo ou com sigla: o bloco não pode ficar vazio.
    for (const bloco of await visiveis.all()) {
      await expect(bloco).toBeInViewport({ ratio: 1 })
      const temConteudo = await bloco.evaluate((e) => {
        const imagem = e.querySelector('img')
        return imagem ? imagem.complete && imagem.naturalWidth > 0 : e.textContent!.trim() !== ''
      })
      expect(temConteudo).toBe(true)
    }

    const arquivosOcultos = await blocos
      .filter({ visible: false })
      .locator('img')
      .evaluateAll((lista) => lista.map((e) => new URL((e as HTMLImageElement).src).pathname))
    expect(pedidos.filter((pedido) => arquivosOcultos.includes(pedido))).toEqual([])

    // Decorativos: fora do leitor de tela e do teclado.
    const expostos = await blocos.evaluateAll(
      (lista) =>
        lista.filter(
          (e) =>
            !e.closest('[aria-hidden="true"]') ||
            e.closest('a, button, [tabindex]') ||
            e.querySelector('a, button, [tabindex]'),
        ).length,
    )
    expect(expostos).toBe(0)

    expect(await cobertos(page)).toEqual([])
    for (const canal of canais) {
      await page.getByRole('link', { name: canal.nome }).click({ trial: true })
    }

    // Entrada: aumenta o bloco aos poucos, sem mudar a proporção nem a transparência, em menos de 1 segundo.
    await page.waitForTimeout(1200)
    const quadros = await page.evaluate(
      () => (window as unknown as { quadros: Quadro[] }).quadros,
    )
    expect(quadros.flatMap((quadro) => quadro.cobertos)).toEqual([])
    expect(quadros.filter((quadro) => quadro.transparente || quadro.deformado)).toEqual([])
    const final = quadros.at(-1)!.larguras
    expect(final).toHaveLength(nomes.length)
    expect(quadros[0].larguras.every((largura, i) => largura < final[i])).toBe(true)
    // A medida do navegador oscila centésimos de pixel quando o bloco só muda de posição.
    const iguais = (a: number[], b: number[]) => a.every((largura, i) => Math.abs(largura - b[i]) < 0.05)
    const mudando = quadros.filter((quadro) => !iguais(quadro.larguras, final))
    const comeco = mudando.findLast((quadro) => iguais(quadro.larguras, quadros[0].larguras))!
    expect(mudando.at(-1)!.tempo - comeco.tempo).toBeLessThan(1000)

    // Leva cada flutuação direto a vários pontos do ciclo.
    const conferirCiclo = async () => {
      for (let ponto = 0; ponto <= 1; ponto += 1 / 16) {
        expect(await irPara(page, 'header [data-icone]', ponto)).toBe(nomes.length)
        expect(await cobertos(page)).toEqual([])
      }
    }
    await conferirCiclo()

    // Mouse: com a flutuação parada, só ele pode mover os ícones.
    await page.evaluate(() => document.getAnimations().forEach((animacao) => animacao.pause()))
    const centros = () =>
      visiveis.evaluateAll((lista) =>
        lista.map((e) => {
          const { x, y, width, height } = e.getBoundingClientRect()
          return { x: x + width / 2, y: y + height / 2 }
        }),
      )
    const fixos = () =>
      page
        .locator('header :is(h1, p, a)')
        .evaluateAll((lista) => lista.map((e) => JSON.stringify(e.getBoundingClientRect())))
    // Com o mouse no meio da tela, os ícones ficam na posição de repouso.
    await page.mouse.move(tela.width / 2, tela.height / 2)
    await page.waitForTimeout(1200)
    await irPara(page, 'header [data-icone]', 0)
    const centrosAntes = await centros()
    const fixosAntes = await fixos()
    for (const [x, y] of [
      [1, 1],
      [tela.width - 1, 1],
      [tela.width - 1, tela.height - 1],
      [1, tela.height - 1],
    ]) {
      await page.mouse.move(x, y)
      await page.waitForTimeout(900)
      await irPara(page, 'header [data-icone]', 0)
      const distancias = (await centros()).map((centro, i) =>
        Math.hypot(centro.x - centrosAntes[i].x, centro.y - centrosAntes[i].y),
      )
      if (tela === celular) {
        expect(Math.max(...distancias)).toBe(0)
      } else {
        expect(Math.min(...distancias)).toBeGreaterThan(2)
        expect(Math.max(...distancias)).toBeLessThanOrEqual(10)
      }
      expect(await fixos()).toEqual(fixosAntes)
      await conferirCiclo()
    }
  })
}

type Quadro = {
  tempo: number
  larguras: number[]
  cobertos: string[]
  transparente: boolean
  deformado: boolean
}

// Anota os ícones a cada quadro, desde a abertura da página.
function gravarAbertura(page: Page) {
  return page.addInitScript(`
    const cobertos = ${cobertosNaPagina}
    window.quadros = []
    const anotar = () => {
      const blocos = [...document.querySelectorAll('header [data-icone]')].filter((e) => e.offsetWidth)
      if (blocos.length) {
        const areas = blocos.map((e) => e.getBoundingClientRect())
        window.quadros.push({
          tempo: performance.now(),
          larguras: areas.map((area) => Number(area.width.toFixed(2))),
          cobertos: cobertos('${protegidos}'),
          transparente: [...document.querySelectorAll('header, header *')].some((e) => getComputedStyle(e).opacity !== '1'),
          deformado: areas.some((area) => Math.abs(area.width - area.height) > 0.1),
        })
      }
      requestAnimationFrame(anotar)
    }
    requestAnimationFrame(anotar)
  `)
}

// Põe as animações de CSS que movem os elementos no ponto pedido do ciclo e diz quantas são.
function irPara(page: Page, seletor: string, ponto: number) {
  return page.evaluate(
    ([seletor, ponto]) => {
      const alvos = [...document.querySelectorAll(seletor)]
      const animacoes = document.getAnimations().filter((animacao) => {
        const movido = (animacao.effect as KeyframeEffect).target
        return animacao instanceof CSSAnimation && alvos.some((alvo) => movido?.contains(alvo))
      })
      for (const animacao of animacoes) {
        animacao.currentTime = ponto * Number(animacao.effect!.getTiming().duration)
      }
      return animacoes.length
    },
    [seletor, ponto] as const,
  )
}

const protegidos = 'header :is(h1, p, a, button)'

// Diz quais ícones passam por cima do nome, da atuação, dos links ou do botão neste instante.
function cobertos(page: Page, seletor = protegidos) {
  return page.evaluate(cobertosNaPagina, seletor)
}

function cobertosNaPagina(seletor: string) {
  return [...document.querySelectorAll('header [data-icone]')].flatMap((icone) => {
    const i = icone.getBoundingClientRect()
    return [...document.querySelectorAll(seletor)]
      .filter((protegido) => {
        const p = protegido.getBoundingClientRect()
        return i.width > 0 && i.left < p.right && i.right > p.left && i.top < p.bottom && i.bottom > p.top
      })
      .map((protegido) => `${icone.getAttribute('data-icone')} cobre ${protegido.tagName}`)
  })
}

test('movimento reduzido', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  // Anota, a cada quadro desde a abertura, qualquer deslocamento de um bloco ou do que o envolve.
  await page.addInitScript(() => {
    const deslocamentos = new Set<string>()
    Object.assign(window, { deslocamentos })
    const anotar = () => {
      for (const bloco of document.querySelectorAll('main section, header :is([data-icone], [data-seta])')) {
        for (let e: Element | null = bloco; e; e = e.parentElement) {
          const { transform, translate, scale } = getComputedStyle(e)
          if (!['none', 'matrix(1, 0, 0, 1, 0, 0)'].includes(transform)) deslocamentos.add(transform)
          if (translate !== 'none') deslocamentos.add(translate)
          if (scale !== 'none') deslocamentos.add(scale)
        }
      }
      requestAnimationFrame(anotar)
    }
    anotar()
  })
  await page.goto('/')
  await expect(page.locator('header button')).toHaveCount(0)

  for (const bloco of await page.getByRole('region').all()) {
    await bloco.scrollIntoViewIfNeeded()
    await page.waitForTimeout(900)
  }
  await expect(page.getByRole('region')).toHaveCount(2)
  const vistos = await page.evaluate(() => [
    ...(window as unknown as { deslocamentos: Set<string> }).deslocamentos,
  ])
  expect(vistos).toEqual([])
  await page.evaluate(() => scrollTo(0, 0))
  await ficaParado(page)
  await ficaParadoComMouse(page)

  // A preferência também vale se mudar com a página aberta.
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await seMove(page)
  await expect(page.locator('header button')).toHaveCount(1)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('header button')).toHaveCount(0)
  await ficaParado(page)
  await ficaParadoComMouse(page)
})

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('topo parado', async ({ page }) => {
    await page.goto('/')
    await ficaParado(page)
    await expect(page.locator('header button')).toHaveCount(0)
  })
})

test('pausa', async ({ page }) => {
  await page.goto('/')
  const pausar = page.getByRole('button', { name: 'Pausar animação', exact: true })
  const retomar = page.getByRole('button', { name: 'Retomar animação', exact: true })

  for (const tecla of ['Enter', 'Space']) {
    await pausar.focus()
    // Pausa com o mouse ainda puxando os ícones.
    await page.mouse.move(tecla === 'Enter' ? 5 : 1200, 5)
    await page.waitForTimeout(80)
    await page.keyboard.press(tecla)
    await expect(retomar).toBeFocused()
    await ficaParado(page)
    await ficaParadoComMouse(page)

    await page.keyboard.press(tecla)
    await expect(pausar).toBeFocused()
    await seMove(page)
  }

  // A pausa continua depois de ligar e desligar o movimento reduzido.
  await pausar.click()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('header button')).toHaveCount(0)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect(retomar).toBeVisible()
  await ficaParado(page)
  await ficaParadoComMouse(page)
  await retomar.click()
  await seMove(page)
})

// O que se move no topo.
const moveis = 'header :is([data-icone], [data-seta])'

function posicoes(page: Page) {
  return page
    .locator(moveis)
    .filter({ visible: true })
    .evaluateAll((lista) =>
      lista.map((e) => {
        const { x, y, width } = e.getBoundingClientRect()
        return [x, y, width].map((valor) => valor.toFixed(2)).join(' ')
      }),
    )
}

async function ficaParado(page: Page) {
  await page.waitForTimeout(100)
  const antes = await posicoes(page)
  expect(antes.length).toBeGreaterThan(0)
  for (let i = 0; i < 4; i++) {
    await page.waitForTimeout(200)
    expect(await posicoes(page)).toEqual(antes)
  }
}

async function ficaParadoComMouse(page: Page) {
  const antes = await posicoes(page)
  for (const [x, y] of [
    [5, 5],
    [1200, 600],
  ]) {
    await page.mouse.move(x, y)
    await page.waitForTimeout(300)
    expect(await posicoes(page)).toEqual(antes)
  }
}

// Todos precisam sair do lugar, e não só alguns.
async function seMove(page: Page) {
  const antes = await posicoes(page)
  await expect
    .poll(async () => (await posicoes(page)).filter((posicao, i) => posicao === antes[i]))
    .toEqual([])
}

test('acessibilidade', async ({ page }) => {
  await page.goto('/')
  const resultado = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  expect(resultado.violations).toEqual([])

  // O axe não confere os botões com o mouse em cima nem com foco.
  const [linkedin, github] = canais.map((canal) => page.getByRole('link', { name: canal.nome }))
  for (const link of [linkedin, github]) {
    for (const preparar of [async () => {}, () => link.hover(), () => link.focus()]) {
      await preparar()
      const { texto, fundo, borda, contorno, pagina } = await link.evaluate((e) => {
        const estilo = getComputedStyle(e)
        return {
          texto: estilo.color,
          fundo: estilo.backgroundColor,
          borda: estilo.borderTopColor,
          contorno: estilo.outlineColor,
          pagina: getComputedStyle(document.body).backgroundColor,
        }
      })
      expect(contraste(texto, fundo)).toBeGreaterThanOrEqual(4.5)
      expect(contraste(link === linkedin ? fundo : borda, pagina)).toBeGreaterThanOrEqual(3)
      if (await link.evaluate((e) => e.matches(':focus-visible'))) {
        expect(contraste(contorno, pagina)).toBeGreaterThanOrEqual(3)
      }
    }
    await expect(link).toBeFocused()
    await expect(link).toHaveCSS('outline-style', 'solid')
  }
})

// Fórmula do WCAG. Recusa cor com transparência, que daria um resultado errado.
function contraste(a: string, b: string) {
  const [claro, escuro] = [a, b]
    .map((cor) => {
      expect(cor).toMatch(/^rgb\(/)
      const [r, g, azul] = cor.match(/[\d.]+/g)!.map((valor) => {
        const canal = Number(valor) / 255
        return canal <= 0.04045 ? canal / 12.92 : ((canal + 0.055) / 1.055) ** 2.4
      })
      return 0.2126 * r + 0.7152 * g + 0.0722 * azul
    })
    .sort((x, y) => y - x)
  return (claro + 0.05) / (escuro + 0.05)
}
