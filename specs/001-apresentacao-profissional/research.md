# Pesquisa: Apresentação Profissional Inicial

**Data**: 2026-12-31 | **Atualizada em**: 2027-01-01 (seções 6, 7, 10, 11 e 12, e a 6 e a 7 de novo com a feature 002) | **Plano**: [plan.md](./plan.md)

As versões vêm do registro do npm e da documentação oficial, consultados em 2026-12-31.

## 1. Compatibilidade das versões

**Decisão**: Next.js 16.5.3, React 19.3.1, Tailwind CSS 4.3.5, TypeScript 6.0.3 e ESLint 9.39.5.

**Motivo**:

- O Next.js 16 pede Node.js 20.9+ e TypeScript 5.1+. A máquina de Diego tem o Node.js 24.15.
- O Next.js 16.5.3 aceita o React 19.
- O Tailwind CSS 4 está na documentação oficial do Next.js.
- O Tailwind CSS 4 pede Firefox 128+, acima do Firefox 111+ do Next.js. Vale o mais exigente.
- O `eslint-config-next` 16.5.3 pede TypeScript abaixo de 6.1.0. A versão mais nova, 7.1.2, fica fora.
- A documentação do Next.js diz aceitar o ESLint 10, mas `eslint-plugin-react`,
  `eslint-plugin-jsx-a11y` e `eslint-plugin-import` só declaram suporte até o 9.

**Alternativas**: TypeScript 7 e ESLint 10, recusados para evitar conflito na instalação e no lint.

