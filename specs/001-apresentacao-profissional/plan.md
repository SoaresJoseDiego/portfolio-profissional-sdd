# Plano de Implementação: Apresentação Profissional Inicial

**Branch**: `feature/home` | **Data**: 2026-12-31 | **Atualizado em**: 2027-01-01 | **Spec**: [spec.md](./spec.md)

## Resumo

Uma página única, em português do Brasil, que mostra quem é Diego, o que ele faz, as tecnologias e
práticas que aplica e como falar com ele. O build gera HTML estático, sem banco de dados, API ou
login. Os textos ficam em um arquivo só, e a página é montada com três blocos independentes: Topo,
Competências e Tecnologias.

As Etapas 1 a 6 já foram implementadas, com a Direção B. Esta atualização acrescenta a Etapa 7: o topo
passa a ter conteúdo centralizado, ícones flutuantes, botão de pausa e indicador de rolagem (RF-017 a
RF-030). A publicação passa a ser a Etapa 8.

## Decisões de Diego

Esta tabela é o registro das aprovações, inclusive a exigida pelo CS-007.

| Decisão | Recomendação | Quando | Resposta e data |
|---------|--------------|--------|-----------------|
| Direção visual: A (clara) ou B (escura) | Decidir vendo as duas | Fim da Etapa 1 | B (escura), 2026-12-31 |
| Ícones nas etiquetas: com ou sem | Decidir vendo as duas versões | Fim da Etapa 1 | Com ícones, 2026-12-31 |
| Título do bloco de tecnologias | Ver RF-005 | Definido | "Tecnologias e práticas que aplico", 2026-12-31 |
| Topo animado, no estilo da referência | Ver [Topo Animado](#topo-animado) | Definido na spec | Aprovado como requisito, 2027-01-01 |
| Siglas no lugar dos símbolos que as marcas não permitem. No celular, os cinco ícones seriam siglas | Aceitar | Antes de implementar a Etapa 7 | Pendente |
| Visual do topo pronto, no celular e no computador | Decidir vendo a página | Fim da Etapa 7 | Pendente |
| Hospedagem: Vercel ou Cloudflare Pages, e forma de publicar: envio da pasta `out` ou repositório conectado | Vercel | Na Etapa 8, antes de publicar | Pendente |
| Textos da página, título e descrição de busca, e nomes do botão de pausa | Ver [data-model.md](./data-model.md) | Na Etapa 8, antes de publicar | Pendente |

## Contexto Técnico

As tecnologias abaixo valem para o projeto inteiro.

**Linguagem**: TypeScript 6.0.3

**Dependências principais**: Next.js 16.5.3 (App Router), React 19.3.1, Tailwind CSS 4.3.5,
lucide-react 1.98.0, motion 15.1.0

**Armazenamento**: nenhum

**Testes**: Playwright com axe

**Ambiente**: Node.js 24 no desenvolvimento (mínimo do Next.js: 20.9). Navegadores: Chrome e Edge
111+, Safari 16.4+, Firefox 128+

**Tipo de projeto**: site estático

**Meta de desempenho**: nota 90 ou mais no Lighthouse para celular

**Limites**: WCAG 2.2 AA, largura mínima de 360px, um tema só

**Tamanho**: 1 página, 3 blocos

As versões são compatíveis, com duas travas: **TypeScript 6.0.x**, porque o lint do Next.js 16 ainda
não aceita o TypeScript 7, e **ESLint 9**, porque três plugins desse lint não declaram suporte ao
ESLint 10. As fontes estão em [research.md](./research.md).

### Dependências e justificativas

| Pacote | Uso | Justificativa |
|--------|-----|---------------|
| `next`, `react`, `react-dom` | Site | Escolha de Diego: HTML pronto e prática de React |
| `lucide-react` | Site | Escolha de Diego: ícones prontos e no mesmo estilo, sem desenhar cada um |
| `motion` | Site | Escolha de Diego: entrada dos blocos e do topo, reação ao mouse e prática de animação em React. Abaixo de 90 no Lighthouse, a animação é simplificada antes de sair |
| `tailwindcss`, `@tailwindcss/turbopack` | Desenvolvimento | Escolha de Diego. O segundo liga o Tailwind ao Turbopack, padrão do Next.js 16 |
| `typescript`, `@types/node`, `@types/react`, `@types/react-dom` | Desenvolvimento | Tipos exigidos por um projeto Next.js com TypeScript |
| `eslint`, `eslint-config-next` | Desenvolvimento | A constitution exige lint, e o Next.js 16 não traz mais o comando `next lint` |
| `@playwright/test` | Desenvolvimento | Testa teclado, foco e largura de 360px em um navegador real |
| `@axe-core/playwright` | Desenvolvimento | Faz a verificação automática de acessibilidade do CS-004 |
| `serve` | Desenvolvimento | Serve a pasta `out`, para testar os arquivos que serão publicados |

A atualização do topo não acrescenta nenhuma dependência. Não entram bibliotecas de componentes nem de
fontes. A fonte usa `next/font`, do próprio Next.js.

## Verificação da Constitution

| Princípio | Como o plano atende | Situação |
|-----------|---------------------|----------|
| I. Conteúdo Verdadeiro | Os textos vêm da spec ou do [modelo de conteúdo](./data-model.md), e a publicação depende da aprovação registrada acima | Atende |
| II. Privacidade | O arquivo de conteúdo só tem o que a página mostra, e não há senhas nem chaves | Atende |
| III. Dados Válidos | Não há envio de dados | Não se aplica |
| IV. Acessibilidade | HTML semântico, foco visível, respeito ao movimento reduzido, botão de pausa para o movimento contínuo (WCAG 2.2.2), teste com axe e conferência manual | Atende |
| V. Celular e Desempenho | Teste em 360px e Lighthouse antes e depois do topo animado. Abaixo de 90, a animação é simplificada por passos | Atende |
| VI. Simplicidade | Três blocos, dois componentes de animação com papéis diferentes, ícones do Lucide reaproveitados e nenhuma dependência nova | Atende |
| VII. Qualidade | Build, lint e testes ao fim de cada etapa com código | Atende |

Resultado igual antes da pesquisa e depois do desenho. Não há violações a justificar.

## Direções Visuais

Escolhida a Direção B em 2026-12-31. A Direção A fica só como registro.

As duas usam o mesmo conteúdo e a mesma ordem. As cores e fontes são o ponto de partida dos
protótipos. Das referências vêm só princípios gerais, sem textos, marcas, imagens ou painéis.

### Direção A, clara: "Camadas"

- **Ideia marcante**: faixas largas e translúcidas que se sobrepõem no topo, como as camadas de um
  sistema, dos dados até a tela. São feitas só com CSS, sem imagem para baixar.
- **Composição**: topo centralizado, nome muito grande e bastante espaço. Cada competência ocupa um
  cartão amplo, com um ícone pequeno.
- **Fonte**: Schibsted Grotesk.
- **Cores**: fundo `#FBFCFE`, tinta `#101B3B`, apoio `#3F4965`, anil `#2B46C8` para links e foco,
  faixas `#C9D3FF` e `#CFEFE3`.
- **Menor contraste de texto**: 5,06:1 (anil sobre a faixa lilás).

```text
┌──────────────────────────────┐
│ ~~~~~~~ faixas suaves ~~~~~~ │
│         Diego Soares         │
│  Desenvolvedor de Software…  │
│      LinkedIn   GitHub       │
├──────────────────────────────┤
│         Competências         │
│  ┌──────────┐  ┌──────────┐  │
│  └──────────┘  └──────────┘  │
│  ┌──────────┐  ┌──────────┐  │
│  └──────────┘  └──────────┘  │
│ Tecnologias e práticas que…  │
│     (tag) (tag) (tag)        │
└──────────────────────────────┘
```

### Direção B, escura: "Esquema"

- **Ideia marcante**: um ícone de linha grande em cada cartão de competência, com traço fino, no
  lugar dos desenhos próprios.
- **Composição**: o topo é centralizado (ver [Topo Animado](#topo-animado)), e os outros blocos são
  alinhados à esquerda. O título tem duas partes: o nome em branco e maior, e a
  atuação em cinza logo abaixo. Em telas estreitas, a atuação quebra em mais linhas.
- **Fonte**: Archivo, com o nome em largura expandida.
- **Cores**: fundo `#10151F`, cartões `#19202D`, branco `#F5F7FA`, cinza `#A3ACBC`, traço `#7C8798`,
  foco `#FFD166`.
- **Menor contraste de texto**: 7,14:1 (cinza sobre o cartão). O traço tem 4,49:1 e só é usado nos
  ícones. Mesmo para gráficos com significado, o WCAG pede só 3:1.

```text
┌──────────────────────────────┐
│ [ícone] Diego Soares [ícone] │
│  Desenvolvedor de Software…  │
│     [LinkedIn] [GitHub]      │
├──────────────────────────────┤
│ Competências                 │
│ ┌────────────┐┌────────────┐ │
│ │ (ícone)    ││ (ícone)    │ │
│ │ Criar APIs…││ Acessar…   │ │
│ └────────────┘└────────────┘ │
│ (mais dois cartões)          │
│ Tecnologias e práticas que…  │
│ (tag) (tag) (tag)            │
└──────────────────────────────┘
```

### Regras das duas

- O nome é a informação de maior destaque (RF-001).
- Nome, atuação e os dois links cabem sem rolar em 360 x 640px (CS-002).
- Sem numeração nos cartões, pois as competências não são uma sequência.
- O topo tem animação só na Direção B, conforme a spec de 2027-01-01.
- Na página, os cartões ficam em uma coluna no celular e em duas nas telas maiores.

## Ícones

Esta seção vale para cartões, etiquetas e controles. Os do topo estão em
[Ícones do topo](#ícones-do-topo).

Os ícones vêm do `lucide-react`, são decorativos e nunca substituem o texto.

| Onde | Ícones propostos |
|------|------------------|
| Criar APIs | `Webhook` |
| Acessar e modelar dados | `TableProperties` |
| Acessar dados com SQL Server | `Database` |
| Criar telas | `MonitorSmartphone` |
| Etiquetas, um por tipo de tecnologia | `Server` (C#/.NET, ASP.NET), `Cloud` (Azure), `Database` (Entity Framework Core, Dapper, SQL Server), `AppWindow` (React, Next.js, Angular, JavaScript/TypeScript), `Smartphone` (Flutter), `FileText` (Spec-Driven Development) |
| Botão de pausa e indicador de rolagem | `Pause`, `Play` e `ChevronDown` |

- **Etiquetas**: o Lucide não tem logos de tecnologias, então o ícone indica só o tipo. Diego aprovou
  as etiquetas com ícone.

## Topo Animado

Atende aos RF-017 a RF-030. A referência é
[Framer Plugins](https://supahero.io/hero/framer-plugins), e dela vem só a organização: conteúdo no
centro e blocos de tamanhos variados nas laterais.

```text
Computador (a partir de 1024px)            Celular e tablet
┌──────────────────────────────────┐       ┌────────────────────┐
│ [JS]                       [TS]  │       │  [.NET]   [SQL]    │
│     [C#]                [SQL]    │       │      [C#]          │
│ [.NET]     Diego            [Ng] │       │       Diego        │
│            Soares      [Az]      │       │       Soares       │
│    [N]   Desenvolvedor…          │       │   Desenvolvedor…   │
│        [LinkedIn] [GitHub] [SDD] │       │ [LinkedIn][GitHub] │
│  [Fl]                            │       │   [Az]     [Fl]    │
│                ⌄              ⏸  │       │         ⌄       ⏸  │
└──────────────────────────────────┘       └────────────────────┘
```

O desenho mostra a ideia, não as posições finais.

### Posição e tamanho

- **Áreas reservadas**: o topo é uma grade. No computador, são três colunas: ícones, conteúdo e ícones.
  No celular, são faixas: ícones, conteúdo, ícones e controles. Os ícones nunca saem da sua área, e por
  isso não cobrem o conteúdo nem com o texto ampliado (RF-023, CS-008).
- **Folga**: a área de cada ícone inclui a flutuação (até 8px), a reação ao mouse (até 10px) e a entrada.
- **Corte entre os dois desenhos**: 1024px. Abaixo disso, inclusive em tablets, valem os cinco ícones.
  Os outros cinco ficam ocultos e seus arquivos não são baixados.
- **Tamanhos iniciais**: 64 a 120px no computador e 48 a 56px no celular. Se faltar espaço em
  360 x 640px, os ícones diminuem primeiro.
- **Altura**: no mínimo `100svh`, e cresce se o conteúdo não couber (RF-028).
- **Nome**: fica menor que o atual, em até duas linhas, para abrir espaço às laterais. Continua sendo o
  maior texto da página.
- **Camadas**: os ícones ficam atrás do conteúdo e não recebem clique nem toque.

### Quem faz cada movimento

| Movimento | Feito por | Detalhe |
|-----------|-----------|---------|
| Flutuação | CSS | Contínua, de 5 a 7 segundos por ciclo, com tempos diferentes. Muda só `transform` |
| Indicador de rolagem | CSS | Poucos pixels para baixo e para cima |
| Entrada | Motion | Uma vez, em menos de 1 segundo. Muda posição e tamanho, nunca a transparência |
| Reação ao mouse | Motion | Só com mouse e no desenho de computador. Cada ícone se desloca conforme seu tamanho |

Cada ícone tem duas camadas: a de fora é do Motion e a de dentro é do CSS. Assim, um não apaga o
`transform` do outro. Nome, atuação e links ficam fora dessas camadas e não se movem.

### Estados

O estado fica em um só lugar e controla os quatro movimentos.

| Estado | Quando | Botão |
|--------|--------|-------|
| `parado` | No HTML inicial, sem JavaScript ou com movimento reduzido | Não aparece |
| `ativo` | Depois que o JavaScript carrega, se o sistema não pede menos movimento | "Pausar animação" |
| `pausado` | Depois de acionar o botão | "Retomar animação" |

- **Pausar**: a flutuação e o indicador param onde estão (`animation-play-state: paused`), a entrada é
  pausada e a reação ao mouse é congelada na posição atual (CS-010).
- **Retomar**: tudo continua de onde parou.
- **Botão**: usa os ícones `Pause` e `Play` do Lucide, com nome em `aria-label`. Tem 44 x 44px, fica no
  canto inferior direito e vem depois dos dois links na ordem da tecla Tab. Não usa `aria-pressed`,
  porque o nome já muda.
- **Movimento reduzido**: a preferência é acompanhada também com a página aberta. Uma regra de CSS
  anula entrada, flutuação e indicador, para que nada salte antes de o JavaScript carregar.
- **Sem JavaScript**: uma regra com `@media (scripting: none)` deixa os ícones no lugar final. Navegadores
  sem esse recurso mostram os ícones poucos pixels fora do lugar, mas visíveis e parados.

### Ícones do topo

O bloco 3D é desenhado com CSS: degradê, luz na borda e sombra fixa. O efeito fica no bloco, e o símbolo
dentro dele não é alterado. As regras de cada marca e as fontes estão em
[research.md](./research.md#11-ícones-das-tecnologias-e-marcas).

| Tecnologia | O que aparece | Motivo |
|------------|---------------|--------|
| JavaScript | Símbolo, do Devicon | Logo com licença MIT |
| TypeScript | Símbolo, do pacote oficial | O uso é permitido. O azul do Devicon é diferente do oficial |
| Angular | Símbolo, do Devicon | Licença CC BY 4.0, que pede crédito |
| Next.js | Símbolo, do Devicon | Permitido onde só aparecem ícones de várias marcas |
| .NET * | Sigla ".NET" | O logo pede 50px no mínimo e margem livre, o que não cabe no celular |
| C# * | Sigla "C#" | O ícone oficial não pode receber nenhum adorno, como o bloco 3D |
| SQL Server * | Sigla "SQL" | A Microsoft não permite seus logos e ícones sem licença |
| Azure * | Sigla "Az" | Mesma regra da Microsoft, que também proíbe animar |
| Flutter * | Sigla "Fl" | O logo não pode ser elemento principal no topo de um site pessoal e exige aviso legal |
| Spec-Driven Development | Sigla "SDD" | O Spec Kit só publica o logo em `.webp`, sem regra de uso da marca |

\* Aparecem também no celular. **Com isso, os cinco ícones do celular são siglas.**

- As siglas usam cores próprias do site, sem imitar os logos, e contraste mínimo de 4,5:1.
- Os quatro símbolos são arquivos locais em `public/icones/`, exibidos com `next/image`, que serve
  arquivos `.svg` sem conversão. Como são arquivos separados, os degradês de um não afetam os do outro.
- `public/icones/licencas.txt` guarda os créditos e as licenças.
- Baixar os arquivos faz parte da implementação. O Devicon não vira dependência: são só três arquivos.

### Botões do LinkedIn e do GitHub

| Botão | Fundo | Texto | Contraste do texto | Contorno sobre a página |
|-------|-------|-------|--------------------|-------------------------|
| LinkedIn, primário | `#0A66C2` | `#FFFFFF` | 5,69:1 | O próprio fundo, 3,21:1 |
| GitHub, secundário | `#232925` | `#FFFFFF` | 14,84:1 | Borda `#7C8798`, 5,03:1 |

- O fundo do GitHub tem só 1,23:1 sobre a página. Por isso, a borda é obrigatória.
- **Com o mouse em cima**: a borda fica branca. Fundo e texto não mudam, e o contraste é o mesmo.
- **Com foco**: o contorno `#FFD166` atual, afastado 3px, tem 12,67:1 sobre a página.
- **Só texto, sem símbolo**: as duas marcas permitem o símbolo em um link para o perfil, mas pedem para
  não combiná-lo com palavras. Como o RF-010 exige o nome em texto, o símbolo fica de fora.

### Se a nota ficar abaixo de 90

O Lighthouse para celular é medido 3 vezes antes e 3 vezes depois do topo, e vale a nota do meio. Abaixo
de 90, aplica-se um passo por vez, medindo de novo:

1. Trocar as sombras dos blocos por uma mais simples.
2. Carregar a reação ao mouse só no computador e trocar a entrada pelo `useAnimate` mínimo do Motion.
3. No celular, flutuar cada faixa de ícones como um grupo só, em vez de cada ícone.
4. Mostrar a Diego as notas e propor tirar a entrada no celular e, por último, o Motion.

O passo 4 muda requisitos da spec (RF-019 e RF-020), então só acontece com a aprovação de Diego. Se a
nota já estava abaixo de 90 antes do topo, a causa é outra e é corrigida primeiro.

## Animação dos Outros Blocos

Já implementada e mantida.

- **O que se move**: os blocos de Competências e Tecnologias sobem poucos pixels, uma única vez,
  quando entram na tela. Cada bloco se move inteiro, sem efeito cartão por cartão.
- **Sem JavaScript**: a animação muda só a posição, nunca a transparência. O `motion` grava o estado
  inicial no HTML, então um bloco que começasse transparente ficaria invisível sem JavaScript. Com
  essa regra, o conteúdo aparece sempre, no máximo alguns pixels abaixo do lugar final.
- **Movimento reduzido**: com `reducedMotion="user"`, o `motion` desliga animações de posição quando
  o sistema pede menos movimento, mas o bloco ainda poderia saltar da posição inicial para a final.
  Por isso, uma regra de CSS anula o deslocamento nesse caso, e o bloco já aparece no lugar final.
- **Componente de cliente**: `entrada.tsx`, que envolve os dois blocos. Eles continuam sendo
  componentes de servidor.

## Etapas

Cada etapa termina com algo que Diego consegue conferir. A partir da Etapa 2, build, lint e os testes
existentes passam antes de seguir. As Etapas 1 a 6 estão implementadas. As conferências de Diego que
faltam estão em [tasks.md](./tasks.md).

| Etapa | O que é feito | Como Diego confere |
|-------|---------------|--------------------|
| 1. Direções | Dois protótipos em HTML, com a skill `frontend-design`, os textos reais, os ícones e uma prévia da animação, em 360px e no computador | Abre os dois no navegador, **escolhe um** e decide se as etiquetas têm ícone. Sem a escolha, a Etapa 2 não começa |
| 2. Base | Projeto Next.js, estilos da direção escolhida, arquivo de conteúdo, título e descrição de busca | Lê todos os textos em um arquivo só e abre a página ainda sem os blocos |
| 3. Topo | Nome, atuação e links, com os testes de links e de 360px | Usa os links com mouse, toque e teclado |
| 4. Competências | Quatro cartões com ícones, e o teste de conteúdo | Compara com o RF-003 |
| 5. Tecnologias | Doze etiquetas, com ícones se aprovados, ampliando o teste de conteúdo, e o teste de acessibilidade na página completa | Compara com o RF-004 |
| 6. Animação | Lighthouse sem animação, entrada dos dois blocos com `motion`, teste de movimento reduzido e nova medição | Vê o movimento, testa com movimento reduzido e compara as duas notas |
| 7. Topo animado | Lighthouse antes. Topo centralizado e botões, ícones e blocos 3D, movimento com pausa, testes novos e Lighthouse depois | Vê o topo no celular e no computador, usa a pausa com mouse, toque e teclado e compara as notas |
| 8. Publicação | Conferência final, escolha da hospedagem, **aprovação dos textos** e publicação. Depois: inspeção no Google Search Console (RF-012, CS-006) | Segue o [quickstart.md](./quickstart.md) |

Os protótipos são descartáveis: servem para a escolha e guiam o visual dos blocos. São apagados no fim
da Etapa 5, com o aval de Diego. O código deles não vai para a página sem ser revisto.

## Testes

São sete testes, todos em um arquivo: cinco já existem e dois são novos. Não há testes de unidade, porque a página não tem regra de
negócio.

| Teste | Por que existe |
|-------|----------------|
| **Conteúdo**: nome, atuação, 4 competências, 12 tecnologias e práticas, idioma, título e descrição. Roda com e sem JavaScript, e confere que nada está transparente nem bloqueia a indexação. Conta as palavras visíveis: no máximo 100 (CS-001) | Um texto que some ou muda sem querer afeta o objetivo central e a verdade do conteúdo. A animação não pode esconder nada, e um bloqueio tiraria a página das buscas. O limite de palavras protege a leitura em 30 segundos |
| **Links**: endereço exato, nome acessível, alcance por Tab e foco visível. **Ampliar**: o botão de pausa é o próximo na ordem | Um link errado faz Diego perder o contato, e o erro não aparece no build |
| **Tela de 360 x 640px**: sem rolagem horizontal. Nome, atuação e os links do LinkedIn e do GitHub visíveis sem rolar (CS-002). **Ampliar** com o botão de pausa e o indicador (RF-025, RF-029) | Um ajuste visual pode quebrar o celular sem ninguém notar no computador |
| **Movimento reduzido**: com essa preferência ligada, os dois blocos já aparecem no lugar final e não saem dele. **Ampliar** com os ícones, o indicador, o mouse e a ausência do botão (CS-009) | A spec exige que nada se mova, e um salto de poucos pixels é difícil de notar a olho |
| **Ícones sem cobrir nada (novo)**: em 360 x 640px, 1024 x 768px e 1280 x 800px, em vários pontos da flutuação e com o mouse nos cantos. Também confere dez ícones no computador e cinco no celular (CS-008, RF-022) | Uma sobreposição pode durar só um instante do ciclo e passar despercebida |
| **Pausa (novo)**: aciona pelo teclado, move o mouse, confere que nada mudou de lugar e retoma. Confere os dois nomes do botão (CS-010) | São vários movimentos diferentes, e um deles pode continuar depois da pausa |
| **Acessibilidade com axe**: regras do WCAG até o nível AA | Pega erros de contraste, nomes e estrutura a cada mudança |

O teste dos ícones avança a animação de CSS direto para cada ponto, sem esperar o ciclo inteiro. O teste
de conteúdo continua valendo sem mudança: com as siglas, a página tem cerca de 75 palavras.

O teste de links não abre o GitHub nem o LinkedIn, pois falharia por motivos externos. O destino real
é conferido à mão. Lighthouse, texto em 200% e leitor de tela também são manuais.

## Publicação

| Critério | Vercel (Hobby) | Cloudflare Pages (Free) |
|----------|----------------|-------------------------|
| Custo | US$ 0 | Plano gratuito |
| Tráfego | 100 GB e 1 milhão de requisições por mês | A página de limites não informa um teto |
| Builds | 100 publicações por dia | 500 builds por mês, um por vez |
| Ao passar do limite | O projeto pode ser pausado | Não informado nas páginas consultadas |
| Uso permitido | Só pessoal ou não comercial | Nenhuma restrição nas páginas consultadas |
| Prévias | Fora dos buscadores por padrão | Fora dos buscadores por padrão |
| Next.js | Feito pela mesma empresa | Usa o modelo pronto de HTML estático |

**Recomendação: Vercel**, por exigir menos configuração e porque os limites sobram para uma página
pequena. O ponto de atenção é o uso não comercial: um portfólio pessoal parece se encaixar, mas, se o
site passar a vender serviços, a Cloudflare vira a melhor escolha.

A troca é simples, porque o build gera arquivos estáticos que funcionam nas duas.

**Cuidado**: com o repositório conectado, um envio para a branch principal publica o site. Por isso,
o merge em `main` só acontece depois da aprovação dos textos.

## Estrutura do Projeto

### Documentação

```text
specs/001-apresentacao-profissional/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/pagina.md
├── checklists/requirements.md
├── prototipos/             # temporária, aguarda o aval de Diego para sair
└── tasks.md                # criado pelo /speckit-tasks
```

### Código

```text
src/
├── app/
│   ├── layout.tsx          # idioma, fonte, título e descrição
│   ├── page.tsx            # monta os três blocos e aplica a entrada
│   └── globals.css         # Tailwind, cores, foco, blocos 3D e flutuação
├── blocos/
│   ├── topo.tsx            # nome, atuação e botões (muda na Etapa 7)
│   ├── cena.tsx            # novo, de cliente: ícones, indicador, pausa e movimento
│   ├── competencias.tsx
│   ├── tecnologias.tsx
│   └── entrada.tsx         # de cliente: entrada dos outros dois blocos
└── conteudo/
    └── perfil.ts           # todos os textos sobre Diego
tests/
└── pagina.spec.ts
public/
└── icones/                 # novo: quatro símbolos em SVG e licencas.txt
.gitignore
package.json                # e package-lock.json
tsconfig.json
next.config.ts
eslint.config.mjs
playwright.config.ts
```

**Decisões de estrutura**:

- Cada bloco recebe só os dados que mostra e não depende dos outros.
- Os três blocos são componentes de servidor. No código do projeto, só `entrada.tsx` e `cena.tsx`
  são de cliente.
- `cena.tsx` não reaproveita `entrada.tsx`, porque um reage à rolagem e o outro ao mouse e à pausa.
- Nome, atuação e links ficam no `topo.tsx`, fora do componente de cliente, e não dependem de JavaScript.
- Se o Google pedir um arquivo de verificação, ele também fica em `public/`.
- O `lucide-react` marca os próprios ícones como componentes de cliente. Por isso, eles levam um pouco
  de JavaScript ao navegador, mas já saem prontos no HTML e aparecem sem ele.
- A escolha dos ícones fica nos blocos, porque é visual. O arquivo de conteúdo guarda só textos.
- Os arquivos da base são criados à mão, porque o gerador do Next.js pode recusar uma pasta que já tem
  conteúdo.
- Tailwind, TypeScript e lint olham só para o código do site. Sem isso, os exemplos de código em
  `.agents` e `.claude` poderiam gerar estilos inúteis e erros de lint.

## Riscos

| Risco | Como tratar |
|-------|-------------|
| Nome, atuação, botões, cinco ícones e controles não cabem em 360 x 640px | Diminuir primeiro os ícones, como pede a spec, e conferir com o teste desse tamanho |
| A referência polar.sh não pôde ser vista | A Direção B segue a descrição de Diego, que confere o protótipo |
| Atualizar para TypeScript 7 ou ESLint 10 quebra o lint | Manter as versões travadas até o `eslint-config-next` aceitar |
| O topo animado pode baixar a nota, que hoje é 100 | Medir antes e depois, e seguir os [passos de simplificação](#se-a-nota-ficar-abaixo-de-90) |
| Uma marca pode mudar suas regras | Conferir as fontes de novo na hora de baixar os símbolos. Se o uso deixar de ser permitido, trocar pela sigla |
| Siglas podem ser menos reconhecidas que símbolos, principalmente no celular | Diego decide antes da Etapa 7. Os nomes completos continuam na lista do RF-004 |
| Os ícones podem chamar mais atenção que o nome | Movimento pequeno e conferência visual de Diego no fim da Etapa 7 |
| Ícones repetidos nas etiquetas podem atrapalhar | Comparar com e sem ícone no protótipo |
| Parecer que as tecnologias são as do site | O título do bloco é "Tecnologias e práticas que aplico" (RF-005) |
