# Tarefas: Tecnologias e Onde São Aplicadas

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [research.md](./research.md),
[data-model.md](./data-model.md), [contracts/secao.md](./contracts/secao.md) e [quickstart.md](./quickstart.md)

**Criado em**: 2027-01-01

**Testes**: pedidos pelo plano, todos em `tests/pagina.spec.ts`.

## Como ler

Formato: `- [ ] Número [P] [História] Descrição`

- **[P]**: pode ser feita ao mesmo tempo que as outras [P] da mesma fase.
- **[US1] a [US4]**: história da spec que a tarefa atende.
- **PARADA**: o trabalho é interrompido. A tarefa seguinte não começa sem a resposta de Diego.

## Regras para todas as tarefas

- `npm run lint`, `npm run build` e `npm test` passam antes de concluir qualquer tarefa de código. O build vem antes dos
  testes, que leem a pasta `out`.
- Cada teste é escrito antes do código e precisa falhar primeiro. Ele só é marcado como concluído com o código que o faz
  passar. Por isso, estes grupos são concluídos juntos: **T004 a T007**, **T008 e T009**, **T010 a T012** e
  **T013 a T018**.
- Um teste de proteção já passa antes do código. Nesse caso, quebrar por um momento o que ele protege, confirmar que falha e
  desfazer.
- Se um teste falhar, corrigir a causa. Nenhum teste é apagado nem enfraquecido. As únicas trocas autorizadas são as das
  decisões 3 e 6 de `plan.md`, feitas na T004, na T005 e na T013.
- `ilustracoes.tsx`, `competencias.tsx`, `cena.tsx` e `topo.tsx`, em `src/blocos/`, não mudam. Em `montagem.tsx`, a única
  mudança é a subida opcional do card, aprovada por Diego na decisão 4. Competências não a usa e continua igual.
- Nenhuma dependência nova. Nenhum texto sobre Diego é inventado ou alterado. Se for preciso mudar a spec ou o plano, parar e
  perguntar a Diego.
- Antes de escrever código do Next.js, ler o guia do assunto em `node_modules/next/dist/docs/`, como pede o `AGENTS.md`.
- **Desempenho**: se a nota do meio ficar abaixo de 90 em qualquer medição, o trabalho **para**, e Diego recebe as três notas,
  a causa provável e as opções de "Se a nota ficar abaixo de 90" de `plan.md`. Nenhuma opção é aplicada sem a resposta dele.
- **Ao parar ou terminar**, informar: tarefas concluídas e pendentes, resultado dos testes, nota de desempenho e como conferir
  no computador e no celular.
- Commits, envio ao repositório remoto, merge e publicação só acontecem quando Diego pedir.

## Relação com as etapas do plano

| Etapa do plano | Tarefas |
|----------------|---------|
| 0. Decisões | Concluída em 2027-01-01 |
| 1. Base | T001 a T012 |
| 2. Piloto | T013 a T022, com **PARADA** na T022 |
| 3. Outros nove cards | T023 a T035, com **PARADA** na T035 |
| 4. Fechamento | T036 a T038 |

---

## Fase 1: Preparação

**Objetivo**: saber como a página está antes de mudar.

- [X] T001 Rodar `npm run lint`, `npm run build` e `npm test` e medir o Lighthouse para celular 3 vezes sobre `out`, servida com `npx serve out`, em janela anônima e com o computador livre. Anotar em "Medições" deste `tasks.md` (CS-008)

---

## Fase 2: Base comum

**Objetivo**: preparar os testes e a cor que as histórias usam, sem mudar a página.

**⚠️ Bloqueia todas as histórias.**

- [X] T002 [P] Em `tests/pagina.spec.ts`, fazer `cardDe`, `lerCard` e `rolarAte` receberem também a seção, para servirem a Competências e a Tecnologias. Os testes de Competências continuam com as mesmas conferências e passam
- [X] T003 [P] Criar em `src/app/globals.css` a cor `#232D3F` dos painéis, com nome novo, conforme "Card" de `plan.md`. Nenhuma cor existente muda

