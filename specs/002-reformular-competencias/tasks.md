# Tarefas: Reformular a Seção Competências

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [research.md](./research.md),
[data-model.md](./data-model.md), [contracts/secao.md](./contracts/secao.md) e [quickstart.md](./quickstart.md)

**Criado em**: 2027-01-01

**Testes**: pedidos por Diego e pelo plano, todos em `tests/pagina.spec.ts`.

## Como ler

Formato: `- [ ] Número [P] [História] Descrição`

- **[P]**: pode ser feita ao mesmo tempo que as outras [P] da mesma fase.
- **[US1], [US2], [US3]**: história da spec que a tarefa atende.
- **PARADA**: o trabalho é interrompido. A tarefa seguinte não começa sem a resposta de Diego.

## Regras para todas as tarefas

- `npm run lint`, `npm run build` e `npm test` passam antes de concluir qualquer tarefa de código. Nenhuma é
  concluída com teste falhando. Por isso, duas duplas são concluídas juntas: T006 com a T007, que só compilam juntas, e
  T016 com a T017, porque os testes de movimento da T013 e da T014 só passam com a T017.
- Cada teste é escrito antes do código e precisa falhar primeiro. Ele só é marcado como concluído com o código que o faz
  passar.
- Um teste de proteção, como o de Tecnologias, já passa antes do código. Nesse caso, quebrar por um momento o que ele
  protege, confirmar que falha e desfazer.
- `src/blocos/topo.tsx`, `src/blocos/cena.tsx`, `src/blocos/entrada.tsx` e `src/blocos/tecnologias.tsx` não mudam.
- Nenhuma dependência nova. Nenhum texto sobre Diego é inventado ou alterado.
- **Desempenho**: a nota mínima de 90 é obrigatória. Se a nota do meio ficar abaixo dela em qualquer medição, o trabalho
  **para** e Diego recebe as três notas, a causa provável e as opções de "Se a nota ficar abaixo de 90" de `plan.md`. Ele
  escolhe como recuperar, e nenhuma opção é aplicada sem a resposta dele. A medição é repetida até chegar a 90, e a feature
  não fecha antes disso.
- Commits, envio ao repositório remoto, merge e publicação só acontecem quando Diego pedir.

## Relação com as etapas do plano

| Etapa do plano | Tarefas |
|----------------|---------|
| 0. Decisões | Concluída em 2027-01-01 |
| 1. Base | T001 a T011 |
| 2. Card piloto | T012 a T021, com **PARADA** na T021 |
| 3. Outros cinco cards | T022 a T031, com **PARADA** na T031 |
| 4. Fechamento | T032 e T033 |

A conferência manual e a medição final ficam nas T028, T030 e T031, antes da segunda parada, para Diego aprovar já com os
resultados.

---

## Fase 1: Preparação

**Objetivo**: saber como a página está antes de mudar.

- [X] T001 Rodar `npm run lint`, `npm run build` e `npm test` e medir o Lighthouse para celular 3 vezes sobre `out`, servida com `npx serve out`, em janela anônima. Anotar em "Medições" deste `tasks.md` (CS-007)

---

## Fase 2: Base comum

**Objetivo**: proteger o que não pode mudar e criar as cores.

**⚠️ Bloqueia todas as histórias.**

- [X] T002 [P] Escrever em `tests/pagina.spec.ts` o teste de proteção de Tecnologias: fundo da página `#10151F`, 12 itens visíveis, entrada que acontece uma vez, termina na posição final e não se repete ao rolar para cima e para baixo. Deve passar com o código atual. O topo já tem testes próprios, que não mudam (RF-016)
- [X] T003 [P] Criar em `src/app/globals.css` as cores de "Cores e contraste" de `plan.md`: branco da seção, tinta, texto, neutro, azul, lilás e verde. Usar nomes novos, sem mudar as cores existentes, porque `--color-branco` já é usada no tema escuro

**Conferência**: a página continua igual, e os testes passam.

---

## Fase 3: História 1 - Entender o que Diego faz e com quais ferramentas (P1) 🎯 MVP

**Objetivo**: os seis títulos e textos aprovados, em uma grade sem sobras.

**Teste independente**: títulos e textos iguais aos do RF-002, na ordem, com as ferramentas em destaque e até 100 palavras na
seção.

### Testes

