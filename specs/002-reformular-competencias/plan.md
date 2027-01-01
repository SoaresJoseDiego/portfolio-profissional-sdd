# Plano de Implementação: Reformular a Seção Competências

**Branch**: `feature/competencias` | **Data**: 2027-01-01 | **Atualizado em**: 2027-01-01, com as decisões de Diego | **Spec**: [spec.md](./spec.md)

> **Nota de 2027-01-01**: a [feature 003](../003-tecnologias-aplicadas/plan.md) substituiu a lista de tecnologias por dez cards e mudou o
> limite da página para 230 palavras. `entrada.tsx` saiu do projeto. Onde este documento diz que a lista não muda, vale só para
> esta feature.

## Resumo

A seção Competências passa a ter fundo branco e seis cards, cada um com uma ilustração, um título e o texto
aprovado. Os cards e as peças das ilustrações se montam conforme a rolagem, na ida e na volta. O efeito usa o Motion,
que já está no projeto. O conteúdo vem montado no HTML, e só a animação depende de JavaScript. Um card fica pronto
primeiro, com medição de desempenho, para Diego aprovar antes dos outros cinco.

## Decisões de Diego

Esta tabela é o registro das aprovações desta feature, inclusive a exigida pelo CS-004.

| # | Decisão | Recomendação | Quando | Resposta e data |
|---|---------|--------------|--------|-----------------|
| – | Textos dos seis cards e limites de palavras | RF-002 e RF-013 | Definido na spec | Aprovados, 2027-01-01 |
| 1 | Efeito de rolagem: CSS ou Motion | Era CSS. Ver [Por que Motion](#por-que-motion) | Definido | Motion, 2027-01-01 |
| 2 | Passagem para Tecnologias | Volta ao escuro. Ver [Passagens de cor](#passagens-de-cor) | Definido | Seções alternam: preta, branca, preta. As próximas ficam para quando forem criadas, 2027-01-01 |
| 3 | Ideia de cada ilustração | Ver [Ilustrações](#ilustrações) | Definido | Aprovadas as seis, com dados fictícios e sem parecer telas de sistemas reais, 2027-01-01 |
| – | Cards por linha no tablet | Dois | Definido | Dois, 2027-01-01 |
| – | Desempenho abaixo de 90 | Parar | Definido | Diego é avisado e escolhe como recuperar. A feature não fecha sem atingir 90, 2027-01-01 |
| – | Escala das peças e atraso entre colunas | Ver [Movimento](#como-funciona) | Definido, com ajuste possível no piloto | Escala mínima de 0,95 e atraso máximo de 10% do percurso, 2027-01-01 |
| 4 | Card pronto: visual, cores e movimento | Decidir vendo a página | Fim da Etapa 2 | Aprovado no computador e no celular, sem ajustes na escala nem no atraso, 2027-01-01 |
| 5 | Seis cards prontos | Decidir vendo a página | Fim da Etapa 3 | Aprovados no computador e no celular, 2027-01-01 |
| 6 | Publicar a 001 antes ou só depois desta feature | Depois | Definido | Só depois desta seção, 2027-01-01 |

## Contexto Técnico

A stack é a da feature 001, com as mesmas versões.

**Linguagem**: TypeScript 6.0.3

**Dependências principais**: Next.js 16.5.3 (App Router), React 19.3.1, Tailwind CSS 4.3.5 e motion 15.1.0. O
`lucide-react` 1.98.0 continua no site, mas não é usado nesta seção

**Armazenamento**: nenhum

**Testes**: Playwright com axe, sobre a pasta `out`

**Navegadores**: os mesmos da 001, todos com o movimento

**Tipo de projeto**: site estático

**Meta de desempenho**: nota 90 ou mais no Lighthouse para celular

**Limites**: WCAG 2.2 AA, largura mínima de 360px, 100 palavras na seção e 230 na página, que eram 140 até a feature 003

**Tamanho**: 1 seção, 6 cards, 6 ilustrações

Dependências novas: nenhuma. O `motion` já foi justificado na 001. Não há ponto pendente de esclarecimento técnico.

## Verificação da Constitution

| Princípio | Como o plano atende | Situação |
|-----------|---------------------|----------|
| I. Conteúdo Verdadeiro | Textos iguais aos do RF-002. Ilustrações só com dados fictícios, sem resultado atribuído a Diego, e aprovadas por ele | Atende |
| II. Privacidade | Nenhum dado real, cliente ou pessoa nas ilustrações | Atende |
| III. Dados Válidos | Não há envio de dados | Não se aplica |
| IV. Acessibilidade | Títulos reais, ilustrações fora do leitor de tela, contraste calculado, movimento reduzido. A seção não tem controles | Atende |
| V. Celular e Desempenho | Um card por linha em 360px, movimento simples no celular e Lighthouse em três etapas, com parada se ficar abaixo de 90. A feature só fecha com 90 ou mais | Atende |
| VI. Simplicidade | Nenhuma dependência nova e dois arquivos novos, cada um com um papel. Só um deles é de cliente | Atende |
| VII. Qualidade | Lint, build e testes ao fim de cada etapa com código | Atende |

Resultado igual antes da pesquisa e depois do desenho. Não há violações a justificar.

## Conflitos com a Feature 001

| Na 001 | Nesta feature | Como fica |
|--------|---------------|-----------|
| Direção B, escura, na página inteira (decisão de 2026-12-31) | Fundo branco em Competências | Vale o pedido novo: seções alternadas, com Tecnologias escura como hoje |
| CS-001 conta todo texto visível, e o teste conta também o que está fora do leitor de tela | Texto das ilustrações fora do limite | A regra muda no RF-018, e o teste passa a descontar só as ilustrações |
| A entrada de Competências acontece uma vez, sozinha | Acompanha a rolagem | `Entrada` sai de Competências. Em Tecnologias, continuou até a feature 003. Os dois juntos moveriam o card duas vezes |
| A pesquisa recusou CSS puro, para Diego praticar animação em React | Efeito de rolagem | Sem conflito: Diego escolheu o Motion |
| Um ícone de linha por competência, aprovado em 2027-01-01 | Uma ilustração por card | Vale o pedido novo. Os cinco ícones deixam de ser importados nesse bloco |
| O topo ocupa a tela inteira (RF-028) | Transição suave do escuro para o branco | Sem conflito se a transição começar depois do topo, como neste plano |
| A aprovação final dos textos inclui as cinco frases atuais | As frases serão substituídas | Resolvido: o site só é publicado no fim do projeto, já com os textos desta seção |

As mudanças de conteúdo e de limite de palavras já estavam na
[tabela da spec](./spec.md#requisitos-da-feature-001-que-mudam). Na 001, só o plano e as tarefas já registram a ordem
de publicação. Os outros ajustes ficam para a Etapa 4.

## Visual

Da imagem de referência vem só a organização: ilustração em cima, título e texto embaixo. O link "Learn more", o
botão ao lado do título, as telas, os textos e as marcas não entram.

```text
Computador (1024px ou mais)                Celular (abaixo de 768px)
┌──────────────────────────────────┐       ┌──────────────────┐
│          topo, escuro            │       │   topo, escuro   │
│░░░░░░░ escuro → branco ░░░░░░░░░░│       │░ escuro → branco░│
│ Competências                     │       │ Competências     │
│ ┌────────┐ ┌────────┐ ┌────────┐ │       │ ┌──────────────┐ │
│ │ (ilus.)│ │ (ilus.)│ │ (ilus.)│ │       │ │    (ilus.)   │ │
│ │ APIs   │ │ Banco… │ │ Acesso…│ │       │ │ APIs         │ │
│ │ texto  │ │ texto  │ │ texto  │ │       │ │ texto        │ │
│ └────────┘ └────────┘ └────────┘ │       │ └──────────────┘ │
│ ┌────────┐ ┌────────┐ ┌────────┐ │       │ ┌──────────────┐ │
│ │ Full…  │ │ Mobile │ │ Nuvem  │ │       │ │ Banco de…    │ │
│ └────────┘ └────────┘ └────────┘ │       │ └──────────────┘ │
│░░░░░░░ branco → escuro ░░░░░░░░░░│       │       …          │
│      Tecnologias, escuro         │       │░ branco → escuro░│
└──────────────────────────────────┘       └──────────────────┘
```

- **Colunas**: uma até 767px, duas de 768 a 1023px e três a partir de 1024px. Seis cards fecham linhas inteiras nos
  três casos (RF-009).
- **Altura**: os cards da mesma linha têm a mesma altura. A área da ilustração tem proporção fixa, e assim os
  títulos ficam alinhados.
- **Ferramentas em destaque** (RF-007): peso maior e tinta mais escura, sem depender só da cor.
- **Título da seção**: mesmo tamanho de hoje, bem menor que o nome de Diego.

### Cores e contraste

Valores calculados com a fórmula do WCAG. O mínimo para texto é 4,5:1.

| Fundo | Onde | Título e ferramentas `#10151F` | Texto `#4A5568` |
|-------|------|-------------------------------|-----------------|
| Branco `#FFFFFF` | Seção e peças das ilustrações | 18,28:1 | 7,53:1 |
| Neutro `#EEF1F6` | Cards 2, 3 e 5 | 16,14:1 | 6,65:1 |
| Azul suave `#DCE8F5` | Card 1 | 14,71:1 | 6,06:1 |
| Lilás suave `#E7E3F6` | Card 4 | 14,55:1 | 5,99:1 |
| Verde suave `#E0EEE6` | Card 6 | 15,27:1 | 6,29:1 |

- As cores com mais presença ficam separadas em linhas e colunas diferentes sempre que possível. Diego confirma na Etapa 2.
- As cores atuais do tema escuro não servem para texto no branco: o cinza `#A3ACBC` tem só 2,29:1. Por isso, a
  seção ganha cores próprias, sem mudar as existentes.
- O texto das ilustrações também usa 4,5:1 ou mais, mesmo sendo decorativo.
- O amarelo do foco teria 1,44:1 no branco. Isso não afeta a seção, que não tem nada que receba foco. Se um dia
  tiver, precisará de outra cor de foco.

### Passagens de cor

**Do topo para Competências**: uma faixa em degradê, do fundo escuro `#10151F` ao branco, com tons azulados no
meio para não ficar cinza. Ela começa logo abaixo do topo, tem de 96px no celular a 220px no computador e não tem
texto em cima. O topo não muda.

**De Competências para Tecnologias**: a mesma faixa, invertida, do branco ao escuro (RF-016). Tecnologias fica como
foi aprovada na 001. As duas faixas pertencem à seção Competências, e por isso nem o topo nem Tecnologias mudam.

"Preto" é o fundo atual da página, `#10151F`. As cores das próximas seções não são definidas aqui.

## Ilustrações

Ideias aprovadas por Diego em 2027-01-01. São desenhos feitos com HTML e CSS, sem imagens para baixar. Cada um tem de
três a cinco peças.

| Card | Ideia | Peças que se montam | Peça principal no celular |
|------|-------|---------------------|---------------------------|
| APIs | Um pedido vai e a resposta volta | `GET /pedidos/42`, seta, cartão "200 OK" e linhas de dados | Cartão da resposta |
| Banco de dados | Duas tabelas ligadas | Tabela "clientes", tabela "pedidos", linha de ligação | Tabela "pedidos" |
| Acesso a dados | O código vira consulta e traz linhas | Classe "Pedido", seta, consulta e linhas de resultado | Linhas de resultado |
| Full stack | Uma entrega acompanhada da tela aos dados | Painel com rota, etiqueta "Em rota", camadas "Tela", "Serviço" e "Dados" | Painel da rota |
| Mobile | Um celular com uma agenda | Aparelho, lista de horários e horário em destaque | Horário em destaque |
| Nuvem | Um envio passa pelos testes e chega à nuvem | Passos "Build", "Testes" e "Publicação" e a nuvem | Nuvem |

Regras:

- Todo dado é fictício. Não há nome de pessoa, cliente ou produto, dado de saúde, marca nem ganho de desempenho.
- A ilustração de Acesso a dados não mostra "antes e depois", que pareceria um resultado real.
- Nenhuma parece a tela de um sistema real: são formas simples, sem menu, barra de navegador, logo ou interface
  completa. O painel de Full stack é só uma rota com pontos, e o aparelho de Mobile, um contorno com horários.
- Nenhuma peça parece botão ou link, nem reage ao mouse (RF-010).
- O texto das peças acompanha o tamanho da ilustração e não quebra com o texto ampliado. As palavras importantes estão no
  texto do card.
- A ilustração inteira tem `aria-hidden` e uma marca própria, usada pelo teste de palavras.

## Movimento

### Por que Motion

Diego escolheu o Motion em 2027-01-01. A comparação fica como registro.

| Critério | Motion 15.1.0 (escolhido) | CSS ligado à rolagem |
|----------|---------------------------|----------------------|
| Navegadores | Todos os suportados pelo site | Chrome e Edge 115+, Safari 26+, Firefox 159+ |
| Projeto | Já está na página e serve à prática de animação em React | Seria uma segunda forma de animar |
| JavaScript | Um componente de cliente e cálculo durante a rolagem | Nenhum |
| Movimento reduzido, celular e falha do JavaScript | Precisam de código, descrito abaixo | Condições no CSS |

O custo é o trabalho durante a rolagem. Ele é medido no card piloto, antes dos outros cinco. Detalhes em
[research.md](./research.md#1-efeito-de-rolagem).

### Como funciona

- **Conteúdo no HTML**: títulos, textos e ilustrações são gerados no build, já montados. Os componentes de cliente só
  envolvem esse conteúdo.
- **Três modos**: `parado`, `simples` e `completo`. O HTML sai em `parado`. Só depois que o JavaScript carrega, e se não
  há pedido de movimento reduzido, passa a `simples` abaixo de 1024px ou a `completo` a partir daí.
- **Se o JavaScript falhar**: a seção continua em `parado`, com tudo visível e montado (RF-025).
- **Movimento reduzido**: a preferência é acompanhada com a página aberta, como o topo já faz. O
  `useReducedMotion` da versão instalada não serve, porque lê a preferência uma vez só.
- **Avanço de cada card**: `useScroll` mede de quando o card começa a aparecer até entrar inteiro na tela. O item da
  lista é medido e fica parado, e só o conteúdo dele se move.
- **Fim do movimento**: o card termina de se montar quando está inteiro na tela. Esse ponto é sempre alcançado, também
  na última linha e em telas altas (CS-011).
- **Sem mola nem duração**: a posição vem direto da rolagem. Uma mola continuaria o movimento depois de a pessoa parar
  de rolar, o que o RF-021 não permite.
- **Rolagem livre**: o código só lê a posição. Não fixa elementos, não cria pontos de parada, não intercepta mouse ou
  toque e não muda a velocidade (RF-022).
- **Troca de modo sem salto visível**: ao abrir a página, os cards estão abaixo do topo, fora da tela. Se ela for
  recarregada no meio da seção, um card que ainda está entrando pode se ajustar em até 48px, uma vez.

| O que se move | Computador (1024px ou mais) | Celular e tablet |
|---------------|-----------------------------|------------------|
| Card inteiro, com o texto | Sobe 48px. Da primeira à última coluna, o começo atrasa no máximo 10% do percurso. Todas terminam no mesmo ponto | Sobe 20px |
| Peças da ilustração | Cada uma vem de um lado, até 40px, com escala de no mínimo 0,95 até 1, uma depois da outra | Só a peça principal, até 16px |
| Título e texto | Só acompanham o card. Sem transparência, giro, corte ou mudança de tamanho | Igual |

O percurso é o trecho de rolagem entre o card começar a aparecer e estar inteiro na tela. A escala de 0,95 e o atraso de
10% são os valores iniciais, e Diego pode ajustá-los no piloto. Se mudarem, esta tabela e os testes mudam juntos.

As peças também não usam transparência: começam deslocadas e se encaixam. A área da ilustração corta o que passar
dela, para nenhuma peça cobrir o texto (RF-023).

Um botão de pausa não é necessário aqui: o critério 2.2.2 do WCAG trata de movimento que começa sozinho, e este só
existe enquanto a pessoa rola. O botão do topo continua controlando só o topo.

### Se a nota ficar abaixo de 90

A nota mínima de 90 é obrigatória. Abaixo dela, **o trabalho para e Diego é avisado** com as três notas e a causa
provável. Ele escolhe como recuperar, e nenhum passo abaixo é aplicado sem a resposta dele. Depois, a medição é repetida
até a nota do meio chegar a 90. As opções, da menor para a maior perda:

1. Tirar sombras das peças.
2. No celular, mover só o card.
3. Usar no Motion o caminho que o navegador anima sozinho, com menos cálculo em JavaScript.
4. No celular, deixar tudo parado.

A regra vale para todas as medições. A feature não fecha com nota abaixo de 90.

## Etapas

Cada etapa com código termina com lint, build e testes.

| Etapa | O que entrega | Como Diego confere |
|-------|---------------|--------------------|
| 0. Decisões | Respostas 1, 2, 3 e 6, registradas na tabela | Concluída em 2027-01-01 |
| 1. Base | Lighthouse de antes, textos novos em `perfil.ts`, fundo branco, duas passagens de cor e grade com os seis títulos e textos, em tom neutro e sem ilustração nem movimento | Compara com o RF-002 |
| 2. Card piloto | Card **APIs** completo: cor, ilustração, movimento no computador e no celular, movimento reduzido, falha do JavaScript, contraste e 3 medições do Lighthouse para celular | **PARADA**: recebe as notas. Abaixo de 90, escolhe como recuperar. Com 90 ou mais, vê com `npx serve out`, no computador e em um celular real, e aprova ou pede ajustes (decisão 4) |
| 3. Outros cinco cards | Cores e ilustrações dos demais, no padrão aprovado, com os testes ampliados card a card. Depois, [conferência manual](./quickstart.md) e Lighthouse com os seis cards | **PARADA**: recebe as notas, segue o guia e aprova os seis (decisão 5) |
| 4. Fechamento | Documentos da 001 atualizados e última rodada de lint, build e testes. Lighthouse de novo só se o código mudou depois da Etapa 3 | Recebe o aviso de que a feature terminou |

A Etapa 3 só começa com a nota do meio em 90 ou mais e a decisão 4 registrada. Os outros cinco cards ficam só com texto
durante o piloto, para Diego ver o card no lugar real. A publicação fica para o fim do projeto, pelas tarefas da 001.

## Testes

Todos continuam em `tests/pagina.spec.ts`. Os testes do topo não mudam.

| Teste | O que muda ou entra |
|-------|---------------------|
| Conteúdo, com e sem JavaScript | Seis títulos de nível 3 e seis textos. Até 100 palavras na seção e 230 na página, descontando só as ilustrações. Cada ferramenta em destaque existe no texto. Nada transparente |
| Linhas inteiras | 1 por linha em 360px, 2 em 768px e 3 em 1024 e 1280px |
| Movimento na rolagem (novo) | Em pontos da rolagem, na descida e na subida: mesma posição no mesmo ponto, nada se move com a rolagem parada, texto sem corte e sem nada por cima, e card montado quando está inteiro na tela. Em celular, tablet, computador e em uma tela muito alta. Também nos dois lados do limite de 1024px, com a largura mudando com a página aberta, ao recarregar no meio da seção e ao saltar para o meio ou o fim da página |
| Movimento reduzido | Ampliado: nenhum card ou peça fora da posição final, também se a preferência mudar com a página aberta |
| JavaScript desligado e com falha (o segundo é novo) | Com os arquivos de JavaScript bloqueados, o conteúdo está visível, e tudo está montado e parado |
| Ilustrações (novo, junto do conteúdo) | Seis, todas com `aria-hidden` e sem links, botões ou foco |
| Acessibilidade com axe | Continua na página inteira. O contraste dos textos dos cards entra com a função que já existe |

Lighthouse, texto em 200%, leitor de tela e a sensação do movimento são conferidos à mão.

## Estrutura do Projeto

```text
specs/002-reformular-competencias/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/secao.md
├── checklists/requirements.md
└── tasks.md                # criado pelo /speckit-tasks

src/
├── app/
│   ├── page.tsx            # muda: Competências sai de dentro de Entrada
│   └── globals.css         # muda: cores claras e passagens
├── blocos/
│   ├── competencias.tsx    # muda: grade e card
│   ├── ilustracoes.tsx     # novo: as seis ilustrações
│   └── montagem.tsx        # novo, de cliente: movimento do card e das peças
└── conteudo/
    └── perfil.ts           # muda: título, texto e ferramentas de cada card
tests/
└── pagina.spec.ts          # muda
```

- `competencias.tsx` e `ilustracoes.tsx` são componentes de servidor. Só `montagem.tsx` é de cliente, e recebe o
  conteúdo pronto.
- `montagem.tsx` não reaproveita `entrada.tsx`, que acontecia uma vez e saiu na feature 003, nem `cena.tsx`, que cuida do mouse e da pausa. O
  modo de acompanhar a preferência de movimento é o mesmo do topo.
- As ilustrações ficam separadas porque são grandes e só visuais. O `perfil.ts` continua só com textos sobre Diego.
- O destaque das ferramentas segue a ideia que o topo já usa para dividir um texto em trechos.
- `entrada.tsx`, `topo.tsx`, `cena.tsx` e `tecnologias.tsx` não mudam nesta feature. A 003 apagou o primeiro, refez o
  último e deu a `montagem.tsx` uma subida opcional, que Competências não usa.

## Riscos

| Risco | Como tratar |
|-------|-------------|
| A passagem do escuro para o branco parecer brusca ou acinzentada | Ajustar tons e altura na Etapa 2, com Diego vendo |
| O texto do card se mover enquanto é lido | Deslocamento pequeno, que termina quando o card está inteiro na tela |
| Ilustrações parecerem clicáveis ou dados reais | Regras acima e aprovação de Diego |
| O movimento parecer atrasado ou travado em celular simples | Mover só posição e tamanho, sem mola, e conferir em um celular real na Etapa 2 |
| O HTML sair com os cards deslocados, e não montados | O modo inicial é `parado`, e o teste com JavaScript bloqueado confere |
| A nota cair por causa do movimento ou das ilustrações | Medir nas Etapas 1, 2 e 3. Abaixo de 90, parar e [avisar Diego](#se-a-nota-ficar-abaixo-de-90) |
| Chrome do teste não representar Safari e Firefox | Conferir à mão em pelo menos um deles, se Diego tiver acesso |