**Conferência**: a página continua igual, e os testes passam.

---

## Fase 3: História 1 - Entender onde Diego aplica cada tecnologia (P1) 🎯 MVP

**Objetivo**: os dez nomes e as dez frases aprovadas no lugar da lista antiga.

**Teste independente**: abrir a seção e comparar cada nome e frase com o RF-003.

### Testes

- [X] T004 [US1] Atualizar em `tests/pagina.spec.ts` o teste "conteúdo", com e sem JavaScript. Trocar os 12 nomes pelos dez títulos de nível 3, cada um seguido de uma só frase, na ordem do RF-003 e com os textos repetidos no teste. Cada frase tem até 12 palavras e é diferente de todos os textos de Competências. React não aparece na seção. Até 120 palavras na seção e 230 na página, no lugar de 140. Os limites de 100 palavras de Competências e de 60 do essencial continuam (RF-001 a RF-005, RF-015, RF-016, CS-001, CS-003, CS-009)
- [X] T005 [US1] Trocar em `tests/pagina.spec.ts` o teste "Tecnologias continua como antes", conforme a decisão 3 de `plan.md`. Manter o fundo `#10151F` e os itens inteiros na tela, agora dez. Retirar a conferência da entrada antiga e exigir que a seção não saia do lugar ao rolar. O movimento dos cards ganha teste próprio na T014 (RF-002, RF-011)

### Implementação

- [X] T006 [US1] Trocar em `src/conteudo/perfil.ts` os 12 nomes pelos dez itens, conforme `Seção.Título`, `Seção.Tecnologias`, `Tecnologia aplicada.Nome` e `Tecnologia aplicada.Frase` de `data-model.md`. Ajustar o tipo `Tecnologia`. Só compila junto com a T007 (RF-002 a RF-008)
- [X] T007 [US1] Refazer `src/blocos/tecnologias.tsx` como componente de servidor: título de nível 2 como hoje e lista com dez itens, cada um com um único bloco interno, que é o card, com título de nível 3 e frase. Sem ilustração, movimento ou ícones do Lucide. Em `src/app/page.tsx`, passar os dados novos e tirar Tecnologias de dentro de `Entrada`. Apagar `src/blocos/entrada.tsx`, que fica sem uso, e a regra `.entrada` de `src/app/globals.css`, mantendo a de `.icone` (RF-001, RF-002, RF-011, RF-012, RF-015)

**Conferência**: o conteúdo está completo e igual ao RF-003. Esta já é uma versão útil.

---

## Fase 4: História 2 - Encontrar rapidamente uma tecnologia (P2)

**Objetivo**: nomes fáceis de achar, em um mosaico sem sobras que começa por C# e .NET.

**Teste independente**: escolher uma tecnologia do RF-003 e localizá-la lendo só os nomes.

### Testes

- [X] T008 [US2] Escrever em `tests/pagina.spec.ts` o teste de peso e de linhas inteiras de Tecnologias, em 360, 768, 1024 e 1280px. **Nomes**: todos do mesmo tamanho, maiores e de peso maior que as frases, e menores que o nome de Diego. **Linhas**: cards por linha em 360px, um em cada; em 768px, 1, 2, 2, 2, 2 e 1; em 1024 e 1280px, 2, 3, 3 e 2. Sem espaço sobrando, com a mesma altura na linha e a mesma cor em todos. **Largura**: o primeiro e o último ocupam duas colunas a partir de 768px (RF-009, RF-010)

### Implementação

- [X] T009 [US2] Montar a grade e o card em `src/blocos/tecnologias.tsx`, conforme "Organização", "Cards largos e destaque" e "Card" de `plan.md`. A largura do primeiro e do último é definida na lista, porque o item de `montagem.tsx` não recebe classe. Ainda sem a área do desenho, para nenhum card mostrar um espaço vazio (RF-009, RF-010, RF-012)

**Conferência**: nomes fáceis de achar e C#, .NET e ASP.NET em primeiro. O destaque se completa com os dois símbolos, no
piloto.

---

