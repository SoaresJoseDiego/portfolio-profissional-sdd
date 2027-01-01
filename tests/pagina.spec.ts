import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Locator, type Page } from '@playwright/test'

const neutro = 'rgb(238, 241, 246)'

// Os textos são repetidos aqui de propósito: se alguém mudar `perfil.ts` sem querer, o teste avisa.
const nome = 'Diego Soares'
const atuacao = 'Desenvolvedor de Software Full Stack, com foco em back-end .NET'
const competencias = [
  {
    titulo: 'APIs',
    texto: 'Crio APIs REST com ASP.NET Core no dia a dia.',
    ferramentas: ['ASP.NET Core'],
    cor: 'rgb(220, 232, 245)',
  },
  {
    titulo: 'Banco de dados',
    texto: 'Já criei tabelas, procedures e consultas em SQL Server.',
    ferramentas: ['SQL Server'],
    cor: neutro,
  },
  {
    titulo: 'Acesso a dados',
    texto:
      'Uso Entity Framework Core e Dapper todos os dias para criar e manter consultas e melhorar o desempenho delas.',
    ferramentas: ['Entity Framework Core', 'Dapper'],
    cor: neutro,
  },
  {
    titulo: 'Full stack',
    texto: 'Desenvolvi um sistema de gestão de logística com Angular 17+, Java, MySQL e Docker.',
    ferramentas: ['Angular 17+', 'Java', 'MySQL', 'Docker'],
    cor: 'rgb(231, 227, 246)',
  },
  {
    titulo: 'Mobile',
    texto:
      'Crio funcionalidades em Flutter no dia a dia, para um aplicativo de saúde usado por médicos e pacientes.',
    ferramentas: ['Flutter'],
    cor: neutro,
  },
  {
    titulo: 'Nuvem',
    texto: 'Trabalho com Azure App Service e Functions e criei CI/CD com testes unitários.',
    ferramentas: ['Azure App Service', 'Functions'],
    cor: 'rgb(224, 238, 230)',
  },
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
const tablet = { width: 768, height: 1024 }
const telasDosCards = [celular, tablet, { width: 1024, height: 768 }, computador]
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
      const secao = page.getByRole('region', { name: 'Competências' })
      const cards = secao.getByRole('listitem')
      await expect(cards).toHaveCount(competencias.length)
      await expect(secao.getByRole('heading', { level: 3 })).toHaveText(
        competencias.map((card) => card.titulo),
      )
      for (const [i, { titulo, texto, ferramentas }] of competencias.entries()) {
        const card = cards.nth(i)
        await expect(card.getByRole('heading', { level: 3 })).toHaveText([titulo])
        await expect(card.getByRole('paragraph')).toHaveText([texto])

        // As ferramentas se distinguem pelo peso, e não só pela cor.
        const destaques = card.locator('p strong')
        await expect(destaques).toHaveText(ferramentas)
        const pesos = await card
          .locator('p, p strong')
          .evaluateAll((lista) => lista.map((e) => Number(getComputedStyle(e).fontWeight)))
        expect(Math.min(...pesos.slice(1))).toBeGreaterThan(pesos[0])
        for (const ferramenta of ferramentas) expect(texto).toContain(ferramenta)
      }
      await expect(
        page.getByRole('region', { name: 'Tecnologias e práticas que aplico' }).getByRole('listitem'),
      ).toHaveText(tecnologias)

      await expect(page).toHaveTitle('Diego Soares: Desenvolvedor de Software Full Stack')
      await expect(page.locator('meta[name="description"]')).toHaveAttribute(
        'content',
        'Portfólio de Diego Soares, desenvolvedor full stack com foco em .NET, SQL Server, Angular, Next.js e Flutter.',
      )
      await expect(page.locator('meta[content*="noindex"]')).toHaveCount(0)



      const escondidos = await page.locator('main, main *').evaluateAll((elementos) =>
        elementos
          .filter((e) => {
            const estilo = getComputedStyle(e)
            return estilo.opacity !== '1' || estilo.visibility !== 'visible'
          })
          .map((e) => e.outerHTML.slice(0, 80)),
      )
      expect(escondidos).toEqual([])

      // Só as ilustrações ficam fora da conta. Esta parte muda a página, por isso vem por último.
      const contar = (texto: string) => texto.trim().split(/\s+/).length
      await page
        .locator('[data-ilustracao]')
        .evaluateAll((lista) => lista.forEach((e) => ((e as HTMLElement).style.display = 'none')))
      expect(contar(await secao.innerText())).toBeLessThanOrEqual(100)
      expect(contar(await page.locator('body').innerText())).toBeLessThanOrEqual(140)
      const leituraRapida = [
        await page.locator('header').innerText(),
        ...competencias.flatMap((card) => [card.titulo, ...card.ferramentas]),
      ]
      expect(contar(leituraRapida.join(' '))).toBeLessThanOrEqual(60)
    })

    for (const tela of telasDosCards) {
      test(`ilustrações em ${tela.width}px`, async ({ page }) => {
        await page.setViewportSize(tela)
        await page.goto('/')
        await page.evaluate(() => document.fonts.ready)
        await expect(page.locator('[data-ilustracao]')).toHaveCount(6)
        for (const { titulo } of competencias) {
          await test.step(titulo, async () => {
            const ilustracao = cardDe(page, titulo).locator('[data-ilustracao]')
            await expect(ilustracao).toHaveAttribute('aria-hidden', 'true')
            await expect(
              ilustracao.locator('a, button, input, select, textarea, summary, [tabindex], [role]'),
            ).toHaveCount(0)

            const pecas = ilustracao.locator('[data-peca]')
            expect(await pecas.count()).toBeGreaterThanOrEqual(3)
            expect(await pecas.count()).toBeLessThanOrEqual(5)
            await expect(ilustracao.locator('[data-peca][data-principal]')).toHaveCount(1)

            // Com o card inteiro na tela, a ilustração está montada.
            await ilustracao.evaluate((e) => e.closest('li')!.scrollIntoView({ block: 'center' }))
            await page.waitForTimeout(200)
            const textos = pecas.locator('xpath=descendant-or-self::*[text()[normalize-space()]]')
            expect(await textos.count()).toBeGreaterThan(0)
            const conferirTexto = async (texto: Locator) => {
              const cor = await texto.evaluate((e) => getComputedStyle(e).color)
              expect(contraste(cor, await texto.evaluate(fundoReal))).toBeGreaterThanOrEqual(4.5)
              const medida = await texto.evaluate((e) => {
                const trecho = document.createRange()
                trecho.selectNodeContents(e)
                const t = trecho.getBoundingClientRect()
                const cabe = (caixa: DOMRect) =>
                  t.left >= caixa.left && t.right <= caixa.right && t.top >= caixa.top && t.bottom <= caixa.bottom
                return {
                  linhas: t.height / parseFloat(getComputedStyle(e).fontSize),
                  naPeca: cabe(e.closest('[data-peca]')!.getBoundingClientRect()),
                  naIlustracao: cabe(e.closest('[data-ilustracao]')!.getBoundingClientRect()),
                }
              })
              expect(medida.linhas).toBeLessThan(2)
              expect(medida).toMatchObject({ naPeca: true, naIlustracao: true })
            }
            await Promise.all((await textos.all()).map(conferirTexto))
          })
        }
      })
    }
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

  // O botão de pausa é o último: nada em Competências recebe foco.
  await page.keyboard.press('Tab')
  expect(await page.evaluate(() => !!document.activeElement?.closest('main section'))).toBe(false)
  await expect(
    page.locator('main section :is(a, button, input, select, textarea, summary, [tabindex])'),
  ).toHaveCount(0)
})

