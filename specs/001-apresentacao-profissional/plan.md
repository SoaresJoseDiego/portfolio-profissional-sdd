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

A seção Competências foi refeita depois, na [feature 002](../002-reformular-competencias/plan.md): seis cards, fundo branco, ilustrações e movimento que
acompanha a rolagem. Este plano resume o resultado, e os detalhes estão no plano dela.

## Decisões de Diego

Esta tabela é o registro das aprovações, inclusive a exigida pelo CS-007.

| Decisão | Recomendação | Quando | Resposta e data |
|---------|--------------|--------|-----------------|
| Direção visual: A (clara) ou B (escura) | Decidir vendo as duas | Fim da Etapa 1 | B (escura), 2026-12-31 |
| Ícones nas etiquetas: com ou sem | Decidir vendo as duas versões | Fim da Etapa 1 | Com ícones, 2026-12-31 |
| Título do bloco de tecnologias | Ver RF-005 | Definido | "Tecnologias e práticas que aplico", 2026-12-31 |
| Topo animado, no estilo da referência | Ver [Topo Animado](#topo-animado) | Definido na spec | Aprovado como requisito, 2027-01-01 |
| Símbolos de .NET, C#, SQL Server, Azure e Flutter no topo, no computador e no celular, mesmo com as restrições das marcas | Ver [risco aceito](./research.md#risco-conhecido-e-aceito) | Definido | Usar os símbolos, com o risco aceito, 2027-01-01 |
| Símbolo de Spec-Driven Development no topo: logo do Spec Kit ou sigla | Sigla, por ser uma prática | Definido | Logo oficial do Spec Kit, sem alteração, 2027-01-01 |
| Aviso curto e visível de que o site não tem vínculo com as marcas | Incluir, porque o Flutter pede um aviso. Ver [Sem sugerir parceria](#sem-sugerir-parceria) | Definido | Não incluir, 2027-01-01 |
| Símbolo do Next.js no topo, mesmo com a regra da Vercel que pede uma frase visível e autorização para parte dos usos | Trocar pela sigla "N". Ver [risco aceito](./research.md#risco-conhecido-e-aceito) | Definido | Manter o símbolo, com o risco aceito e sem frase visível, 2027-01-01 |
| Visual do topo pronto, no celular e no computador | Decidir vendo a página | Fim da Etapa 7 | Aprovado, 2027-01-01 |
| Hospedagem: Vercel ou Cloudflare Pages, e forma de publicar: envio da pasta `out` ou repositório conectado | Vercel | Na Etapa 8, antes de publicar | Pendente |
| Cinco competências e descrição de busca novas | Ver [data-model.md](./data-model.md) | Definido | Aprovadas e confirmadas como verdadeiras, 2027-01-01 |
| Visual das cinco competências, e etiqueta "ASP.NET" ou "ASP.NET Core" | Decidir vendo a página | Antes da T035 | Aprovado, com a etiqueta "ASP.NET" mantida, 2027-01-01 |
| Outros textos da página, título de busca e nomes do botão de pausa | Ver [data-model.md](./data-model.md) | Na Etapa 8, antes de publicar | Pendente |
| Publicar antes ou depois da nova seção Competências | Depois | Definido | Só depois da [feature 002](../002-reformular-competencias/plan.md), 2027-01-01 |
| Quando publicar o site | – | Definido | Só no fim do projeto, 2027-01-01 |
| Merge de `feature/competencias` na `main`, que já inclui `feature/home` | Só depois da aprovação dos textos | Na Etapa 8 | Pendente |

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
| `motion` | Site | Escolha de Diego: entrada de Tecnologias e do topo, movimento de Competências na rolagem, reação ao mouse e prática de animação em React. Abaixo de 90 no Lighthouse, a animação é simplificada antes de sair |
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
| VI. Simplicidade | Três blocos, três componentes de animação com papéis diferentes, ícones do Lucide reaproveitados e nenhuma dependência nova | Atende |
| VII. Qualidade | Build, lint e testes ao fim de cada etapa com código | Atende |

Resultado igual antes da pesquisa e depois do desenho. Não há violações a justificar.

## Direções Visuais

Escolhida a Direção B em 2026-12-31. A Direção A fica só como registro.

Desde a [feature 002](../002-reformular-competencias/plan.md#visual), o topo e Tecnologias seguem a Direção B, e Competências tem fundo branco, com passagens
de cor graduais nas duas pontas. Os desenhos e as cores abaixo registram a escolha original.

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
│ ┌───────┐┌───────┐┌────────┐ │
│ │(ícone)││(ícone)││(ícone) │ │
│ │ APIs… ││ Dados…││ SQL…   │ │
│ └───────┘└───────┘└────────┘ │
│ ┌────────────┐┌────────────┐ │
│ │ Telas…     ││ Azure…     │ │
│ └────────────┘└────────────┘ │
│ Tecnologias e práticas que…  │
│ (tag) (tag) (tag)            │
└──────────────────────────────┘
```

### Regras das duas

- O nome é a informação de maior destaque (RF-001).
- Nome, atuação e os dois links cabem sem rolar em 360 x 640px (CS-002).
- Sem numeração nos cartões, pois as competências não são uma sequência.
- O topo tem animação só na Direção B, conforme a spec de 2027-01-01.
- Na página, os seis cards sempre preenchem linhas inteiras: um por linha no celular, dois a partir de 768px e três a
  partir de 1024px.

## Ícones

Esta seção vale para etiquetas e controles. Os cards de competências têm
[ilustrações](../002-reformular-competencias/plan.md#ilustrações) no lugar dos ícones. Os do topo estão em
[Ícones do topo](#ícones-do-topo).

Os ícones vêm do `lucide-react`, são decorativos e nunca substituem o texto.

| Onde | Ícones propostos |
|------|------------------|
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
│        [LinkedIn] [GitHub] [Kit] │       │ [LinkedIn][GitHub] │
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
- **Tamanhos iniciais do bloco**: 64 a 120px no computador e 48 a 56px no celular. Se faltar espaço em
  360 x 640px, os ícones diminuem primeiro. Abaixo de 48px, a legibilidade precisa ser conferida de novo.
- **Altura**: no mínimo `100svh`, e cresce se o conteúdo não couber (RF-028).
- **Nome**: fica menor que o atual, em até duas linhas, para abrir espaço às laterais. Continua sendo o
  maior texto da página.
- **Camadas**: os ícones ficam atrás do conteúdo e não recebem clique nem toque.

### Quem faz cada movimento

| Movimento | Feito por | Detalhe |
|-----------|-----------|---------|
| Flutuação | CSS | Contínua, de 5 a 7 segundos por ciclo, com tempos diferentes. Muda só `transform` |
| Indicador de rolagem | CSS | No máximo 6px para baixo e para cima |
| Entrada | Motion | Uma vez, em menos de 1 segundo. Muda posição e tamanho, sem mudar a proporção, girar ou inclinar. Nunca muda a transparência |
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
- **Pausa mantida**: se a pessoa pausar, ligar o movimento reduzido e depois desligá-lo com a página aberta, o
  topo volta a `pausado`, não a `ativo`. Ao recarregar a página, o movimento recomeça.
- **Botão**: usa os ícones `Pause` e `Play` do Lucide, com nome em `aria-label`. Tem 44 x 44px, fica no
  canto inferior direito e vem depois dos dois links na ordem da tecla Tab. Não usa `aria-pressed`,
  porque o nome já muda.
- **Movimento reduzido**: a preferência é acompanhada também com a página aberta. Uma regra de CSS
  anula entrada, flutuação e indicador, para que nada salte antes de o JavaScript carregar.
- **Sem JavaScript**: uma regra com `@media (scripting: none)` deixa os ícones no lugar final. Navegadores
  sem esse recurso mostram os ícones poucos pixels fora do lugar, mas visíveis e parados.

### Ícones do topo

Os dez ícones mostram um símbolo (RF-027). O de Spec-Driven Development é o logo do Spec Kit. O bloco 3D é desenhado com CSS:
degradê, luz na borda e sombra fixa. O efeito fica só no bloco. As regras das marcas, os endereços dos
arquivos e o risco aceito estão em [research.md](./research.md#11-ícones-das-tecnologias-e-marcas).

| Tecnologia | O que aparece | Origem do arquivo | Situação |
|------------|---------------|---------------|----------|
| .NET * | Símbolo | Repositório oficial da marca | Risco aceito |
| C# * | Símbolo | Repositório oficial da marca | Risco aceito |
| SQL Server * | Símbolo | Página oficial do produto. O do Devicon é antigo | Risco aceito |
| Azure * | Símbolo | Site de documentação da Microsoft | Risco aceito |
| Flutter * | Símbolo | Página oficial da marca. O do Devicon tem outras cores | Risco aceito |
| JavaScript | Símbolo | Devicon | Licença MIT |
| TypeScript | Símbolo | Pacote oficial. O azul do Devicon é diferente | Uso permitido |
| Angular | Símbolo | Devicon | CC BY 4.0, que pede crédito |
| Next.js | Símbolo | Devicon, igual ao oficial | Risco aceito |
| Spec-Driven Development | Símbolo do Spec Kit, em `.webp` | Repositório oficial do Spec Kit | Licença MIT. Não foi encontrada regra de uso da marca |

\* Aparecem também no celular.

- **Sem alteração**: o símbolo não é recortado, recolorido, arredondado, girado nem recebe sombra, filtro ou
  brilho. O quadrado do .NET mantém os cantos retos. A proporção original é sempre mantida.
- **Arquivos locais**: ficam em `public/icones/`, exibidos com `next/image`, que serve arquivos `.svg` sem
  conversão. O `.webp` do Spec Kit precisa da propriedade `unoptimized`, porque a exportação estática não
  otimiza imagens. Como são arquivos separados, os degradês e estilos de um não afetam os do outro.
- **Tamanho**: o símbolo ocupa cerca de 70% do bloco, com espaço livre em volta.
- **Fundo**: bloco escuro para os cinco do celular. O símbolo preto do Next.js pode precisar de um bloco
  claro, o que se decide vendo a página. O do Spec Kit fica em bloco escuro, onde a borda branca do
  logo aparece.
- **Sigla**: fica só de reserva, para o caso de um símbolo ser removido. Usa cores próprias do site, sem imitar logos, e contraste mínimo de 4,5:1.
- **Créditos**: `public/icones/licencas.txt` guarda origem, data e licença ou dono de cada arquivo, com o texto
  da licença MIT para o Devicon e o Spec Kit.
- Baixar os arquivos faz parte da implementação. O Devicon não vira dependência: são só três arquivos.

#### Legibilidade no celular

Os cinco SVGs foram conferidos em 2027-01-01, em uma folha de teste com blocos de 48 e 56px e o símbolo em
70% do bloco. A conferência na página pronta, em um celular real, fica para a Etapa 7.

| Símbolo | Em 48px | Observação |
|---------|---------|------------|
| .NET | Legível | O texto do logo é o menor detalhe dos cinco. Se o espaço permitir, recebe um bloco de 56px |
| C# | Legível | O arquivo já tem margem interna, então o desenho parece menor. Se o espaço permitir, recebe um bloco de 56px |
| SQL Server | Legível | O desenho atual é cheio. O antigo, de linhas finas, perde detalhes |
| Azure | Legível | Sem ressalvas |
| Flutter | Legível | A parte azul-escura tem menos contraste no bloco escuro, mas a forma continua reconhecível |

#### Legibilidade do Spec Kit

O logo foi conferido em 2027-01-01, no Chrome, em blocos de 64 a 120px, com o símbolo em 70% do bloco. O broto
é reconhecível em todos, inclusive no de 64px em uma tela comum. Como ele ocupa só o centro do logo, o bloco
deve ter 80px ou mais, se o espaço permitir. Ele não aparece no celular (RF-022).

#### Trocar um símbolo por sigla

Cada ícone tem sempre uma sigla pronta e, se houver, um símbolo. A página mostra o símbolo quando ele existe
e a sigla quando não existe. Para remover um símbolo:

1. Apagar o campo do símbolo daquele ícone, em `src/blocos/cena.tsx`.
2. Apagar o arquivo de `public/icones/` e a linha dele em `licencas.txt`.
3. Rodar build e testes e publicar de novo.

Bloco, posição, tamanho e movimento não mudam. O teste dos ícones conta os blocos, sem depender de haver
símbolo ou sigla.

#### Sem sugerir parceria

- Os símbolos ficam misturados, sem título como "parceiros", "certificado" ou "apoio" e sem link para as marcas.
- Nenhum deles aparece maior que o nome, junto do nome ou dentro dos botões.
- `licencas.txt` diz que as marcas são dos seus donos e que o site não tem vínculo com elas.
- **Sem aviso visível**: a regra do Flutter pede um aviso perto do primeiro uso do logo. Em 2027-01-01, Diego
  decidiu que a página não terá esse aviso. Ele faz parte do risco aceito. A mesma decisão vale para a frase de
  atribuição pedida pela Vercel, que fica só em `licencas.txt`.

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

Já implementada e mantida em Tecnologias. Competências saiu desta entrada na feature 002: os cards e as ilustrações se
montam conforme a rolagem, na ida e na volta. Ver [Movimento](../002-reformular-competencias/plan.md#movimento).

- **O que se move**: o bloco de Tecnologias sobe poucos pixels, uma única vez,
  quando entra na tela. Ele se move inteiro, sem efeito item por item.
- **Sem JavaScript**: a animação muda só a posição, nunca a transparência. O `motion` grava o estado
  inicial no HTML, então um bloco que começasse transparente ficaria invisível sem JavaScript. Com
  essa regra, o conteúdo aparece sempre, no máximo alguns pixels abaixo do lugar final.
- **Movimento reduzido**: com `reducedMotion="user"`, o `motion` desliga animações de posição quando
  o sistema pede menos movimento, mas o bloco ainda poderia saltar da posição inicial para a final.
  Por isso, uma regra de CSS anula o deslocamento nesse caso, e o bloco já aparece no lugar final.
- **Componente de cliente**: `entrada.tsx`, que envolve Tecnologias. O bloco continua sendo
  componente de servidor.

## Etapas

Cada etapa termina com algo que Diego consegue conferir. A partir da Etapa 2, build, lint e os testes
existentes passam antes de seguir. As Etapas 1 a 6 estão implementadas. As conferências de Diego que
faltam estão em [tasks.md](./tasks.md).

| Etapa | O que é feito | Como Diego confere |
|-------|---------------|--------------------|
| 1. Direções | Dois protótipos em HTML, com a skill `frontend-design`, os textos reais, os ícones e uma prévia da animação, em 360px e no computador | Abre os dois no navegador, **escolhe um** e decide se as etiquetas têm ícone. Sem a escolha, a Etapa 2 não começa |
| 2. Base | Projeto Next.js, estilos da direção escolhida, arquivo de conteúdo, título e descrição de busca | Lê todos os textos em um arquivo só e abre a página ainda sem os blocos |
| 3. Topo | Nome, atuação e links, com os testes de links e de 360px | Usa os links com mouse, toque e teclado |
| 4. Competências | Cinco cartões com ícones (eram quatro até 2027-01-01), e o teste de conteúdo. Trocados por seis cards na [feature 002](../002-reformular-competencias/plan.md) | Compara com o RF-003 |
| 5. Tecnologias | Doze etiquetas, com ícones se aprovados, ampliando o teste de conteúdo, e o teste de acessibilidade na página completa | Compara com o RF-004 |
| 6. Animação | Lighthouse sem animação, entrada dos dois blocos com `motion`, teste de movimento reduzido e nova medição | Vê o movimento, testa com movimento reduzido e compara as duas notas |
| 7. Topo animado | Lighthouse antes. Topo centralizado e botões, ícones e blocos 3D, movimento com pausa, testes novos e Lighthouse depois | Vê o topo no celular e no computador, confere se reconhece cada símbolo, usa a pausa com mouse, toque e teclado e compara as notas |
| 8. Publicação | Conferência final, escolha da hospedagem, **aprovação dos textos** e publicação. Depois: inspeção no Google Search Console (RF-012, CS-006) | Segue o [quickstart.md](./quickstart.md) |

Os protótipos eram descartáveis: serviram para a escolha e guiaram o visual dos blocos. Foram apagados em
2027-01-01, com o aval de Diego, e continuam no histórico do Git, no commit `07987c5`.

## Testes

Os sete testes abaixo são os desta feature. Os do movimento e das ilustrações de Competências e o de proteção de
Tecnologias estão no [plano da 002](../002-reformular-competencias/plan.md#testes). Todos ficam em um arquivo só. Não há testes de unidade, porque a página
não tem regra de negócio.

| Teste | Por que existe |
|-------|----------------|
| **Conteúdo**: nome, atuação, 6 cards de competências, 12 tecnologias e práticas, idioma, título e descrição. Roda com e sem JavaScript, e confere que nada está transparente nem bloqueia a indexação. Conta as palavras visíveis, sem as ilustrações: no máximo 140 na página, 100 em Competências e 60 no essencial (CS-001) | Um texto que some ou muda sem querer afeta o objetivo central e a verdade do conteúdo. A animação não pode esconder nada, e um bloqueio tiraria a página das buscas. O limite de palavras protege a leitura rápida |
| **Links**: endereço exato, nome acessível, alcance por Tab e foco visível. **Ampliar**: o botão de pausa é o próximo na ordem | Um link errado faz Diego perder o contato, e o erro não aparece no build |
| **Tela de 360 x 640px**: sem rolagem horizontal. Nome, atuação e os links do LinkedIn e do GitHub visíveis sem rolar (CS-002). **Ampliar** com o botão de pausa e o indicador (RF-025, RF-029). A altura do topo e o indicador também são conferidos em 1280 x 800px (RF-028). Os cartões de competências preenchem linhas inteiras de 360 a 1280px (RF-003) | Um ajuste visual pode quebrar o celular sem ninguém notar no computador |
| **Movimento reduzido**: com essa preferência ligada, Competências e Tecnologias já aparecem no lugar final e não saem dele. **Ampliar** com os ícones, o indicador, o mouse e a ausência do botão (CS-009) | A spec exige que nada se mova, e um salto de poucos pixels é difícil de notar a olho |
| **Ícones sem cobrir nada (novo)**: em 360 x 640px, 1024 x 768px e 1280 x 800px, durante a entrada, em vários pontos da flutuação e com o mouse nos cantos. Confere que os ícones reagem ao mouse e que nome, atuação e links não saem do lugar (RF-020). Também confere dez ícones no computador e cinco no celular (CS-008, RF-022) | Uma sobreposição pode durar só um instante do ciclo e passar despercebida |
| **Pausa (novo)**: aciona pelo teclado, move o mouse, confere que nada mudou de lugar e retoma. Confere os dois nomes do botão e que a pausa é mantida depois de ligar e desligar o movimento reduzido (CS-010) | São vários movimentos diferentes, e um deles pode continuar depois da pausa |
| **Acessibilidade com axe**: regras do WCAG até o nível AA. **Ampliar** com o contraste dos dois botões, também com o mouse em cima e com foco (RF-030) | Pega erros de contraste, nomes e estrutura a cada mudança |

O teste dos ícones avança a animação de CSS direto para cada ponto, sem esperar o ciclo inteiro. O teste
de conteúdo continua valendo sem mudança: os ícones não acrescentam palavras, e a página tem 131 palavras. Texto
desenhado dentro de um símbolo não entra na conta. A legibilidade dos símbolos é conferida a olho.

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
└── tasks.md                # criado pelo /speckit-tasks
```

### Código

```text
src/
├── app/
│   ├── layout.tsx          # idioma, fonte, título e descrição
│   ├── page.tsx            # monta os três blocos e aplica a entrada em Tecnologias
│   └── globals.css         # Tailwind, cores, passagens, foco, blocos 3D e flutuação
├── blocos/
│   ├── topo.tsx            # nome, atuação e botões (muda na Etapa 7)
│   ├── cena.tsx            # novo, de cliente: ícones, indicador, pausa e movimento
│   ├── competencias.tsx    # grade e cards
│   ├── ilustracoes.tsx     # as seis ilustrações (feature 002)
│   ├── montagem.tsx        # de cliente: movimento de Competências na rolagem (feature 002)
│   ├── tecnologias.tsx
│   └── entrada.tsx         # de cliente: entrada de Tecnologias
└── conteudo/
    └── perfil.ts           # todos os textos sobre Diego
tests/
└── pagina.spec.ts
public/
└── icones/                 # novo: nove símbolos em SVG, um em WebP e licencas.txt
.gitignore
package.json                # e package-lock.json
tsconfig.json
next.config.ts
eslint.config.mjs
playwright.config.ts
```

**Decisões de estrutura**:

- Cada bloco recebe só os dados que mostra e não depende dos outros.
- Os três blocos são componentes de servidor. No código do projeto, só `entrada.tsx`, `cena.tsx` e
  `montagem.tsx` são de cliente.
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
| O uso de seis símbolos (.NET, C#, SQL Server, Azure, Flutter e Next.js) contraria regras das marcas, e uma delas pode pedir a remoção | Risco aceito por Diego em 2027-01-01. Se houver pedido, [trocar pela sigla](#trocar-um-símbolo-por-sigla) e publicar de novo |
| Uma marca pode mudar o símbolo ou suas regras | Conferir as fontes de novo na hora de baixar. Símbolo novo: usar o atual. Regra nova: avisar Diego |
| Um símbolo pode ficar pouco legível em um celular real | Aumentar o bloco até 56px. Se ainda não der para reconhecer, levar a Diego a troca pela sigla |
| Os ícones podem chamar mais atenção que o nome | Movimento pequeno e conferência visual de Diego no fim da Etapa 7 |
| Ícones repetidos nas etiquetas podem atrapalhar | Comparar com e sem ícone no protótipo |
| Parecer que as tecnologias são as do site | O título do bloco é "Tecnologias e práticas que aplico" (RF-005) |