**Fontes**: [instalação](https://nextjs.org/docs/app/getting-started/installation),
[Next.js 16](https://nextjs.org/docs/app/guides/upgrading/version-16),
[ESLint no Next.js](https://nextjs.org/docs/app/api-reference/config/eslint),
[navegadores do Tailwind](https://tailwindcss.com/docs/compatibility) e `npm view`.

## 2. Integração do Tailwind

**Decisão**: usar `@tailwindcss/turbopack` e limitar a busca de classes à pasta `src`.

**Motivo**: é a configuração que o Next.js documenta para o Turbopack, seu empacotador padrão. O
limite evita que o Tailwind leia os exemplos de código das skills guardadas no repositório.

**Alternativa**: `@tailwindcss/postcss`, indicado pelo guia do Tailwind. Fica como plano B se a
integração com o Turbopack falhar.

**Fontes**: [CSS no Next.js](https://nextjs.org/docs/app/getting-started/css),
[guia do Tailwind](https://tailwindcss.com/docs/installation/framework-guides/nextjs).

## 3. HTML estático

**Decisão**: usar `output: 'export'`, que grava o site na pasta `out`.

**Motivo**: garante que não há servidor e permite trocar de hospedagem. Os recursos que esse modo não
aceita, como otimização de imagens, cookies e redirecionamentos, não são usados.

**Alternativa**: o build padrão do Next.js, recusado por prender mais o site à hospedagem.

**Fonte**: [exportação estática](https://nextjs.org/docs/app/guides/static-exports).

## 4. Busca

**Decisão**: usar título e descrição nos metadados do Next.js e conferir com o Google Search Console.
Não criar `sitemap` nem `robots`.

**Motivo**: a spec pede uma página indexável com título e descrição próprios. Uma página é indexável
por padrão, e um `sitemap` pouco ajuda um site de página única. O Search Console exige provar a posse
do site, o que Diego faz com a própria conta. O arquivo de verificação que ele gera é público e não é
uma chave secreta.

**Alternativa**: `sitemap` e `robots`, recusados por não serem pedidos pela spec.

**Fonte**: [metadados](https://nextjs.org/docs/app/api-reference/functions/generate-metadata).

## 5. Fonte

**Decisão**: usar `next/font/google` com a fonte da direção escolhida.

**Motivo**: a fonte é baixada no build e servida pelo próprio site, sem pedidos do navegador ao
Google. Não exige dependência nova.

**Alternativa**: fonte do sistema, mais leve, mas com aparência diferente em cada aparelho. É a saída
se a fonte derrubar a nota do Lighthouse.

**Fonte**: [fontes no Next.js](https://nextjs.org/docs/app/api-reference/components/font).

## 6. Ícones

**Decisão**: usar `lucide-react` 1.98.0, importando só os ícones usados.

**Motivo**: escolha de Diego. Aceita o React 19, inclui no site só os ícones importados e já os
esconde do leitor de tela. Os dos cartões de competências saíram na
feature 002, e os das etiquetas de tecnologias, na 003: as duas seções usam ilustrações. Restam os do topo, `Pause`, `Play` e `ChevronDown`, só nos controles.

**Limites**: os logos de marcas foram removidos na versão 1, e os do GitHub e do LinkedIn não estão no
pacote. O componente base é marcado como de cliente, conforme o código publicado.

**Alternativa**: desenhos próprios, recusados por Diego pelo trabalho de criar cada um.

**Fontes**: [lucide-react](https://lucide.dev/guide/packages/lucide-react),
[versão 1](https://lucide.dev/guide/version-1),
[acessibilidade](https://lucide.dev/guide/accessibility) e `npm view`.

## 7. Animação

**Decisão**: manter o `motion` 15.1.0. O `whileInView` saiu do projeto na feature 003. Competências e Tecnologias acompanham a
rolagem, com `useScroll` e `useTransform`, conforme a
[pesquisa da feature 002](../002-reformular-competencias/research.md#1-efeito-de-rolagem) e a
[da feature 003](../003-tecnologias-aplicadas/research.md#1-movimento). No topo, CSS para a flutuação e Motion para a entrada e a reação ao mouse.

**Motivo**: escolha de Diego. Aceita o React 19 e desliga animações de posição quando o sistema pede
menos movimento. A documentação diz que o estado inicial vai para o HTML gerado. Por isso, a
transparência não é animada: sem JavaScript, o conteúdo ficaria escondido.

**Topo**:

- A flutuação em CSS muda só `transform`, não ocupa o JavaScript a cada quadro e para com
  `animation-play-state`.
- `useAnimate` devolve controles com `pause()` e `play()`, usados na entrada. `useMotionValue` e
  `useSpring` suavizam a reação ao mouse, e `jump()` congela a posição na pausa. Os métodos foram
  conferidos nos tipos do pacote instalado.
- O `useReducedMotion` da versão instalada lê a preferência uma vez e não atualiza se ela mudar com a
  página aberta. Por isso, o topo acompanha a preferência com `matchMedia`.

**Alternativas**:

- Flutuação também com Motion: recusada, porque faria o JavaScript trabalhar sem parar.
- `LazyMotion` com `domAnimation`: soma perto de 29 KB, pouco menos que os 33 KB do uso comum.
- `useAnimate` mínimo: só 3,3 KB, mas com código mais manual. É uma opção se Diego quiser manter a
  animação depois de a versão comum reprovar no Lighthouse.
- CSS puro: não acrescenta JavaScript, mas não atende ao objetivo de praticar animação em React.

**Fontes**: [instalação](https://motion.dev/docs/react-installation),
[componente](https://motion.dev/docs/react-motion-component),
[tamanho](https://motion.dev/docs/react-reduce-bundle-size),
[acessibilidade](https://motion.dev/docs/react-accessibility) e `npm view`.

## 8. Testes

**Decisão**: usar Playwright com axe sobre a pasta `out`, no Chrome já instalado. O Lighthouse roda
nas ferramentas do Chrome, sem dependência nova.

**Motivo**: teclado, foco e largura só podem ser conferidos em um navegador real. Usar o Chrome da
máquina evita baixar outro navegador.

**Alternativas**: testes de unidade, recusados por não haver regra de negócio. Lighthouse automático,
recusado por ser demais para uma página e porque a nota varia entre execuções.

## 9. Hospedagem

**Decisão**: recomendar a Vercel. A escolha final é de Diego.

**Motivo**: a comparação está em [plan.md](./plan.md#publicação). O plano Hobby é limitado a uso
"personal or non-commercial" pelos termos da Vercel.

**Não confirmado nas páginas lidas**: o preço e o que acontece ao passar dos limites na Cloudflare, e
se os termos gerais dela restringem o uso.

**Fontes**: [plano Hobby](https://vercel.com/docs/plans/hobby),
[termos da Vercel](https://vercel.com/legal/terms),
[ambientes da Vercel](https://vercel.com/docs/deployments/environments),
[limites da Cloudflare](https://developers.cloudflare.com/pages/platform/limits/),
[prévias da Cloudflare](https://developers.cloudflare.com/pages/configuration/preview-deployments/),
[Next.js na Cloudflare](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/).

## 10. Referências visuais

**notara.ai**: vista no navegador. Princípios aproveitados: título centralizado muito grande, texto de
apoio curto, muito espaço vazio e uma área de fundo suave que marca o topo. O céu com nuvens é a
imagem deles e não será usado. A Direção A tem faixas próprias.

**polar.sh**: não foi vista. O navegador bloqueou o acesso, e a leitura automática devolveu só texto.
A Direção B segue apenas a descrição de Diego.

**Framer Plugins**, em [supahero.io](https://supahero.io/hero/framer-plugins): vista no navegador em
2027-01-01. Princípios aproveitados: fundo escuro, título e botões no centro, blocos arredondados com
volume nas laterais, em tamanhos e alturas variados, e espaço vazio em volta do texto. Textos, logos,
imagens e menu não serão usados.

**Contraste**: os valores do plano foram calculados com a fórmula do WCAG. Os protótipos e a página
final serão conferidos de novo.

## 11. Ícones das tecnologias e marcas

Consulta feita em 2027-01-01. É uma leitura das regras publicadas, não um parecer jurídico.

**Decisão**: usar o símbolo de toda tecnologia que tem um, no computador e no celular. Spec-Driven
Development usa o logo do Spec Kit (RF-018). A sigla fica só de reserva (RF-027).

**Motivo**: escolha de Diego, para que as tecnologias sejam reconhecidas de imediato. Ela vale mesmo onde a
regra da marca restringe este uso: dentro de um bloco 3D, em movimento, no topo de um site pessoal.

### Risco conhecido e aceito

Em 2027-01-01, Diego conheceu as restrições da tabela abaixo e decidiu usar os símbolos de .NET, C#, SQL
Server, Azure e Flutter mesmo assim. No mesmo dia, depois da leitura completa das regras da Vercel, aceitou também
o risco do símbolo do Next.js. As decisões não mudam as regras nem equivalem a uma autorização.

- **O que pode acontecer**: uma marca pode pedir a remoção do símbolo ou tomar outra medida.
- **O que reduz o risco**: arquivos sem alteração, 3D só no bloco, nada que sugira parceria ou apoio e
  [troca rápida pela sigla](./plan.md#trocar-um-símbolo-por-sigla).
- **O que continua em desacordo**: o bloco 3D, o movimento, o tamanho no celular, a falta de licença da
  Microsoft, a falta do aviso visível pedido pelo Flutter e a falta da frase visível e da autorização pedidas pela
  Vercel. Diego decidiu não incluir aviso nem frase na página.

### Regras das marcas

**Sobre o Devicon**: a versão 2.18.0 tem licença MIT, que cobre os arquivos, não as marcas. O próprio
projeto pede para seguir a regra de cada marca.

| Marca | O que a regra diz | Decisão |
|-------|-------------------|---------|
| JavaScript | O logo da comunidade tem licença MIT e uso livre | Símbolo do Devicon |
| TypeScript | O logo azul serve para divulgação própria. Não pode ter a forma alterada nem virar logo de produto | Símbolo do pacote oficial, porque o Devicon usa outro azul, `#007ACC` |
| Angular | Licença CC BY 4.0. A versão colorida é aceita quando é preciso um ícone com cor | Símbolo do Devicon, que é o logo atual, com crédito |
| Next.js | O símbolo sozinho vale onde só aparecem ícones de várias marcas. Não pode ser modificado nem sugerir apoio. Usos além de descrever a tecnologia pedem autorização por escrito, e o site deve ter uma frase de atribuição em lugar visível | Símbolo do Devicon, igual ao oficial, com risco aceito: não há autorização, e a frase fica só em `public/icones/licencas.txt` |
| .NET | O repositório da marca permite o logo em conteúdo sobre .NET, com 50px no mínimo e margem livre | Símbolo oficial, com risco aceito: no celular, fica com cerca de 34 a 39px. O Devicon traz logos antigos |
| C# | Os ícones oficiais representam a linguagem, sem alteração nem adorno | Símbolo oficial, com risco aceito: o bloco 3D pode ser visto como adorno |
| SQL Server e Azure | Logos e ícones exigem licença, e animar é proibido. Os ícones de arquitetura do Azure valem só para diagramas, treinamento e documentação | Símbolos oficiais, com risco aceito: não há licença, e os blocos se movem |
| Flutter | Permitido em site pessoal, mas não como elemento principal no topo. Pede aviso legal, margem livre em volta e distância de outros logos | Símbolo oficial, com risco aceito: fica no topo, perto de outros símbolos. A página não terá o aviso, por decisão de Diego |
| Spec Kit | O projeto tem licença MIT, mas o logo só existe em `.webp`, e não foi encontrada regra de uso da marca | Logo oficial em `.webp`, sem redesenho nem alteração, por decisão de Diego em 2027-01-01 |
| LinkedIn | O [in] pode ser link para o próprio perfil, em azul, preto ou branco, sem outras palavras ou símbolos. Só valem arquivos do site da marca | Só o nome em texto no botão. O azul do Devicon, `#0076B2`, também não é o oficial |
| GitHub | O Invertocat pode ser botão para o próprio perfil, sem alteração e sem outras palavras | Só o nome em texto no botão |

**Vercel**: a parte final das regras, sobre uso e mau uso, foi lida em 2027-01-01, antes de o símbolo do Next.js
ser usado. O resultado está na tabela.

### Arquivos dos símbolos

Consultados em 2027-01-01. Os cinco do celular foram conferidos em blocos de 48 e 56px, e o do Spec Kit, de 64 a
120px. Os resultados estão em [Legibilidade no celular](./plan.md#legibilidade-no-celular) e
[Legibilidade do Spec Kit](./plan.md#legibilidade-do-spec-kit).

| Símbolo | Arquivo | Por que é o atual |
|---------|---------|-------------------|
| .NET | [`dotnet-logo.svg`](https://github.com/dotnet/brand/blob/main/logo/dotnet-logo.svg) | Está no repositório oficial, com o roxo `#512BD4` das regras |
| C# | [`csharp-72.svg`](https://github.com/dotnet/brand/blob/main/logo/language-icons/csharp-72.svg) | Está no repositório oficial. O do Devicon é de uma versão anterior |
| SQL Server | [`1065066-Icon-SQLServer-16x16`](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/1065066-Icon-SQLServer-16x16) | É o ícone da [página do produto](https://www.microsoft.com/en-us/sql-server). Apesar do nome, é um SVG e pode ser ampliado |
| Azure | [`logo_azure.svg`](https://learn.microsoft.com/en-us/media/logos/logo_azure.svg) | Vem do site de documentação da Microsoft |
| Flutter | Logo sem texto, na [página da marca](https://flutter.dev/brand) | É o que a página oferece hoje. O do Devicon tem outras cores |
| JavaScript | [`javascript-original.svg`](https://github.com/devicons/devicon/blob/v2.18.0/icons/javascript/javascript-original.svg) | Devicon 2.18.0, com o logo da comunidade |
| TypeScript | `ts-logo-256.svg`, dentro do [pacote oficial](https://www.typescriptlang.org/branding/typescript-design-assets.zip) | É o logo quadrado da página da marca, com o azul `#3178C6` |
| Angular | [`angular-original.svg`](https://github.com/devicons/devicon/blob/v2.18.0/icons/angular/angular-original.svg) | Devicon 2.18.0, com o logo colorido |
| Next.js | [`nextjs-original.svg`](https://github.com/devicons/devicon/blob/v2.18.0/icons/nextjs/nextjs-original.svg) | Devicon 2.18.0. Comparado em 2027-01-01 com o [oficial](https://vercel.com/geist/brands) para fundo claro: o desenho é o mesmo |
| Spec Kit | [`logo_small.webp`](https://github.com/github/spec-kit/blob/main/media/logo_small.webp) | Está no repositório oficial. Tem 200 x 200px e 6 KB, o bastante para o bloco. O `logo_large.webp` tem 47 KB |

A Microsoft não informa a versão dos ícones do SQL Server e do Azure, e o Flutter não informa a do logo.
"Atual" quer dizer o que os sites oficiais mostram nessa data.

**Alternativas**:

- Sigla "SDD" no lugar do logo do Spec Kit: era a proposta anterior, por ser uma prática. Recusada por Diego.
  Continua como reserva.
- Siglas nos cinco: era a proposta anterior, que seguia as regras das marcas. Recusada por Diego. Continua
  pronta para uso, se for preciso remover um símbolo.
- Pedir autorização às marcas: possível, mas sem prazo garantido.
- Usar todos os símbolos do Devicon: recusado, porque os de .NET, C#, SQL Server e Flutter são antigos ou
  diferentes dos oficiais. Também não resolveria as restrições da Microsoft e do Flutter.
- Pacote de ícones do Azure: recusado, porque o download exige aceitar termos que só permitem diagramas,
  treinamento e documentação.
- Trazer os SVGs para dentro do HTML: recusado, porque os do Angular e do Next.js repetem nomes internos
  de degradê e um poderia alterar o outro.

**Fontes**: [Devicon](https://github.com/devicons/devicon),
[logo do JavaScript](https://github.com/voodootikigod/logo.js),
[TypeScript](https://www.typescriptlang.org/branding/), [Angular](https://angular.dev/press-kit),
[Next.js](https://vercel.com/geist/brands), [.NET](https://github.com/dotnet/brand),
[ícones das linguagens .NET](https://github.com/dotnet/brand/tree/main/logo/language-icons),
[Microsoft](https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks),
[ícones do Azure](https://learn.microsoft.com/en-us/azure/architecture/icons/),
[Flutter, regras de marca](https://docs.flutter.dev/brand), [Flutter, logos](https://flutter.dev/brand),
[Spec Kit](https://github.com/github/spec-kit),
[LinkedIn](https://brand.linkedin.com/in-logo), [GitHub](https://brand.github.com/foundations/logo).

## 12. Cores dos botões de contato

**Decisão**: LinkedIn em `#0A66C2` e GitHub em `#232925`, os dois com texto branco. O GitHub tem borda
`#7C8798`.

**Motivo**: `#0A66C2` é o azul usado no código das páginas de marca do LinkedIn. `#232925` é o "Gray 5" da
paleta principal do GitHub. Os contrastes, calculados com a fórmula do WCAG, estão em
[plan.md](./plan.md#botões-do-linkedin-e-do-github).

**Alternativas**: `#101411`, o "Gray 6" do GitHub, recusado porque tem 1,02:1 sobre o fundo e sumiria.
Escurecer o botão do LinkedIn com o mouse em cima, recusado para manter o azul oficial.

**Fontes**: [LinkedIn](https://brand.linkedin.com/in-logo),
[cores do GitHub](https://brand.github.com/foundations/color).