## Fase 5: História 3 - Ler tudo em qualquer tela e sem animações (P2)

**Objetivo**: o mesmo conteúdo em celular, texto ampliado, teclado, leitor de tela, movimento reduzido e sem JavaScript.

**Teste independente**: ler a seção em 360px, com texto em 200%, com leitor de tela, com movimento reduzido e sem JavaScript.

### Testes

- [X] T010 [US3] Ampliar em `tests/pagina.spec.ts` os testes de acessibilidade, largura e teclado para Tecnologias. **Contraste**: título da seção, nomes e frases com 4,5:1 ou mais sobre o fundo real, usando a função `contraste`. Manter o axe na página inteira. **Largura**: em 360, 768, 1024 e 1280px, sem rolagem horizontal e sem texto cortado. **Teclado**: nada na seção recebe foco, a ordem do Tab não muda, e Espaço e Page Down chegam ao fim da página (RF-012 a RF-014, CS-005, CS-007)
- [X] T011 [US3] Escrever em `tests/pagina.spec.ts` o teste de Tecnologias sem JavaScript, desligado e com os arquivos `.js` bloqueados, e com movimento reduzido: dez nomes e dez frases visíveis e parados durante a rolagem, em 360 e 1280px (RF-015, CS-006)

### Conferência da base

- [X] T012 [US3] Ver a seção em `out`, em 360 x 640, 768 x 1024, 1024 x 768 e 1280 x 800px e com texto em 200%: cortes, sobreposições, nomes longos, espaços sobrando e passagem de cor a partir de Competências. Corrigir em `src/blocos/tecnologias.tsx` e `src/app/globals.css` o que aparecer aqui, na T010 e na T011 (RF-011, RF-013, RF-014, CS-005)

**Conferência**: Histórias 1 a 3 prontas. Os dez cards têm só nome e frase.

---

## Fase 6: História 4, parte 1 - Card piloto C#, .NET e ASP.NET (P3)

**Objetivo**: um card completo, com ilustração e movimento, para Diego aprovar antes dos outros.

**Teste independente**: o piloto se monta e volta com a rolagem. Ele fica montado e parado com movimento reduzido e sem
JavaScript.

**⚠️ Só C#, .NET e ASP.NET ganha ilustração e movimento nesta fase. Os outros nove continuam só com texto.**

### Testes

- [X] T013 [US4] Criar em `tests/pagina.spec.ts` a lista de cards prontos de Tecnologias, por enquanto só com C#, .NET e ASP.NET, e o teste das ilustrações, com e sem JavaScript, em 360, 768, 1024 e 1280px. Cada card da lista tem uma ilustração com `data-ilustracao`, `aria-hidden`, 3 ou 4 elementos `data-peca`, exatamente um `data-principal` e nenhum link, botão ou foco. Se houver texto nas peças, ele tem contraste de 4,5:1 ou mais, não quebra e não sai da peça nem da ilustração. **Símbolos**, contados pelas imagens de `/icones/`: dois em C#, .NET e ASP.NET, nenhum em Entity Framework e Dapper e um nos outros. Os cards fora da lista não têm ilustração. **Decisão 6**: no teste "ilustrações em …px" que já existe, contar só as da seção Competências, ainda exatamente seis (RF-009, RF-017, RF-018)
- [X] T014 [US4] Levar em `tests/pagina.spec.ts` os testes de movimento de Competências para os cards prontos de Tecnologias, com as mesmas conferências e as medidas de "Movimento" de `plan.md`: rolagem nos dois sentidos em 360 x 640, 768 x 1024, 1280 x 800 e 1280 x 3000px, roda do mouse, saltos para o meio e o fim da página e troca de modo em 1024px. O atraso entre colunas é conferido nas linhas em que todos os cards estão prontos, seguindo as linhas da T008 (RF-019 a RF-021, CS-010, CS-011)
- [X] T015 [US4] Levar em `tests/pagina.spec.ts` para os cards prontos de Tecnologias os testes de recarregar no meio da seção, com o card em 50% e 120% do percurso, em 360 e 1280px, e de movimento reduzido, também quando a preferência muda com a página aberta, em 360, 768 e 1280px (RF-015, RF-020, CS-006, CS-011)
- [X] T016 [US4] Ampliar em `tests/pagina.spec.ts` o teste da T011: sem JavaScript, desligado e bloqueado, a ilustração e as peças dos cards prontos estão visíveis, montadas e paradas durante a rolagem. Com os arquivos de `/icones/` bloqueados, os dez nomes e as dez frases continuam visíveis e sem corte (RF-015, CS-006)

