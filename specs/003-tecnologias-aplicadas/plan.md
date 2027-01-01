# Plano de Implementação: Tecnologias e Onde São Aplicadas

**Branch**: `feature/tech-e-praticas-que-aplico` | **Data**: 2027-01-01 | **Spec**: [spec.md](./spec.md)

## Resumo

A lista de 12 nomes dá lugar a dez cards em fundo escuro, cada um com ilustração, nome e a frase aprovada. Os cards e as
peças se montam conforme a rolagem, na ida e na volta, com a mesma solução de Competências. O conteúdo vem montado no
HTML, e só a animação depende de JavaScript. O card C#, .NET e ASP.NET fica pronto primeiro, com medição de desempenho,
para Diego aprovar antes dos outros nove.

## Decisões de Diego

Esta tabela registra as aprovações desta feature, inclusive a exigida pelo CS-004.

| # | Decisão | Recomendação | Quando | Resposta e data |
|---|---------|--------------|--------|-----------------|
| – | Frases, limites de palavras e saída de React | RF-002, RF-003 e RF-016 | Definido na spec | Aprovados, 2027-01-01 |
| – | Movimento ligado à rolagem, com o Motion que já existe | Reaproveitar `montagem.tsx` | Definido | Pedido de Diego, 2027-01-01 |
| – | Ícones do topo nas ilustrações | Reaproveitar quando existirem | Definido | Pedido de Diego, 2027-01-01 |
| 1 | Incluir ilustração e movimento na spec | Incluir | Definido | Incluídos no RF-017 ao RF-021, 2027-01-01 |
| 2 | Cards largos e destaque | Ver [Cards largos](#cards-largos-e-destaque) | Definido | O primeiro e o último largos, como na referência, e todos com a mesma altura e o mesmo peso, 2027-01-01 |
| 3 | Trocar o teste que protege a lista antiga | Trocar. Ver [Testes](#testes) | Definido | Troca autorizada, 2027-01-01 |
| 4 | Card piloto: visual, movimento, altura no celular e ideias das outras nove ilustrações | Decidir vendo a página | Fim da Etapa 2 | Visual, altura no celular, destaque de C# e .NET e ideias das outras nove ilustrações aprovados, 2027-01-01. Movimento: o card inteiro DEVE se mover de forma visível, e não só o conteúdo. Diego escolheu aumentar a subida só em Tecnologias, viu o resultado e aprovou o piloto, 2027-01-01 |
| 5 | Dez cards prontos | Decidir vendo a página | Fim da Etapa 3 | Aprovados, 2027-01-01 |
| 6 | Contar só as ilustrações de Competências no teste que exige seis na página inteira | Ajustar. Ver [Testes](#testes) | Definido | Ajuste autorizado, 2027-01-01 |
| 7 | Altura da área do desenho no tablet | 240px, como no computador | Definido | Aprovada, 2027-01-01 |

## Contexto Técnico

**Linguagem**: TypeScript 6.0.3

**Dependências principais**: Next.js 16.5.3 (App Router), React 19.3.1, Tailwind CSS 4.3.5 e motion 15.1.0

**Armazenamento**: nenhum

**Testes**: Playwright com axe, sobre a pasta `out`

**Navegadores**: os mesmos da 001

**Tipo de projeto**: site estático

**Meta de desempenho**: nota 90 ou mais no Lighthouse para celular

**Limites**: WCAG 2.2 AA, largura mínima de 360px, 120 palavras na seção e 230 na página

**Tamanho**: 1 seção, 10 cards, 10 ilustrações com até 4 peças

Dependências novas: nenhuma. Não há dúvida técnica pendente.

## Verificação da Constitution

| Princípio | Como o plano atende | Situação |
|-----------|---------------------|----------|
| I. Conteúdo Verdadeiro | Frases iguais às do RF-003. Ilustrações só com dados fictícios, aprovadas por Diego | Atende |
| II. Privacidade | Nenhum cliente, pessoa ou dado de saúde, inclusive nos desenhos | Atende |
| III. Dados Válidos | Não há envio de dados | Não se aplica |
| IV. Acessibilidade | Títulos reais, desenhos fora do leitor de tela, contraste calculado e movimento reduzido. Nada recebe foco | Atende |
| V. Celular e Desempenho | Um card por linha em 360px, uma peça em movimento no celular e Lighthouse em três etapas, com parada abaixo de 90 | Atende |
| VI. Simplicidade | Reaproveita `montagem.tsx`, com um ajuste opcional. Um arquivo novo, e `entrada.tsx` sai por falta de uso | Atende |
| VII. Qualidade | Lint, build e testes ao fim de cada etapa com código | Atende |

Resultado igual antes da pesquisa e depois do desenho. Não há violações a justificar.

## Visual

### O que vem da referência

| Da referência | Na seção | Não entra |
|---------------|----------|-----------|
| Mosaico de cards largos e estreitos | Três colunas, com card largo no começo e no fim | – |
| Área do desenho embutida no card, com uma pequena margem | Igual, em tons escuros | Fundo claro |
| Desenho em cima, nome e frase curta embaixo | Igual | Textos e etiquetas |
| Símbolo ao lado de um pequeno painel | Ícone do topo ao lado de um painel próprio | Imagens, painéis e marca azul da referência |
| Painéis com botões, campos e chaves | Nada com aparência de controle, por causa do RF-012 | Botões, abas e "Try it free" |

As imagens são paradas. A sensação de movimento tirada delas é a de painéis soltos que se encaixam ao lado do símbolo.

### Organização

```text
Computador (1024px ou mais)          Tablet (768 a 1023px)     Celular
┌─────────────────────┬──────────┐   ┌─────────────────────┐   ┌──────────┐
│ C#, .NET e ASP.NET  │ Entity…  │   │ C#, .NET e ASP.NET  │   │ C#, .NET │
├──────────┬──────────┼──────────┤   ├──────────┬──────────┤   ├──────────┤
│ SQL      │ Azure    │ Angular  │   │ Entity…  │ SQL      │   │ Entity…  │
├──────────┼──────────┼──────────┤   │ Azure    │ Angular  │   ├──────────┤
│ TypeScr… │ JavaScr… │ Flutter  │   │ TypeScr… │ JavaScr… │   │ SQL      │
├──────────┼──────────┴──────────┤   │ Flutter  │ Next.js  │   ├──────────┤
│ Next.js  │ Spec Kit (SDD)      │   ├──────────┴──────────┤   │    …     │
└──────────┴─────────────────────┘   │ Spec Kit (SDD)      │   └──────────┘
                                     └─────────────────────┘
```

Os dez cards fecham linhas inteiras em todas as larguras, na ordem do RF-003.

### Cards largos e destaque

O primeiro e o último cards são largos, como na referência. Todos têm a mesma altura na linha, a mesma cor e nomes do
mesmo tamanho. Nenhum card recebe nome maior ou cor própria.

O destaque de C# e .NET (RF-009) vem de o card abrir a seção, ser largo e ser o único com dois símbolos. No celular, onde
todos têm a mesma largura, vem da primeira posição e dos dois símbolos. Diego confere no piloto se isso basta.

### Card

- **Nome**: título de nível 3, em peso maior e com cerca de 1,5rem em todos os cards. **Frase**: texto comum, em cinza.
- **Alturas**: a área do desenho tem altura fixa por largura de tela: cerca de 176px no celular e 240px no tablet e no computador.
  Assim, os nomes da mesma linha ficam alinhados, também ao lado de um card largo.
- **Celular**: a área mais baixa existe porque dez cards empilhados deixam a seção longa, o que afeta o CS-002.

| Fundo | Onde | Nome `#F5F7FA` | Frase `#A3ACBC` |
|-------|------|----------------|-----------------|
| `#10151F` | Seção e área do desenho | 17,03:1 | 7,99:1 |
| `#19202D` | Todos os cards | 15,22:1 | 7,14:1 |
| `#232D3F` | Painéis dos desenhos | 12,89:1 | 6,05:1 |

O mínimo é 4,5:1. O cinza `#7C8798` não serve para texto nesses cards, pois fica abaixo dele. O fundo dos
painéis é a única cor nova.

## Ilustrações

Feitas com HTML e CSS. Cada uma tem de três a quatro peças, cada peça vindo de um lado diferente. A peça em **negrito** é a
única que se move no celular.

| Card | Ideia | Peças |
|------|-------|-------|
| C#, .NET e ASP.NET (piloto) | Os dois símbolos sustentam uma API | Símbolo do .NET, símbolo do C#, **painel com um trecho de rota em C#**, lista de rotas fictícias |
| Entity Framework e Dapper | Dois caminhos chegam aos mesmos dados | Painel de classe, painel de consulta, **cilindro de dados** |
| SQL Server | Uma linha em evidência em uma tabela | Símbolo, **tabela**, linha destacada |
| Azure | Partes que se ligam ao redor do símbolo | Símbolo, pipeline, função, **aplicativo no ar** |
| Angular | Uma tela formada por componentes | Símbolo, menu em blocos, **área principal** |
| TypeScript | Um campo com tipo certo | Símbolo, **linha `preco: number`**, sinal de conferido |
| JavaScript | Um evento muda a tela | Símbolo, evento, **bloco que muda** |
| Flutter | A mesma tela feita de partes | Símbolo, aparelho, **lista genérica, sem dado de saúde** |
| Next.js | Três faixas abstratas, sem texto nem aparência de tela | Símbolo, faixa escura, **faixa clara**, faixa escura |
| Spec Kit (SDD) | Da ideia ao código | Símbolo, spec, plano e tarefas, **código** |

- As ideias das nove últimas são propostas e fazem parte da decisão 4.
- **Ícones**: os dez arquivos de `public/icones` são usados sem alteração, no bloco 3D do topo. Entity Framework e Dapper
  não têm ícone no topo, então recebem só formas próprias, sem logo.
- Nenhum desenho repete os de Competências, parece um sistema real ou tem aparência de botão.
- Cada ilustração tem `aria-hidden` e a marca `data-ilustracao`, que o teste de palavras já desconta.

## Movimento

Mesmas regras aprovadas em [Competências](../002-reformular-competencias/plan.md#como-funciona). A subida do card é maior
aqui, a pedido de Diego na decisão 4, para se perceber que o card inteiro se move. Em Competências ela continua em 48px e 20px:

| O que se move | Computador (1024px ou mais) | Celular e tablet |
|---------------|-----------------------------|------------------|
| Card inteiro, com o texto | Sobe 120px, com atraso de até 10% entre colunas | Sobe 56px |
| Peças | Até 40px cada, com escala de 0,95 até 1, uma depois da outra | Só a principal, até 16px |

- **Início e fim**: começa quando o card aparece embaixo e termina quando ele está inteiro na tela. Por isso, ele já está
  completo ao chegar à área principal. Esse ponto é alcançado também no último card e em telas muito altas.
- **Ida e volta**: a posição vem direto da rolagem, sem mola, duração ou transparência.
- **Rolagem livre**: o código só lê a posição da página.
- **Parado e completo**: é o estado do HTML. Continua assim com movimento reduzido ou se o JavaScript falhar.
- **Entrada atual**: `Entrada` sai da seção, pois os dois movimentos juntos deslocariam o card duas vezes.

### Reaproveitamento

`montagem.tsx` ganha só uma propriedade **opcional**, com a subida do card. Sem ela, valem as medidas de Competências, que
continua igual. A largura dos cards é definida na lista,
e a propriedade `ordem`, que só serve para o atraso, recebe a coluna em que o card começa.

`ilustracoes.tsx`, `competencias.tsx`, `cena.tsx` e `topo.tsx` também não mudam.

### Se a nota ficar abaixo de 90

O trabalho para, e Diego recebe as três notas e a causa provável. Nenhuma opção é aplicada sem a resposta dele:

1. Tirar sombras das peças.
2. Reduzir o número de peças dos outros nove cards.
3. No celular, mover só o card nesta seção.
4. No celular, deixar esta seção parada.

As opções 3 e 4 também exigem mudar a spec antes, com aprovação de Diego: as duas contrariam a História 4, e a opção 4
contraria também o RF-019.

As opções valem só para Tecnologias. As opções 3 e 4 exigem um ajuste opcional em `montagem.tsx`, com Competências
conferida pelos testes dela.

## Etapas

Cada etapa com código termina com lint, build e testes.

| Etapa | O que entrega | Como Diego confere |
|-------|---------------|--------------------|
| 0. Decisões | Respostas 1 a 3 e spec atualizada | Concluída em 2027-01-01 |
| 1. Base | Lighthouse de antes, textos em `perfil.ts`, dez cards só com nome e frase, sem desenho nem movimento | Compara com o RF-003 |
| 2. Piloto | Card **C#, .NET e ASP.NET** completo: ilustração, movimento, movimento reduzido, falha do JavaScript e 3 medições do Lighthouse | **PARADA**: vê no computador e em um celular real e responde à decisão 4 |
| 3. Outros nove cards | Ilustrações e movimento no padrão aprovado, com testes card a card, conferência manual e Lighthouse | **PARADA**: recebe as notas e responde à decisão 5 |
| 4. Fechamento | Documentos da 001 e da 002 atualizados e última rodada de lint, build, testes e Lighthouse | Recebe o aviso de que a feature terminou |

A Etapa 3 só começa com a decisão 4 registrada e a nota do meio em 90 ou mais.

## Testes

Todos ficam em `tests/pagina.spec.ts`. As funções que medem cards e rolagem em Competências são reaproveitadas.

| Teste | O que confere |
|-------|---------------|
| Conteúdo, com e sem JavaScript | Dez nomes e dez frases na ordem do RF-003. Sem React. Até 120 palavras na seção e 230 na página. Nenhuma frase igual às de Competências |
| Peso e destaque | Nomes do mesmo tamanho, menores que o nome de Diego. Cards da mesma linha com a mesma altura. C#, .NET e ASP.NET é o primeiro, largo no computador e no tablet, e o único com dois símbolos |
| Linhas inteiras | Em 360, 768, 1024 e 1280px, sem espaço sobrando |
| Rolagem nos dois sentidos | Mesma posição no mesmo ponto, nada se move com a rolagem parada, texto sempre legível e card montado quando inteiro. Em celular, tablet, computador e tela muito alta |
| Recarregar no meio da seção | Com o card em partes diferentes do percurso, no celular e no computador |
| Movimento reduzido | Nada sai do lugar, também se a preferência mudar com a página aberta |
| JavaScript desligado e bloqueado | Tudo visível, montado e parado |
| Ilustrações | Dez, com `aria-hidden` e sem links, botões ou foco |
| Acessibilidade | Axe na página inteira e contraste dos textos |
| Competências | Os testes dela continuam passando. Só muda a contagem de ilustrações, descrita abaixo |

**Teste trocado, com autorização de Diego (decisão 3)**: "Tecnologias continua como antes" exige 12 itens e a entrada antiga, que a
spec nova retira. O fundo escuro
e os itens inteiros na tela continuam conferidos, e a entrada dá lugar ao teste de rolagem. O teste de conteúdo também troca
os 12 nomes pelos dez cards e o limite de 140 pelo de 230.

**Teste ajustado, com autorização de Diego (decisão 6)**: "ilustrações em …px" exige seis ilustrações na página inteira e
falharia já no piloto. A contagem passa a olhar só a seção Competências e continua exigindo exatamente seis. O ajuste
entra na Etapa 2, junto com a primeira ilustração.

## Estrutura do Projeto

```text
specs/003-tecnologias-aplicadas/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/secao.md
├── checklists/requirements.md
└── tasks.md                       # criado pelo /speckit-tasks

src/
├── app/
│   ├── page.tsx                   # muda: Tecnologias sai de dentro de Entrada
│   └── globals.css                # muda: uma cor nova e saída da regra de Entrada
├── blocos/
│   ├── tecnologias.tsx            # muda: grade e card
│   ├── ilustracoes-tecnologias.tsx # novo: as dez ilustrações
│   ├── montagem.tsx               # muda: subida do card opcional
│   └── entrada.tsx                # sai: fica sem uso
└── conteudo/
    └── perfil.ts                  # muda: nome e frase de cada tecnologia
tests/
└── pagina.spec.ts                 # muda
```

`tecnologias.tsx` e `ilustracoes-tecnologias.tsx` são componentes de servidor. O `lucide-react` continua no projeto, pois o
topo o usa.

## Riscos

| Risco | Como tratar |
|-------|-------------|
| **Nota do Lighthouse**: a página passa de 6 para 16 cards animados. Na 002, as notas variaram de 78 a 100 com os seis cards | Medir antes, no piloto e no fim, com o computador livre. No máximo 4 peças por card. Abaixo de 90, parar |
| **O piloto não prevê a nota dos dez cards** | Medir de novo na Etapa 3, antes da aprovação final |
| **Seção longa no celular**, com dez cards empilhados, e tecnologia mais difícil de achar | Desenho mais baixo e nomes em destaque. Diego avalia no piloto, e o CS-002 é conferido na Etapa 3 |
| C# e .NET perderem destaque, porque todos os cards têm o mesmo peso e Spec Kit também é largo | Primeira posição e dois símbolos só nele. Diego avalia no piloto e, se não bastar, escolhe um reforço. Nome maior, cor própria ou outro peso visual exigem mudar o RF-009 antes |
| Seções parecidas demais, com a mesma montagem | Fundo escuro, área embutida, mosaico e símbolos próprios desta seção |
| Ilustrações parecerem clicáveis ou sistemas reais | Regras acima e aprovação de Diego |
| Uso das marcas | Mesmos arquivos e cuidados da [pesquisa da 001](../001-apresentacao-profissional/research.md#11-ícones-das-tecnologias-e-marcas), sem alterar os símbolos |