- [X] T004 [US1] Atualizar o teste de conteúdo em `tests/pagina.spec.ts`, com e sem JavaScript: seis títulos de nível 3 e seis textos do RF-002, na ordem. Cada ferramenta da tabela de `data-model.md` está destacada e existe no texto do seu card. Até 100 palavras na seção e 140 na página, descontando só `[data-ilustracao]`. Topo, títulos dos cards e ferramentas somam até 60. Manter a conferência de que nada é transparente (RF-001 a RF-003, RF-007, RF-013, RF-025, CS-001 a CS-003)
- [X] T005 [US1] Atualizar em `tests/pagina.spec.ts` o teste "cartões em linhas inteiras": 1 por linha em 360px, 2 em 768px e 3 em 1024 e 1280px, sem sobra. Cards da mesma linha têm a mesma altura (RF-009)

### Implementação

- [X] T006 [US1] Trocar em `src/conteudo/perfil.ts` as cinco frases pelos seis cards do RF-002, conforme `Seção.Título`, `Seção.Cards`, `Card de competência.Título`, `Card de competência.Texto` e `Card de competência.Ferramentas` de `data-model.md`. Ajustar o tipo `Competencia`
- [X] T007 [US1] Refazer `src/blocos/competencias.tsx`, ainda como componente de servidor: seção de fundo branco, título de nível 2 no tamanho atual e lista com seis cards em tom neutro, sem ilustração nem movimento. Cada card tem título de nível 3 e texto, com as ferramentas em peso maior e tinta mais escura. Colunas conforme "Visual" de `plan.md`. Retirar os ícones do Lucide. Em `src/app/page.tsx`, passar os dados novos e tirar só Competências de dentro de `Entrada` (RF-001, RF-002, RF-007 a RF-010, RF-014)

**Conferência**: o conteúdo está completo, mesmo sem ilustração e movimento.

---

## Fase 4: História 2 - Ler os cards em qualquer tela ou com tecnologia assistiva (P2)

**Objetivo**: leitura confortável em celular, tablet, computador, teclado e leitor de tela, com passagens suaves de cor.

**Teste independente**: em 360px, com texto em 200% e com leitor de tela, os seis cards são lidos por completo e em ordem.

### Testes

- [X] T008 [US2] Ampliar em `tests/pagina.spec.ts` os testes de acessibilidade e de links. **Contraste**: título da seção e título, texto e ferramentas de cada card com 4,5:1 ou mais sobre o fundo real, usando a função `contraste`. **Teclado**: nada em Competências recebe foco, a ordem do Tab continua LinkedIn, GitHub e botão de pausa, e Espaço e Page Down atravessam a seção. **Telas**: em 360, 768, 1024 e 1280px, sem rolagem horizontal e sem título ou texto cortado. Manter o axe na página inteira (RF-010 a RF-012, CS-005, CS-006)
- [X] T009 [US2] Escrever em `tests/pagina.spec.ts` o teste das passagens de cor, em 360, 768 e 1280px: uma faixa logo depois do topo e outra logo antes de Tecnologias, dentro da seção Competências, decorativas e sem texto por cima (RF-014, RF-016)

### Implementação

- [X] T010 [US2] Criar as duas faixas em `src/app/globals.css` e `src/blocos/competencias.tsx`, conforme "Passagens de cor" de `plan.md`: escuro para branco e branco para escuro, com tons azulados no meio e de 96px no celular a 220px no computador. Corrigir o que a T008 apontar (RF-008, RF-014, RF-016)
- [X] T011 [US2] Conferir a base em `out`, em 360 x 640, 768 x 1024, 1024 x 768 e 1280 x 800px e com texto em 200%: cortes, sobreposições, passagens bruscas ou acinzentadas, topo e Tecnologias. Corrigir em `src/blocos/competencias.tsx` e `src/app/globals.css`

**Conferência**: Histórias 1 e 2 prontas. Os seis cards têm só texto.

---

## Fase 5: História 3, parte 1 - Card piloto de APIs (P3)

**Objetivo**: um card completo, com cor, ilustração e movimento, para Diego aprovar antes dos outros.

**Teste independente**: o card APIs se monta e volta com a rolagem. Ele fica montado e parado com movimento reduzido e sem
JavaScript.

**⚠️ Só o card APIs ganha cor, ilustração e movimento nesta fase. Os outros cinco continuam só com texto.**

### Testes