### Implementação

- [X] T017 [US4] Criar `src/blocos/ilustracoes-tecnologias.tsx`, componente de servidor, com a ilustração de **C#, .NET e ASP.NET**: símbolo do .NET, símbolo do C#, painel com um trecho de rota em C# (peça principal) e lista de rotas fictícias. Seguir `Ilustração.Tecnologia`, `Ilustração.Peças`, `Ilustração.Peça principal` e `Ilustração.Símbolo` de `data-model.md` e as regras de "Ilustrações" de `plan.md`. Usar `Peca`, de `montagem.tsx`, a classe `bloco` e os arquivos de `public/icones`, carregados como em `src/blocos/cena.tsx` e com texto alternativo vazio. As peças são medidas pela altura da área, conforme a seção 4 de `research.md`. Nesta fase, os outros nomes podem ficar sem ilustração (RF-009, RF-017, RF-018)
- [X] T018 [US4] Aplicar em `src/blocos/tecnologias.tsx` a área do desenho, com as alturas de "Card" de `plan.md`, e `CardQueSeMonta`, de `montagem.tsx`, só no piloto. A área corta o que passar dela. A propriedade `ordem` recebe a coluna em que o card começa no computador, a partir de 0: 0, 2, 0, 1, 2, 0, 1, 2, 0 e 1, na ordem do RF-003 (RF-019 a RF-021)

### Conferência do piloto

- [X] T019 [US4] Ver o piloto em `out`, em 360 x 640, 768 x 1024, 1024 x 768 e 1280 x 800px, no começo, no meio e no fim do movimento, e com texto em 200%. Ele não parece clicável, a tela de um sistema real nem um desenho de Competências. A falta de desenho nos outros cards é esperada. Corrigir em `src/blocos/ilustracoes-tecnologias.tsx`, `src/blocos/tecnologias.tsx` e `src/app/globals.css` (RF-012, RF-018, RF-020)
- [X] T020 [US4] Conferir o topo e Competências: todos os testes deles em `tests/pagina.spec.ts` passam, e `git diff main` não mostra mudança em `montagem.tsx`, `ilustracoes.tsx`, `competencias.tsx`, `cena.tsx` e `topo.tsx` de `src/blocos/`. Ver os dois na página
- [X] T021 [US4] Medir o Lighthouse para celular 3 vezes sobre `out`, como na T001, e anotar em "Medições" deste `tasks.md`. Abaixo de 90 na nota do meio, **PARADA** imediata, conforme a regra de desempenho (CS-008)
- [X] T022 [US4] 🛑 **PARADA 1**: entregar a Diego as três notas e os endereços de `npx serve out`, o local para o computador e o de rede para um celular real. Pedir a resposta à decisão 4 pelos passos de "Card piloto" de `specs/003-tecnologias-aplicadas/quickstart.md`: visual, movimento, altura no celular, destaque de C# e .NET e ideias das outras nove ilustrações. Se ele pedir ajustes, fazer, repetir as T019 a T021 e parar de novo. Se um ajuste mudar o RF-009 ou outra regra da spec, ela muda antes, com a aprovação dele. Registrar a resposta, com data, na decisão 4 de `specs/003-tecnologias-aplicadas/plan.md`

**Conferência**: decisão 4 registrada e nota do meio em 90 ou mais. **Nada da Fase 7 começa antes disso.**

---

## Fase 7: História 4, parte 2 - Outros nove cards (P3)

**Objetivo**: os dez cards completos, no padrão aprovado.

