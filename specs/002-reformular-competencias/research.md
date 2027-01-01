# Pesquisa: Reformular a Seção Competências

**Data**: 2027-01-01 | **Plano**: [plan.md](./plan.md)

## 1. Efeito de rolagem

**Decisão**: Motion 15.1.0, com `useScroll` e `useTransform`. Escolha de Diego em 2027-01-01. A recomendação anterior
era CSS.

**Motivo**:

- Já está no projeto e funciona em todos os navegadores do site.
- Serve à prática de animação em React, objetivo registrado na 001.
- JavaScript pode ser usado, desde que o conteúdo não dependa dele.

**Cuidados**, para cumprir a spec:

- O Motion põe no HTML o estado inicial da animação. Por isso, o modo inicial é o montado, e o deslocamento só entra
  depois que o JavaScript carrega.
- Sem `useSpring`, que continuaria o movimento depois da rolagem.
- Só posição e tamanho mudam, nunca a transparência.

**Suporte da alternativa em CSS**, conforme os dados do MDN consultados nesta data:

| Recurso | Chrome e Edge | Safari | Firefox |
|---------|---------------|--------|---------|
| `animation-timeline` e `view()` | 115 | 26 | 159, de 2026-10-27 |

**O que foi conferido no Motion 15.1.0 instalado**:

- A medição do `useScroll` usa a posição do elemento no layout e ignora o deslocamento da animação.
- `useScroll` usa a linha do tempo nativa quando o intervalo pode ser convertido. Só
  `opacity`, `clipPath`, `filter` e `transform` completos entram nesse caminho. Com posição e tamanho separados,
  o cálculo é em JavaScript. O custo é medido no card piloto.
- O `useReducedMotion` não acompanha a mudança com a página aberta, como já registrado na 001.

**Alternativas**:

- **CSS com `animation-timeline`**: não usa JavaScript e resolve as condições no próprio CSS, mas não funciona em
  navegadores mais antigos nem serve à prática de React. Recusado por Diego.
- **Os dois juntos**: recusado, por manter duas versões do mesmo efeito.
- **`whileInView`, como hoje**: recusado, porque acontece uma vez e não acompanha a rolagem.

**Fontes**: [dados do MDN para `animation-timeline`](https://github.com/mdn/browser-compat-data/blob/main/css/properties/animation-timeline.json),
[guia do WebKit](https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/),
[guia do Chrome](https://developer.chrome.com/articles/scroll-driven-animations),
[`useScroll`](https://motion.dev/docs/react-use-scroll) e código dos pacotes instalados.

## 2. Intervalo do movimento

**Decisão**: começar quando o alto do card chega à parte de baixo da tela e terminar quando a parte de baixo do card
chega lá, ou seja, quando ele está inteiro na tela. No `useScroll`, é o intervalo `["start end", "end end"]`.

**Motivo**: esse ponto sempre é alcançado, mesmo na última linha e em telas altas. Um fim no meio da tela poderia
não ser atingido, e o card ficaria incompleto. Também garante que o texto esteja parado quando o card pode ser lido
por inteiro.

**Alternativa**: terminar com o card no centro da tela. Daria mais tempo ao efeito, mas falha em telas muito altas.

## 3. Ilustrações

**Decisão**: HTML e CSS, com medidas proporcionais à largura da ilustração.

**Motivo**: não há arquivo para baixar, as cores vêm do tema e o Motion pode mover cada peça sozinha.

**Alternativas**:

- **SVG no HTML**: escala bem, mas mover partes internas de um SVG costuma custar mais ao navegador.
- **Imagens prontas**: recusadas, porque as peças não se moveriam separadas e haveria mais para baixar.
- **Ícones do Lucide**: já existem, mas não mostram a competência em uso.

## 4. Contagem de palavras

**Decisão**: o teste esconde só as ilustrações e conta o restante do texto visível.

**Motivo**: a conta atual usa o texto mostrado na tela, que inclui elementos ignorados por leitores de tela.
Descontar tudo que tem `aria-hidden` poderia esconder texto de outra parte por engano.

**Conferência**: a seção tem 95 palavras, com o título. O topo, os títulos e as ferramentas em destaque somam 44,
abaixo das 60 do CS-002.

## 5. Cores

**Decisão**: tinta `#10151F`, texto `#4A5568`, neutro `#EEF1F6`, azul `#DCE8F5`, lilás `#E7E3F6` e verde
`#E0EEE6`, sobre branco.

**Motivo**: a tinta é o fundo escuro do topo, o que liga as duas partes. O menor contraste de texto é 5,99:1. Os
valores foram calculados com a fórmula do WCAG e estão no [plano](./plan.md#cores-e-contraste).

**Alternativa**: texto em `#5F6B7E`, recusado porque tem 4,30:1 sobre o lilás.