test('teclado atravessa Competências', async ({ page }) => {
  await page.setViewportSize(computador)
  await page.goto('/')
  // Logo na abertura, o navegador pode ignorar a tecla.
  await esperarJavaScript(page)
  const secao = page.getByRole('region', { name: 'Competências' })
  for (const tecla of ['Space', 'PageDown']) {
    await page.evaluate(() => {
      ;(document.activeElement as HTMLElement | null)?.blur()
      scrollTo(0, 0)
    })
    let anterior = 0
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press(tecla)
      // A rolagem suave do navegador pode demorar para começar.
      await expect
        .poll(() =>
          page.evaluate(
            (anterior) => scrollY > anterior || scrollY >= document.documentElement.scrollHeight - innerHeight - 1,
            anterior,
          ),
        )
        .toBe(true)
      await esperarRolagemParar(page)
      anterior = await page.evaluate(() => scrollY)
    }
    expect(await secao.evaluate((e) => e.getBoundingClientRect().bottom <= innerHeight)).toBe(true)
  }
})

for (const tela of telasDosCards) {
  test(`Competências cabe em ${tela.width}px`, async ({ page }) => {
    await page.setViewportSize(tela)
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(tela.width)

    const cortados = await page
      .getByRole('region', { name: 'Competências' })
      .locator('h2, h3, p')
      .evaluateAll((lista) =>
        lista
          .filter((e) => {
            const texto = e.getBoundingClientRect()
            const caixa = (e.closest('li > *') ?? e.parentElement!).getBoundingClientRect()
            return (
              e.scrollWidth > e.clientWidth ||
              texto.left < caixa.left ||
              texto.right > caixa.right ||
              texto.top < caixa.top ||
              texto.bottom > caixa.bottom
            )
          })
          .map((e) => e.textContent),
      )
    expect(cortados).toEqual([])
  })
}