- [X] T012 [US3] Escrever em `tests/pagina.spec.ts` o teste das ilustrações, com e sem JavaScript, por enquanto com uma só, no card APIs: marca `data-ilustracao`, `aria-hidden`, de 3 a 5 elementos `data-peca`, exatamente um `data-principal` e nenhum link, botão ou foco. O texto das peças tem contraste de 4,5:1 ou mais, não sai da peça e não quebra, em 360, 768, 1024 e 1280px (RF-017, RF-018)
- [X] T013 [US3] Escrever em `tests/pagina.spec.ts` o teste de movimento na rolagem, em 360 x 640px (celular), 768 x 1024px (tablet), 1280 x 800px (computador) e 1280 x 3000px (tela muito alta). Em vários pontos, na descida e na subida: mesma posição no mesmo ponto, nada se move com a rolagem parada, título e texto inteiros, sem giro, transparência, mudança de tamanho ou algo por cima, e card montado quando está inteiro na tela. Limites de deslocamento, escala (no mínimo 0,95) e atraso entre colunas (no máximo 10% do percurso) da tabela de "Movimento" de `plan.md`. O atraso é conferido quando houver mais de um card pronto na linha. No celular e no tablet, só o card e a peça principal se movem. **Limite de 1024px**: modo `simples` em 1023px e `completo` em 1024px, também quando a largura muda com a página aberta, nos dois sentidos. **Recarregar no meio da seção**: o conteúdo aparece desde o início, o card inteiro na tela não sai do lugar, e o que ainda está entrando se ajusta no máximo uma vez, em até 48px. **Saltar direto para o meio e para o fim da página**: todo card que já entrou por completo está montado. A roda do mouse move a página na distância normal (RF-021 a RF-024, CS-008, CS-010, CS-011)
- [X] T014 [US3] Ampliar em `tests/pagina.spec.ts` o teste de movimento reduzido: desde a abertura e durante a rolagem, nenhum card ou peça sai da posição final, em 360, 768 e 1280px. Com a página aberta, ligar a preferência para tudo e desligar faz o movimento voltar (RF-024, CS-009)
- [X] T015 [US3] Escrever em `tests/pagina.spec.ts` o teste sem JavaScript, em duas situações: desligado e com os arquivos `.js` bloqueados. Ao rolar, títulos, textos e ilustração de Competências estão visíveis, montados e parados. Conferir só esta seção quando os arquivos são bloqueados, porque a entrada de Tecnologias não muda nesta feature (RF-024, RF-025, CS-009)

### Implementação

- [X] T016 [US3] Criar `src/blocos/ilustracoes.tsx`, componente de servidor, com a ilustração de APIs: `GET /pedidos/42`, seta, cartão "200 OK" e linhas de dados, já montada. Seguir `Ilustração.Card`, `Ilustração.Cor do card`, `Ilustração.Peças` e `Ilustração.Peça principal` de `data-model.md` e as regras de "Ilustrações" de `plan.md`. Mostrar em `src/blocos/competencias.tsx`, com o azul suave no card e área de proporção fixa que corta o que passar dela. Nesta fase, os outros títulos podem ficar sem ilustração. Concluir junto com a T017 (RF-015, RF-017 a RF-020)
- [X] T017 [US3] Criar `src/blocos/montagem.tsx`, componente de cliente, com os modos de "Estados do movimento" de `data-model.md` e as regras de "Como funciona" de `plan.md`: HTML em `parado`, preferência acompanhada com `matchMedia`, `useScroll` com o intervalo `["start end", "end end"]` medido no item parado da lista e `useTransform`, sem mola, duração ou transparência. Aplicar só ao card APIs em `src/blocos/competencias.tsx` e `src/blocos/ilustracoes.tsx`. Concluir junto com a T016, com todos os testes passando (RF-021 a RF-025)

### Conferência do piloto