**Teste independente**: o mesmo da Fase 6, agora com os dez cards.

### Implementação

Uma tarefa por vez, na ordem. Cada uma segue estes passos:

1. Incluir o card na lista da T013, em `tests/pagina.spec.ts`, e confirmar que os testes falham só por causa dele.
2. Criar a ilustração em `src/blocos/ilustracoes-tecnologias.tsx`, com a ideia aprovada na decisão 4 e as regras de
   "Ilustrações" de `plan.md`. Valem os mesmos campos de `data-model.md` citados na T017.
3. Aplicar a área do desenho e o movimento ao card em `src/blocos/tecnologias.tsx`.
4. Concluir só com **todos** os testes passando. A tarefa seguinte não começa antes disso.

As peças abaixo são as propostas do plano, e a peça em **negrito** é a principal. Se a decisão 4 mudar alguma, vale a
decisão.

- [X] T023 [US4] Criar em `src/blocos/ilustracoes-tecnologias.tsx` a ilustração de Entity Framework e Dapper: painel de classe, painel de consulta e **cilindro de dados**, sem símbolo nem logo
- [X] T024 [US4] Criar em `src/blocos/ilustracoes-tecnologias.tsx` a ilustração de SQL Server: símbolo, **tabela** e linha destacada
- [X] T025 [US4] Criar em `src/blocos/ilustracoes-tecnologias.tsx` a ilustração de Azure: símbolo, pipeline, função e **aplicativo no ar**
- [X] T026 [US4] Criar em `src/blocos/ilustracoes-tecnologias.tsx` a ilustração de Angular: símbolo, menu em blocos e **área principal**
- [X] T027 [US4] Criar em `src/blocos/ilustracoes-tecnologias.tsx` a ilustração de TypeScript: símbolo, **linha `preco: number`** e sinal de conferido
- [X] T028 [US4] Criar em `src/blocos/ilustracoes-tecnologias.tsx` a ilustração de JavaScript: símbolo, evento e **bloco que muda**
- [X] T029 [US4] Criar em `src/blocos/ilustracoes-tecnologias.tsx` a ilustração de Flutter: símbolo, aparelho e **lista genérica**, sem dado de saúde
- [X] T030 [US4] Criar em `src/blocos/ilustracoes-tecnologias.tsx` a ilustração de Next.js: símbolo no bloco claro, como no topo, faixa escura, **faixa clara** e faixa escura, sem texto nem aparência de tela
- [X] T031 [US4] Criar em `src/blocos/ilustracoes-tecnologias.tsx` a ilustração de Spec Kit (SDD): símbolo, spec, plano e tarefas, e **código**. Com as dez prontas, o teste em `tests/pagina.spec.ts` passa a exigir exatamente dez ilustrações na seção, e o TypeScript passa a acusar erro se faltar uma, conforme `Ilustração.Tecnologia` de `data-model.md`

### Conferência dos dez

- [X] T032 [US4] Fazer em `out` os itens 1 a 3, 5, 7 e 8 da conferência manual de `specs/003-tecnologias-aplicadas/quickstart.md`. Corrigir em `src/blocos/ilustracoes-tecnologias.tsx`, `src/blocos/tecnologias.tsx` e `src/app/globals.css`
- [X] T033 [US4] Repetir a T020, com os dez cards: testes do topo e de Competências em `tests/pagina.spec.ts`, `git diff main` e conferência na página
- [X] T034 [US4] Medir o Lighthouse para celular 3 vezes sobre `out`, como na T001, e anotar em "Medições" deste `tasks.md`. Abaixo de 90 na nota do meio, **PARADA** imediata, conforme a regra de desempenho (CS-008)
- [X] T035 [US4] 🛑 **PARADA 2**: entregar a Diego as notas e os endereços. Ele confere os dez cards no computador e em um celular real, diz se C# e .NET continuam com o maior destaque agora que todos têm ilustração, e faz os itens 4 (encontrar uma tecnologia em até 10 segundos), 6 (Narrador) e 9 (outro navegador, se tiver) da conferência manual de `specs/003-tecnologias-aplicadas/quickstart.md`. Se pedir ajustes, fazer, repetir as T032 a T034 e parar de novo. Registrar a resposta, com data, na decisão 5 de `specs/003-tecnologias-aplicadas/plan.md` (RF-009, RF-018, CS-002, CS-004, CS-007)