for (const tela of [celular, tablet, computador]) {
  test(`passagens de cor em ${tela.width}px`, async ({ page }) => {
    await page.setViewportSize(tela)
    await page.goto('/')
    const secao = page.getByRole('region', { name: 'Competências' })
    await expect(secao).toHaveCSS('background-color', 'rgb(255, 255, 255)')

    const faixas = secao.locator('[data-passagem]')
    await expect(faixas).toHaveCount(2)
    for (const faixa of await faixas.all()) {
      await expect(faixa).toHaveAttribute('aria-hidden', 'true')
      await expect(faixa).toBeEmpty()
    }

    const medidas = await secao.evaluate((e) => {
      const area = (alvo: Element) => {
        const { top, bottom, left, right } = alvo.getBoundingClientRect()
        return { topo: top, fim: bottom, esquerda: left, direita: right }
      }
      return {
        secao: area(e),
        fimDoTopo: document.querySelector('header')!.getBoundingClientRect().bottom,
        faixas: [...e.querySelectorAll('[data-passagem]')].map((faixa) => ({
          ...area(faixa),
          cores: getComputedStyle(faixa).backgroundImage.match(/rgb\([^)]*\)/g) ?? [],
        })),
        textos: [...document.querySelectorAll('h1, h2, h3, p, a, li')].map(area),
      }
    })
    const [entrada, saida] = medidas.faixas
    // Uma logo depois do topo e outra logo antes de Tecnologias, de ponta a ponta.
    expect(entrada.topo).toBeCloseTo(medidas.fimDoTopo, 0)
    expect(entrada.topo).toBeCloseTo(medidas.secao.topo, 0)
    expect(saida.fim).toBeCloseTo(medidas.secao.fim, 0)
    const escuro = 'rgb(16, 21, 31)'
    const branco = 'rgb(255, 255, 255)'
    expect([entrada.cores[0], entrada.cores.at(-1)]).toEqual([escuro, branco])
    expect([saida.cores[0], saida.cores.at(-1)]).toEqual([branco, escuro])
    for (const faixa of medidas.faixas) {
      expect(faixa.fim - faixa.topo).toBeGreaterThanOrEqual(96)
      expect(faixa.fim - faixa.topo).toBeLessThanOrEqual(220)
      expect([faixa.esquerda, faixa.direita]).toEqual([medidas.secao.esquerda, medidas.secao.direita])
      // Tons intermediários, para a passagem não ser brusca.
      expect(faixa.cores.length).toBeGreaterThanOrEqual(4)
      expect(medidas.textos.filter((t) => t.topo < faixa.fim && t.fim > faixa.topo)).toEqual([])
    }
  })
}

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
    [360, [1, 1, 1, 1, 1, 1]],
    [768, [2, 2, 2]],
    [1024, [3, 3]],
    [1280, [3, 3]],
  ] as const) {
    await page.setViewportSize({ width, height: 800 })
    const linhas = await lista.evaluate((e) => {
      const area = e.getBoundingClientRect()
      // O item da lista fica parado. O card é o que está dentro dele, e pode estar deslocado pela rolagem.
      const cartoes = [...e.children].map((item) => {
        const { top, right } = item.getBoundingClientRect()
        return { top, right, altura: Math.round(item.firstElementChild!.getBoundingClientRect().height) }
      })
      return [...new Set(cartoes.map((cartao) => cartao.top))].map((topo) => {
        const linha = cartoes.filter((cartao) => cartao.top === topo)
        return {
          cartoes: linha.length,
          alturas: new Set(linha.map((cartao) => cartao.altura)).size,
          sobra: Math.round(area.right - Math.max(...linha.map((cartao) => cartao.right))),
        }
      })
    })
    expect(linhas).toEqual(porLinha.map((cartoes) => ({ cartoes, alturas: 1, sobra: 0 })))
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
  await gravarDeslocamentos(page)
  await page.goto('/')
  await expect(page.locator('header button')).toHaveCount(0)

  for (const bloco of await page.getByRole('region').all()) {
    await bloco.scrollIntoViewIfNeeded()
    await page.waitForTimeout(900)
  }
  await expect(page.getByRole('region')).toHaveCount(2)
  expect(await deslocamentos(page)).toEqual([])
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

// Anota, a cada quadro desde a abertura, qualquer deslocamento de um bloco, card ou peça, ou do que os envolve.
function gravarDeslocamentos(page: Page) {
  return page.addInitScript(() => {
    const deslocamentos = new Set<string>()
    Object.assign(window, { deslocamentos })
    const anotar = () => {
      for (const bloco of document.querySelectorAll(
        'main section, main li > *, [data-peca], header :is([data-icone], [data-seta])',
      )) {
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
}

function deslocamentos(page: Page) {
  return page.evaluate(() => [
    ...(window as unknown as { deslocamentos: Set<string> }).deslocamentos,
  ])
}

for (const tela of [celular, tablet, computador]) {
  test(`movimento reduzido em Competências, ${tela.width}px`, async ({ page }) => {
    await page.setViewportSize(tela)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await gravarDeslocamentos(page)
    await page.goto('/')
    for (const { titulo } of competencias) {
      for (const avanco of [0, 0.25, 0.5, 0.75, 1]) conferirMontado(await rolarAte(page, titulo, avanco))
    }
    expect(await deslocamentos(page)).toEqual([])

    // Com a página aberta, no meio do movimento.
    for (const { titulo } of competencias) {
      await test.step(titulo, async () => {
        const altura = async () => (await lerCard(page, titulo)).y
        await rolarAte(page, titulo, 0.5)
        await page.emulateMedia({ reducedMotion: 'no-preference' })
        await expect.poll(altura).toBeGreaterThan(1)
        await page.emulateMedia({ reducedMotion: 'reduce' })
        await expect.poll(altura).toBe(0)
        conferirMontado(await rolarAte(page, titulo, 0.3))
        await page.emulateMedia({ reducedMotion: 'no-preference' })
        await expect.poll(altura).toBeGreaterThan(1)
        await page.emulateMedia({ reducedMotion: 'reduce' })
        await expect.poll(altura).toBe(0)
      })
    }
  })
}

function cardDe(page: Page, titulo: string) {
  return page
    .getByRole('region', { name: 'Competências' })
    .getByRole('listitem')
    .filter({ has: page.getByRole('heading', { name: titulo, exact: true }) })
}

/** Lê o que o card mostra neste instante. */
function lerCard(page: Page, titulo: string) {
  return cardDe(page, titulo).evaluate((item) => {
    const mover = (e: Element) => {
      const { a, b, c, d, e: x, f: y } = new DOMMatrix(getComputedStyle(e).transform)
      return { x, y, escala: a, torto: b !== 0 || c !== 0 || a !== d }
    }
    const card = item.firstElementChild!
    const area = card.getBoundingClientRect()
    // Problemas de leitura no título e no texto.
    const problemas = [...card.querySelectorAll('h3, p')].flatMap((e) => {
      const t = e.getBoundingClientRect()
      const achados: string[] = []
      for (let pai: Element = e; pai !== item; pai = pai.parentElement!) {
        const estilo = getComputedStyle(pai)
        if (estilo.opacity !== '1') achados.push('transparente')
        if (pai !== card && estilo.transform !== 'none') achados.push('movido sozinho')
      }
      if (t.left < area.left || t.right > area.right || t.top < area.top || t.bottom > area.bottom) {
        achados.push('cortado')
      }
      for (const px of [0.02, 0.5, 0.98]) {
        for (const py of [0.1, 0.5, 0.9]) {
          const [x, y] = [t.left + t.width * px, t.top + t.height * py]
          const emCima = y > 0 && y < innerHeight && document.elementFromPoint(x, y)
          if (emCima && !e.contains(emCima)) achados.push('coberto')
        }
      }
      return achados.map((achado) => `${e.tagName} ${achado}`)
    })
    const { bottom } = item.getBoundingClientRect()
    return {
      inteiro: bottom <= innerHeight,
      ...mover(card),
      pecas: [...card.querySelectorAll('[data-peca]')].map((e) => ({
        ...mover(e),
        principal: e.hasAttribute('data-principal'),
      })),
      textos: [...card.querySelectorAll('h3, p')].map((e) => {
        const { width, height } = e.getBoundingClientRect()
        return [width.toFixed(1), height.toFixed(1)].join(' x ')
      }),
      problemas,
    }
  })
}

type Card = Awaited<ReturnType<typeof lerCard>>

/** Rola até um ponto do percurso do card: 0 é quando ele começa a aparecer, e 1, quando está inteiro. */
async function rolarAte(page: Page, titulo: string, avanco: number) {
  await cardDe(page, titulo).evaluate((item, avanco) => {
    const { top, height } = item.getBoundingClientRect()
    scrollTo(0, top + scrollY + height * avanco - innerHeight)
  }, avanco)
  await esperarQuadros(page)
  return lerCard(page, titulo)
}

/** Alguns quadros, para o movimento acompanhar. Com o computador ocupado, só o tempo não garante que eles ocorreram. */
async function esperarQuadros(page: Page) {
  await page.waitForTimeout(80)
  // Sem JavaScript na página, não há quadro para esperar.
  if (await page.evaluate(() => matchMedia('(scripting: none)').matches)) return
  await page.evaluate(async () => {
    for (let i = 0; i < 4; i++) await new Promise(requestAnimationFrame)
  })
}

/** Espera a rolagem suave do navegador terminar: 10 quadros seguidos no mesmo lugar. */
function esperarRolagemParar(page: Page) {
  return page.evaluate(async () => {
    let anterior = scrollY
    for (let iguais = 0; iguais < 10; ) {
      await new Promise(requestAnimationFrame)
      iguais = scrollY === anterior ? iguais + 1 : 0
      anterior = scrollY
    }
  })
}

/** O botão de pausa só existe depois que o JavaScript assume a página. */
async function esperarJavaScript(page: Page) {
  await expect(page.locator('header button')).toBeVisible()
  await esperarQuadros(page)
}

function conferirMontado(card: Card) {
  for (const parte of [card, ...card.pecas]) {
    // Sobra menos de meio pixel, porque o navegador arredonda a medida da rolagem.
    expect(Math.hypot(parte.x, parte.y)).toBeLessThan(0.5)
    expect(Math.abs(parte.escala - 1)).toBeLessThan(0.005)
  }
}

for (const tela of [celular, tablet, computador, { width: 1280, height: 3000 }]) {
  for (const { titulo } of competencias) {
    test(`${titulo}: movimento na rolagem em ${tela.width} x ${tela.height}px`, async ({ page }) => {
      const completo = tela.width >= 1024
      await page.setViewportSize(tela)
      await page.goto('/')
      await page.evaluate(() => document.fonts.ready)
      await esperarJavaScript(page)

      const pontos = [-0.1, 0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 0.98, 1.01, 1.2]
      const descida: Card[] = []
      for (const ponto of pontos) descida.push(await rolarAte(page, titulo, ponto))
      const subida: Card[] = []
      for (const ponto of pontos.toReversed()) subida.unshift(await rolarAte(page, titulo, ponto))

      const medidas = (card: Card) =>
        [card, ...card.pecas].map(({ x, y, escala }) => [x, y, escala].map((n) => n.toFixed(2)).join(' '))
      expect(subida.map(medidas)).toEqual(descida.map(medidas))

      for (const card of [...descida, ...subida]) {
        expect(card.problemas).toEqual([])
        expect(card.textos).toEqual(descida[0].textos)
        expect(card.torto || card.pecas.some((peca) => peca.torto)).toBe(false)
        expect([card.x, card.escala]).toEqual([0, 1])
        expect(card.y).toBeGreaterThanOrEqual(0)
        expect(card.y).toBeLessThanOrEqual(completo ? 48 : 20)
        for (const peca of card.pecas) {
          const distancia = Math.hypot(peca.x, peca.y)
          expect(distancia).toBeLessThanOrEqual(completo ? 40 : peca.principal ? 16 : 0)
          expect(peca.escala).toBeGreaterThanOrEqual(completo ? 0.95 : 1)
          expect(peca.escala).toBeLessThanOrEqual(1)
        }
        if (card.inteiro) conferirMontado(card)
      }
      expect(descida.filter((card) => card.inteiro).length).toBeGreaterThanOrEqual(2)

      // O movimento existe, segue a rolagem e chega ao fim aos poucos.
      const alturas = descida.map((card) => card.y)
      expect(alturas[0]).toBe(completo ? 48 : 20)
      expect(alturas).toEqual(alturas.toSorted((a, b) => b - a))
      expect(new Set(alturas).size).toBeGreaterThan(8)
      const percursos = descida[0].pecas.map((_, i) =>
        descida.map((card) => Math.hypot(card.pecas[i].x, card.pecas[i].y)),
      )
      expect(percursos.filter((percurso) => Math.max(...percurso) > 8)).toHaveLength(
        completo ? percursos.length : 1,
      )
      if (completo) {
        // Cada peça vem de um lado e se encaixa depois da anterior.
        const lados = descida[0].pecas.map(({ x, y }) => `${Math.sign(x)} ${Math.sign(y)}`)
        expect(new Set(lados).size).toBe(lados.length)
        const chegadas = percursos.map((percurso) => percurso.findIndex((distancia) => distancia < 0.5))
        expect(chegadas).toEqual(chegadas.toSorted((a, b) => a - b))
        expect(new Set(chegadas).size).toBe(chegadas.length)
      }

      // Com a rolagem parada no meio, nada se move.
      const parado = medidas(await rolarAte(page, titulo, 0.5))
      for (let i = 0; i < 3; i++) {
        await page.waitForTimeout(150)
        expect(medidas(await lerCard(page, titulo))).toEqual(parado)
      }

      // A roda do mouse move a página na distância normal.
      const antes = await page.evaluate(() => scrollY)
      await page.mouse.move(tela.width / 2, tela.height / 2)
      await page.mouse.wheel(0, 120)
      await page.waitForTimeout(500)
      await esperarRolagemParar(page)
      expect(Math.abs((await page.evaluate(() => scrollY)) - antes - 120)).toBeLessThanOrEqual(1)

      // Saltos para o meio e o fim da página.
      for (const parte of [0.5, 1, 0, 1]) {
        await page.evaluate((parte) => scrollTo(0, (document.body.scrollHeight - innerHeight) * parte), parte)
        await esperarQuadros(page)
        const card = await lerCard(page, titulo)
        if (parte === 1) expect(card.inteiro).toBe(true)
        if (card.inteiro) conferirMontado(card)
      }
    })
  }
}

for (const tela of [tablet, computador]) {
  test(`cards da mesma linha em ${tela.width}px`, async ({ page }) => {
    const completo = tela.width >= 1024
    const colunas = completo ? 3 : 2
    await page.setViewportSize(tela)
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    await esperarJavaScript(page)
    for (let i = 0; i < competencias.length; i += colunas) {
      const linha = competencias.slice(i, i + colunas).map((card) => card.titulo)
      const alturas = async (avanco: number) => {
        await rolarAte(page, linha[0], avanco)
        return Promise.all(linha.map(async (titulo) => (await lerCard(page, titulo)).y))
      }
      if (completo) {
        // Cada coluna começa depois da anterior, e todas já se movem aos 10% do percurso.
        const [primeira, ...outras] = await alturas(0.04)
        expect(primeira).toBeLessThan(48)
        expect(outras).toEqual(outras.map(() => 48))
        expect(Math.max(...(await alturas(0.12)))).toBeLessThan(48)
        const meio = await alturas(0.5)
        expect(meio).toEqual(meio.toSorted((a, b) => a - b))
        expect(new Set(meio).size).toBe(linha.length)
      } else {
        expect(new Set((await alturas(0.5)).map((y) => y.toFixed(2))).size).toBe(1)
      }
      // Todas terminam no mesmo ponto.
      expect(Math.min(...(await alturas(0.95)))).toBeGreaterThan(0.5)
      expect(Math.max(...(await alturas(1.01)))).toBeLessThan(0.5)
    }
  })
}

test('o movimento muda em 1024px', async ({ page }) => {
  await page.goto('/')
  await esperarJavaScript(page)
  for (const width of [1023, 1024, 1023, 1024]) {
    await page.setViewportSize({ width, height: 800 })
    // A largura muda a posição do card, por isso a rolagem é refeita.
    for (const { titulo } of competencias) {
      await expect
        .poll(async () => {
          const card = await rolarAte(page, titulo, 0.05)
          return {
            movidas: card.pecas.filter((peca) => Math.hypot(peca.x, peca.y) > 1).length,
            todas: card.pecas.every((peca) => Math.hypot(peca.x, peca.y) > 1),
            passaDe20px: card.y > 20,
          }
        })
        .toEqual(
          width === 1024
            ? { movidas: await cardDe(page, titulo).locator('[data-peca]').count(), todas: true, passaDe20px: true }
            : { movidas: 1, todas: false, passaDe20px: false },
        )
    }
  }
})

for (const tela of [celular, computador]) {
  for (const avanco of [0.5, 1.2]) {
    test(`recarregar com o card em ${avanco * 100}% do percurso, ${tela.width}px`, async ({ page }) => {
      await page.setViewportSize(tela)
      // Anota, a cada quadro, quanto o card está fora do lugar enquanto aparece na tela.
      await page.addInitScript(() => {
        const desvios: Record<string, number[]> = {}
        Object.assign(window, { desvios })
        const anotar = () => {
          for (const ilustracao of document.querySelectorAll('[data-ilustracao]')) {
            const item = ilustracao.closest('li')!
            const { top, bottom } = item.getBoundingClientRect()
            const desvio = item.firstElementChild!.getBoundingClientRect().top - top
            const anotados = (desvios[item.querySelector('h3')!.textContent!] ??= [])
            if (top < innerHeight && bottom > 0 && desvio !== anotados.at(-1)) anotados.push(desvio)
          }
          requestAnimationFrame(anotar)
        }
        requestAnimationFrame(anotar)
      })
      await page.goto('/')
      for (const { titulo } of competencias) {
        await test.step(titulo, async () => {
          await rolarAte(page, titulo, avanco)
          const antes = await page.evaluate(() => scrollY)
          await page.reload()
          await page.waitForTimeout(600)
          expect(Math.abs((await page.evaluate(() => scrollY)) - antes)).toBeLessThanOrEqual(1)
          const desvios = await page.evaluate(
            (titulo) => (window as unknown as { desvios: Record<string, number[]> }).desvios[titulo],
            titulo,
          )
          if (avanco > 1) {
            expect(desvios.every((desvio) => Math.abs(desvio) < 0.5)).toBe(true)
          } else {
            expect(desvios.at(-1)).toBeGreaterThan(1)
            expect(desvios.length).toBeLessThanOrEqual(2)
            expect(Math.max(...desvios)).toBeLessThanOrEqual(48)
          }
          expect(desvios.length).toBeGreaterThan(0)
        })
      }
    })
  }
}

for (const falha of ['desligado', 'bloqueado']) {
  test.describe(`JavaScript ${falha}`, () => {
    test.use({ javaScriptEnabled: falha !== 'desligado' })

    for (const tela of [celular, computador]) {
      test(`Competências montada em ${tela.width}px`, async ({ page }) => {
        let recusados = 0
        if (falha === 'bloqueado') {
          await page.route(/\.js(\?|$)/, (rota) => {
            recusados++
            return rota.abort()
          })
        }
        await page.setViewportSize(tela)
        await page.goto('/')
        for (const { titulo } of competencias) {
          for (const avanco of [0, 0.25, 0.5, 0.75, 1, 1.2]) {
            const card = await rolarAte(page, titulo, avanco)
            conferirMontado(card)
            expect(card.problemas).toEqual([])
          }
        }
        const secao = page.getByRole('region', { name: 'Competências' })
        for (const { titulo, texto } of competencias) {
          await expect(secao.getByRole('heading', { name: titulo, exact: true })).toBeVisible()
          await expect(secao.getByText(texto, { exact: true })).toBeVisible()
        }
        await expect(secao.locator('[data-ilustracao]')).toHaveCount(6)
        for (const ilustracao of await secao.locator('[data-ilustracao]').all()) {
          await expect(ilustracao).toBeVisible()
        }
        for (const peca of await secao.locator('[data-peca]').all()) await expect(peca).toBeVisible()
        if (falha === 'bloqueado') expect(recusados).toBeGreaterThan(0)
      })
    }
  })
}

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

  const secao = page.getByRole('region', { name: 'Competências' })
  for (const { titulo, cor } of competencias) {
    expect(await cardDe(page, titulo).locator('h3').evaluate(fundoReal)).toBe(cor)
  }
  const textos = secao.locator('h2, h3, p, strong')
  await expect(textos).toHaveCount(1 + 2 * 6 + competencias.flatMap((card) => card.ferramentas).length)
  for (const texto of await textos.all()) {
    const cor = await texto.evaluate((e) => getComputedStyle(e).color)
    expect(contraste(cor, await texto.evaluate(fundoReal))).toBeGreaterThanOrEqual(4.5)
  }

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

// Proteção: a seção clara fica logo acima e não pode mudar o fundo, a lista nem a entrada de Tecnologias.
test('Tecnologias continua como antes', async ({ page }) => {
  await page.setViewportSize(computador)
  await page.goto('/')
  const secao = page.getByRole('region', { name: 'Tecnologias e práticas que aplico' })
  const itens = secao.getByRole('listitem')
  // Posição na página, sem depender da rolagem.
  const altura = () => secao.evaluate((e) => e.getBoundingClientRect().top + scrollY)

  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(16, 21, 31)')
  expect(await secao.evaluate(fundoReal)).toBe('rgb(16, 21, 31)')

  // Fora da tela, espera 28px abaixo do lugar final.
  await page.waitForTimeout(300)
  const antes = await altura()
  const final = await secao.evaluate((e) => {
    let topo = 0
    for (let p: Element | null = e; p; p = (p as HTMLElement).offsetParent) topo += (p as HTMLElement).offsetTop
    return topo
  })
  expect(Math.abs(antes - final - 28)).toBeLessThan(1)

  await secao.scrollIntoViewIfNeeded()
  await expect.poll(async () => Math.abs((await altura()) - final)).toBeLessThan(1)
  await expect(itens).toHaveCount(12)
  for (const item of await itens.all()) {
    await item.scrollIntoViewIfNeeded()
    await expect(item).toBeInViewport({ ratio: 1 })
  }

  // Não se repete: nenhum quadro sai do lugar ao subir e descer de novo.
  await page.waitForTimeout(900)
  const desvio = await secao.evaluate(async (e) => {
    const quadro = () => new Promise(requestAnimationFrame)
    const parado = e.getBoundingClientRect().top + scrollY
    let maior = 0
    for (const destino of [0, document.body.scrollHeight, 0, document.body.scrollHeight]) {
      scrollTo(0, destino)
      for (let i = 0; i < 20; i++) {
        await quadro()
        maior = Math.max(maior, Math.abs(e.getBoundingClientRect().top + scrollY - parado))
      }
    }
    return maior
  })
  expect(desvio).toBeLessThan(0.1)
})

/** Primeira cor de fundo sólida atrás do elemento. */
function fundoReal(elemento: Element) {
  for (let e: Element | null = elemento; e; e = e.parentElement) {
    const cor = getComputedStyle(e).backgroundColor
    if (cor !== 'rgba(0, 0, 0, 0)') return cor
  }
  return 'nenhum'
}