- [X] T018 [US3] Ver o card APIs em `out`, em 360 x 640, 768 x 1024, 1024 x 768 e 1280 x 800px, no começo, no meio e no fim do movimento, e com texto em 200%. Ele não parece clicável nem a tela de um sistema real. Corrigir em `src/blocos/` e `src/app/globals.css`
- [X] T019 [US3] Conferir o topo e Tecnologias: todos os testes do topo e o da T002 em `tests/pagina.spec.ts` passam sem afrouxar nenhuma conferência, e `git diff` não mostra mudança em `topo.tsx`, `cena.tsx`, `entrada.tsx` e `tecnologias.tsx` de `src/blocos/`. Ver na página os ícones, o mouse, a pausa, a seta e a entrada de Tecnologias
- [X] T020 [US3] Medir o Lighthouse para celular 3 vezes sobre `out`, como na T001, e anotar em "Medições" deste `tasks.md`. Abaixo de 90 na nota do meio, **PARADA** imediata, conforme a regra de desempenho (CS-007)
- [X] T021 [US3] 🛑 **PARADA 1**: entregar a Diego as três notas e os endereços de `npx serve out`, o local para o computador e o de rede para um celular real, e pedir a aprovação de **visual, cores, movimento e desempenho** pelos passos de "Card piloto" de `specs/002-reformular-competencias/quickstart.md`. Ele pode ajustar a escala de 0,95 e o atraso de 10%. Nesse caso, mudar também a tabela de "Movimento" de `plan.md` e os testes. Se ele pedir ajustes, fazer, repetir as T018 a T020 e parar de novo. Registrar a resposta, com data, na decisão 4 de `specs/002-reformular-competencias/plan.md`

**Resposta de Diego, 2027-01-01**: card piloto aprovado, no computador e no celular. Ele é o padrão visual e de movimento dos
outros cinco, com a escala de 0,95 e o atraso de 10%.

**Conferência**: decisão 4 registrada. **Nada da Fase 6 começa antes disso.**

---

## Fase 6: História 3, parte 2 - Outros cinco cards (P3)

**Objetivo**: os seis cards completos, no padrão aprovado.

**Teste independente**: o mesmo da Fase 5, agora com os seis cards.

### Testes

- [X] T022 [US3] Preparar em `tests/pagina.spec.ts` os testes das T012 a T015 e o contraste da T008 para valerem para uma lista de cards prontos, por enquanto só com APIs. Os cards da lista têm a cor prevista em `plan.md`, ilustração e movimento. Os que estão fora dela não têm ilustração nem movimento. Todos os testes passam ao fim desta tarefa (RF-011, RF-017, CS-008 a CS-011)

### Implementação

Uma tarefa por vez, na ordem. Cada uma segue estes passos:

1. Incluir o card na lista da T022, em `tests/pagina.spec.ts`, e confirmar que os testes falham só por causa dele.
2. Criar a ilustração em `src/blocos/ilustracoes.tsx`, conforme a tabela e as regras de "Ilustrações" de `plan.md`, e
   aplicar cor e movimento em `src/blocos/competencias.tsx`. Valem os mesmos campos de `data-model.md` citados na T016.
3. Concluir a tarefa só com **todos** os testes passando. A seguinte não começa antes disso.

- [X] T023 [US3] Criar em `src/blocos/ilustracoes.tsx` a ilustração de **Banco de dados**, em tom neutro: tabelas "clientes" e "pedidos" e a linha de ligação
- [X] T024 [US3] Criar em `src/blocos/ilustracoes.tsx` a ilustração de **Acesso a dados**, em tom neutro: classe "Pedido", seta, consulta e linhas de resultado, sem "antes e depois"
- [X] T025 [US3] Criar em `src/blocos/ilustracoes.tsx` a ilustração de **Full stack**, em lilás: painel com rota, etiqueta "Em rota" e camadas "Tela", "Serviço" e "Dados"
- [X] T026 [US3] Criar em `src/blocos/ilustracoes.tsx` a ilustração de **Mobile**, em tom neutro: aparelho, lista de horários e horário em destaque, sem dado de saúde
- [X] T027 [US3] Criar em `src/blocos/ilustracoes.tsx` a ilustração de **Nuvem**, em verde: passos "Build", "Testes" e "Publicação" e a nuvem. A lista da T022 fica com os seis cards, e o teste passa a exigir exatamente seis ilustrações. Com as seis prontas, o TypeScript passa a acusar erro se faltar uma, conforme `Ilustração.Card` de `data-model.md`

### Conferência dos seis