**Conferência**: decisão 5 registrada. **Nada da Fase 8 começa antes disso.**

---

## Fase 8: Fechamento

**Objetivo**: documentos da 001 e da 002 iguais à página.

- [X] T036 [P] Atualizar `spec.md`, `plan.md`, `research.md`, `data-model.md`, `contracts/pagina.md` e `quickstart.md` de `specs/001-apresentacao-profissional/`, conforme "Requisitos de Outras Specs que Mudam" de `specs/003-tecnologias-aplicadas/spec.md` e o contrato `specs/003-tecnologias-aplicadas/contracts/secao.md`: os dez itens com frase, o limite de 230 palavras, lidas em cerca de 69 segundos, TypeScript e JavaScript separados, os cards, as ilustrações, o movimento de Tecnologias, a saída de `entrada.tsx`, do `whileInView` e dos ícones do Lucide em Tecnologias. Não mudar o registro das aprovações antigas
- [X] T037 [P] Atualizar `spec.md`, `plan.md` e `contracts/secao.md` de `specs/002-reformular-competencias/`: limite de 230 palavras na página (RF-013 e CS-001) e uma nota de que a lista de tecnologias foi substituída pela feature 003 e de que `entrada.tsx` saiu. O limite de 100 palavras da seção continua. Não mudar o registro das aprovações antigas
- [X] T038 Rodar `npm run lint`, `npm run build` e `npm test`, medir o Lighthouse para celular 3 vezes sobre `out` e anotar em "Medições" deste `tasks.md`. Só concluir com a nota do meio em 90 ou mais (CS-008). Trocar o status de `specs/003-tecnologias-aplicadas/spec.md` de "Rascunho" para "Implementada". Avisar Diego de que a feature terminou, sem começar a publicação

**Conferência**: feature 003 concluída. A publicação segue as tarefas pendentes da
[feature 001](../001-apresentacao-profissional/tasks.md).

---

## Dependências e ordem

```text
T001 → Fase 2 → US1 → US2 → US3 → US4, piloto → 🛑 T022 → US4, outros nove → 🛑 T035 → Fase 8
```

- **US1** depende só da Fase 2 e funciona sozinha.
- **US2** organiza os cards criados na US1.
- **US3** confere e corrige a seção das duas anteriores.
- **US4** depende das três, porque anima cards já prontos e legíveis.
- **Fase 7** depende da aprovação da T022 e da nota 90 ou mais.
- **Fase 8** depende da aprovação da T035 e da nota 90 ou mais.

### O que pode ser feito ao mesmo tempo

- **Fase 2**: T002 e T003, um arquivo cada.
- **Fase 8**: T036 e T037, uma pasta cada.
- **US1 a US4**: nenhuma tarefa. Os testes ficam em um só arquivo, e as dez ilustrações, em outro.

## Estratégia

1. **Primeira versão útil**: Fases 1 a 3, com as dez frases aprovadas.
2. **Busca e leitura**: Fases 4 e 5, com mosaico, telas, contraste e teclado.
3. **Piloto**: Fase 6. Diego aprova um card antes de o padrão ser repetido.
4. **Completar**: Fase 7, com nova aprovação.
5. **Fechar**: Fase 8. Nada é publicado antes dela.

## Medições

| Momento | Nota 1 | Nota 2 | Nota 3 | Nota do meio |
|---------|--------|--------|--------|--------------|
| T001, antes da mudança | 100 | 100 | 100 | 100 |
| T021, com o card piloto | 100 | 100 | 100 | 100 |
| T021, repetida com a subida maior do card | 99 | 100 | 93 | 99 |
| T034, com os dez cards | 100 | 96 | 100 | 100 |
| T038, final | 99 | 100 | 100 | 100 |