- [X] T028 [US3] Fazer em `out` os itens 1 a 4, 6 e 7 da conferência manual de `specs/002-reformular-competencias/quickstart.md`, incluindo 768px e texto em 200%. Corrigir em `src/blocos/` e `src/app/globals.css`
- [X] T029 [US3] Repetir a T019, com os seis cards: testes do topo e de Tecnologias em `tests/pagina.spec.ts` e conferência na página
- [X] T030 [US3] Medir o Lighthouse para celular 3 vezes sobre `out`, como na T001, e anotar em "Medições" deste `tasks.md`. Abaixo de 90 na nota do meio, **PARADA** imediata, conforme a regra de desempenho (CS-007)
- [X] T031 [US3] 🛑 **PARADA 2**: entregar a Diego as notas e os endereços. Ele confere os seis cards no computador e em um celular real e faz os itens 5 (Narrador) e 8 (outro navegador, se tiver) da conferência manual de `specs/002-reformular-competencias/quickstart.md`. Se pedir ajustes, fazer, repetir as T028 a T030 e parar de novo. Registrar a resposta, com data, na decisão 5 de `specs/002-reformular-competencias/plan.md` (RF-020, CS-005)

**Resposta de Diego, 2027-01-01**: seis cards aprovados, no computador e no celular.

**Conferência**: decisão 5 registrada. **Nada da Fase 7 começa antes disso.**

---

## Fase 7: Fechamento

**Objetivo**: documentos da 001 iguais à página.

- [X] T032 Atualizar os documentos de `specs/001-apresentacao-profissional/`, conforme "Requisitos da Feature 001 que Mudam" de `specs/002-reformular-competencias/spec.md` e "Conflitos com a Feature 001" de `plan.md`: `spec.md`, `plan.md`, `research.md`, `data-model.md`, `contracts/pagina.md` e `quickstart.md`. No `research.md`, registrar que o `whileInView` fica só em Tecnologias e que Competências acompanha a rolagem. Incluir o limite de 140 palavras, os seis cards, o fundo branco, as ilustrações, o movimento e, na linha "Merge" de "Decisões de Diego", a branch `feature/competencias`. Não mudar o registro das aprovações antigas
- [X] T033 Rodar `npm run lint`, `npm run build` e `npm test`. Se algum código mudou depois da T030, medir o Lighthouse de novo e anotar em "Medições" deste `tasks.md`. Só concluir com a última nota do meio em 90 ou mais (CS-007). Avisar Diego de que a feature terminou, sem começar a publicação

**Conferência**: feature 002 concluída. A publicação fica para o fim do projeto, pelas T057, T037, T038 e T039 da
[feature 001](../001-apresentacao-profissional/tasks.md).

---

## Dependências e ordem

```text
T001 → Fase 2 → US1 → US2 → US3, APIs → 🛑 T021 → US3, outros cinco → 🛑 T031 → Fase 7
```

- **US1** depende só da Fase 2 e funciona sozinha.
- **US2** confere e completa a seção criada na US1.
- **US3** depende das duas, porque anima os cards já prontos e legíveis.
- **Fase 6** depende da aprovação da T021 e da nota 90 ou mais.
- **Fase 7** depende da aprovação da T031 e da nota 90 ou mais.

### O que pode ser feito ao mesmo tempo

- **Fase 2**: T002 e T003, um arquivo cada.
- **US1, US2 e US3**: nenhuma tarefa. Os testes ficam em um só arquivo, e os cinco desenhos, em outro.

## Estratégia

1. **Primeira versão útil**: Fases 1 a 3, com os seis textos aprovados.
2. **Leitura**: Fase 4, com telas, contraste, teclado e passagens.
3. **Piloto**: Fase 5. Diego aprova um card antes de o padrão ser repetido.
4. **Completar**: Fase 6, com nova aprovação.
5. **Fechar**: Fase 7. Nada é publicado antes dela.

## Medições

| Momento | Nota 1 | Nota 2 | Nota 3 | Nota do meio |
|---------|--------|--------|--------|--------------|
| T001, antes da mudança | 100 | 100 | 100 | 100 |
| T020, com o card piloto | 100 | 100 | 100 | 100 |
| T030, com os seis cards | 96 | 80 | 99 | 96 |
| T033, final, depois da correção da seta ao recarregar | 100 | 93 | 99 | 99 |

**Sobre a T030**: as notas variaram com o computador em uso. Uma comparação alternada, com 5 medições de cada versão, deu
98, 99, 93, 98 e 83 só com o piloto (meio 98) e 100, 93, 78, 81 e 93 com os seis cards (meio 93). O tempo que varia é de
tarefas que o Lighthouse não atribui a nenhum arquivo da página. As notas do meio ficaram acima de 90 nos dois casos.
