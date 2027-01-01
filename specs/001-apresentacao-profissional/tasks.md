# Tarefas: Apresentação Profissional Inicial

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [research.md](./research.md),
[data-model.md](./data-model.md), [contracts/pagina.md](./contracts/pagina.md) e
[quickstart.md](./quickstart.md)

**Atualizado em**: 2027-01-01, com o topo animado (RF-017 a RF-030), os símbolos oficiais (RF-027) e a
publicação depois da [feature 002](../002-reformular-competencias/tasks.md).

**Testes**: os sete testes automáticos pedidos no plano, todos em `tests/pagina.spec.ts`. Cinco já existem,
e dois são novos.

## Como ler

Formato: `- [ ] Número [P] [História] Descrição`

- **[P]**: pode ser feita ao mesmo tempo que as outras [P] da mesma fase.
- **[US1], [US2], [US3]**: história da spec que a tarefa atende.
- **PARADA**: Diego confere ou decide. A tarefa seguinte não começa sem a resposta dele.
- **Movida**: conferência de Diego de uma fase anterior que passou para a Fase 7, sem mudar de número.
- **Reaberta**: já tinha sido concluída, mas precisa ser refeita. O motivo está na própria tarefa. Ela mantém
  o número e fica na Fase 7, na ordem em que deve ser feita.
- **Protótipos**: as tarefas que citam `prototipos/` são o registro do que foi feito. A pasta foi apagada na
  T056 e continua no histórico do Git, no commit `07987c5`.
- As T018 e T019 citam quatro competências porque eram quatro na época. Passaram a cinco na T058. A feature 002
  troca as cinco frases por seis cards e refaz a conferência da seção. As T035, T058 e T059 ficam como registro.
- Os números não seguem a ordem de execução na Fase 7 em diante. Vale a ordem em que as tarefas aparecem.

## Regras para todas as tarefas

- `npm run lint` e `npm run build` passam antes de concluir qualquer tarefa de código. Como o projeto só
  compila com a base completa, as T006 a T013 só são marcadas como concluídas quando a T014 passar.
- A partir da T017, `npm test` também passa.
- Cada teste é escrito antes do código e precisa falhar primeiro. A tarefa do teste só é marcada como
  concluída junto com a tarefa de código que o faz passar.
- Alguns testes do topo podem passar antes do código, porque ainda não há movimento: T031, T046 e as partes de
  T048 a T050 que conferem que nada se move ou é coberto. Depois do código pronto, desligar por um momento a proteção testada e confirmar que o teste falha.
- Os textos vêm só de `src/conteudo/perfil.ts`. Nenhum texto sobre Diego é inventado.
- Commits, envio ao repositório remoto e publicação só acontecem quando Diego pedir.
- Em 2026-12-31, Diego pediu para seguir até antes da publicação. Por isso, as PARADAS até a T034 não
  interromperam o trabalho. As T023, T026 e T034 continuam abertas: falta a conferência dele, que fica para
  logo depois da T055, na Fase 7.
- Esse pedido não vale para a Fase 7 em diante. Nelas, toda PARADA interrompe o trabalho.
- Apagar os protótipos (T056), fazer merge na `main` (T057) e publicar (T037) pedem, cada um, o aval de Diego
  na hora. Um aval não vale para o outro.

## Relação com as etapas do plano

| Etapa do plano | Tarefas |
|----------------|---------|
| 1. Direções | T001 a T005 |
| 2. Base | T006 a T014, e T027 e T028 (título e descrição de busca) |
| 3. Topo | T016 e T017, e T024 a T026 (links). T016, T017 e T024 foram reabertas na Etapa 7 |
| 4. Competências | T018 e T019 |
| 5. Tecnologias | T020 a T023. A T022 foi reaberta na Etapa 7 |
| 6. Animação | T030 a T034. A T031 foi reaberta na Etapa 7 |
| 7. Topo animado | T040 a T055, com as reabertas T016, T017, T022, T024 e T031 e as conferências T023, T026 e T034 |
| 8. Publicação | T035, T037 a T039 e T056 a T059 |

---

## Fase 1: Direções visuais

**Objetivo**: Diego escolhe o visual antes de o código da página começar.

- [X] T001 Criar `.gitignore` na raiz com `node_modules`, `.next`, `out`, `next-env.d.ts`, `test-results`, `playwright-report` e `.env*`
- [X] T002 [P] Criar o protótipo da Direção A em `specs/001-apresentacao-profissional/prototipos/direcao-a.html`, com a skill `frontend-design`, os textos de `data-model.md`, os ícones do Lucide, as etiquetas com e sem ícone e uma prévia da animação, conforme "Direção A", "Ícones" e "Animação dos Outros Blocos" em `plan.md`
- [X] T003 [P] Criar o protótipo da Direção B em `specs/001-apresentacao-profissional/prototipos/direcao-b.html`, com os mesmos itens da T002, conforme "Direção B" em `plan.md`
- [X] T004 Conferir `direcao-a.html` e `direcao-b.html` em `specs/001-apresentacao-profissional/prototipos/`, em 360 x 640px e no computador: nome, atuação e os dois links sem rolar, sem rolagem horizontal e contraste AA. Corrigir o que falhar
- [X] T005 **PARADA**: mostrar os dois protótipos a Diego. Registrar a direção escolhida e a decisão sobre ícones nas etiquetas, com data, em "Decisões de Diego" de `specs/001-apresentacao-profissional/plan.md`

**Conferência**: as duas decisões estão registradas.

---

## Fase 2: Base do projeto

**Objetivo**: projeto que compila, com o visual escolhido e todos os textos em um arquivo.

**⚠️ Bloqueia todas as histórias.**

- [X] T006 Criar `package.json` com as versões exatas de `plan.md` e `research.md`, exceto `motion`, que entra na T032, e os comandos `dev`, `build`, `lint` e `test`. Rodar `npm install`, que gera `package-lock.json`
- [X] T007 [P] Criar `tsconfig.json` para o Next.js em modo estrito, incluindo só `src`, `tests` e os arquivos de configuração da raiz
- [X] T008 [P] Criar `next.config.ts` com `output: 'export'` e a regra do `@tailwindcss/turbopack`. Se essa integração falhar, usar o plano B da seção 2 de `research.md`, registrar a troca em `plan.md` e avisar Diego
- [X] T009 [P] Criar `eslint.config.mjs` com as regras `core-web-vitals` e `typescript` do `eslint-config-next`, ignorando `.agents`, `.claude`, `.specify`, `specs`, `.next` e `out`
- [X] T010 [P] Criar `playwright.config.ts` para testar a pasta `out`, servida pelo `serve`, no Chrome já instalado
- [X] T011 [P] Criar `src/conteudo/perfil.ts` com os tipos e todos os textos de `data-model.md`: `Perfil profissional.Nome`, `Perfil profissional.Atuação`, `Perfil profissional.Canais de contato`, `Perfil profissional.Competências` e `Perfil profissional.Tecnologias e práticas`, conforme `data-model.md`. Cada canal segue `Canal de contato.Nome visível`, `Canal de contato.Endereço` e `Canal de contato.Nome acessível` de `data-model.md`; cada competência segue `Competência profissional.Frase` de `data-model.md`, e cada tecnologia ou prática segue `Tecnologia ou prática profissional.Nome` de `data-model.md`. Incluir os textos da tabela "Textos novos"
- [X] T012 Criar `src/app/globals.css` com o Tailwind lendo só a pasta `src`, as cores da direção escolhida, um tema só e o foco visível. Seguir o protótipo escolhido em `specs/001-apresentacao-profissional/prototipos/`.
- [X] T013 Criar `src/app/layout.tsx` com idioma `pt-BR` e a fonte escolhida por `next/font/google`, e `src/app/page.tsx` ainda sem os blocos
- [X] T014 Rodar `npm run lint` e `npm run build`. Confirmar que `out/index.html` existe e que o CSS em `out` não tem estilos vindos de `.agents` ou `.claude`

**Conferência**: lint e build passam, e os textos estão em um arquivo só.

---

## Fase 3: História 1 - Entender o perfil profissional (P1) 🎯 MVP

**Objetivo**: o recrutador vê quem é Diego, o que ele faz e as tecnologias e práticas que aplica.

**Teste independente**: o texto visível tem no máximo 100 palavras (CS-001), e nome, atuação e os dois
links aparecem sem rolar em 360 x 640px (CS-002).

### Topo

As T016 e T017 foram reabertas e estão na [Fase 7](#fase-7-topo-animado).

### Competências

- [X] T018 [US1] Escrever em `tests/pagina.spec.ts` o teste de conteúdo, com e sem JavaScript: idioma, nome, atuação, as 4 competências, nada transparente e no máximo 100 palavras visíveis (CS-001, RF-003, RF-006, RF-007)
- [X] T019 [US1] Criar `src/blocos/competencias.tsx` com título de nível 2 e lista de 4 cartões, cada um com o ícone definido em "Ícones" de `plan.md`. Uma coluna no celular e duas em telas maiores. Seguir o protótipo escolhido em `specs/001-apresentacao-profissional/prototipos/`. Montar em `src/app/page.tsx`. **PARADA**: Diego compara com o RF-003

### Tecnologias e práticas

- [X] T020 [US1] Ampliar o teste de conteúdo em `tests/pagina.spec.ts` com o título "Tecnologias e práticas que aplico" e exatamente os 12 itens do RF-004 (RF-005)
- [X] T021 [US1] Criar `src/blocos/tecnologias.tsx` com título de nível 2 e lista de 12 etiquetas não clicáveis, com ou sem ícone conforme a decisão da T005. Seguir o protótipo escolhido em `specs/001-apresentacao-profissional/prototipos/`. Montar em `src/app/page.tsx`. **PARADA**: Diego compara com o RF-004

A T022, teste de acessibilidade, foi reaberta e está na [Fase 7](#fase-7-topo-animado).

A T023, comparação com o contrato e o protótipo, foi movida para a [Fase 7](#fase-7-topo-animado).

**Conferência**: a História 1 funciona sozinha, e a página já pode ser mostrada.

---

## Fase 4: História 2 - Entrar em contato (P2)

**Objetivo**: qualquer pessoa chega aos perfis de Diego com mouse, toque, teclado ou leitor de tela.

**Teste independente**: cada link leva ao perfil correto com mouse, toque e somente o teclado.

A T024, teste de links, foi reaberta e está na [Fase 7](#fase-7-topo-animado).

- [X] T025 [US2] Completar os links em `src/blocos/topo.tsx` com o nome acessível que identifica Diego, área de toque de pelo menos 24 x 24px e foco visível, abrindo na mesma aba

A T026, conferência dos links por Diego, foi movida para a [Fase 7](#fase-7-topo-animado).

**Conferência**: as Histórias 1 e 2 funcionam.

---

## Fase 5: História 3 - Encontrar o perfil em uma busca (P3)

**Objetivo**: a página está pronta para ser lida e indexada por mecanismos de busca.

**Teste independente**: antes de publicar, o HTML tem título e descrição próprios e nada bloqueia a
indexação. O acesso público e a inspeção do buscador são conferidos na Fase 8.

- [X] T027 [US3] Ampliar o teste de conteúdo em `tests/pagina.spec.ts` com título, descrição e ausência de bloqueio à indexação (RF-012, RF-013)
- [X] T028 [US3] Incluir título e descrição em `src/app/layout.tsx`, lidos de `src/conteudo/perfil.ts`
- [X] T029 [US3] Rodar `npm run lint`, `npm run build` e `npm test`, e confirmar em `out/index.html` que os textos da página estão no HTML

**Conferência**: as três histórias estão prontas no computador de Diego.

---

## Fase 6: Animação e acabamento

**Objetivo**: animar dois blocos sem perder desempenho nem acessibilidade.

- [X] T030 Medir o Lighthouse para celular 3 vezes sobre `out`, ainda sem animação, e anotar as notas em "Medições" no fim deste `tasks.md`. Se a nota do meio for menor que 90, corrigir antes de seguir (CS-005)

A T031, teste de movimento reduzido, foi reaberta e está na [Fase 7](#fase-7-topo-animado).

- [X] T032 Instalar `motion` na versão de `plan.md` e criar `src/blocos/entrada.tsx`, componente de cliente, que move só a posição, uma vez. Aplicar em `src/app/page.tsx` a Competências e Tecnologias, e incluir em `src/app/globals.css` a regra que anula o deslocamento com movimento reduzido. Rodar lint, build e testes
- [X] T033 Medir o Lighthouse 3 vezes de novo e anotar em "Medições" deste `tasks.md`. Se a nota do meio ficar abaixo de 90, retirar `src/blocos/entrada.tsx`, seu uso, a regra de CSS, o teste de movimento reduzido e a dependência

A T034, conferência da animação por Diego, foi movida para a [Fase 7](#fase-7-topo-animado).

**Conferência**: nota do meio de 90 ou mais, e testes passando.

---

## Fase 7: Topo animado

**Objetivo**: o topo fica pronto, com ícones, blocos 3D e movimento que pode ser pausado, para Diego ver no
navegador.

**Teste independente**: em 360 x 640px e no computador, nome, atuação, links, botão de pausa e seta aparecem
sem rolar, nenhum ícone cobre o conteúdo e a pausa para todo o movimento.

**⚠️ Nenhuma outra seção da página é criada ou alterada antes da aprovação da T055.**

### Preparação

- [X] T040 Rodar `npm run build` e medir o Lighthouse para celular 3 vezes sobre `out`, antes de mudar o topo, e anotar em "Medições" deste `tasks.md`. Se a nota do meio for menor que 90, corrigir a causa antes de seguir (CS-005)
- [X] T041 [P] Baixar para `public/icones/` os dez símbolos da tabela em "Ícones do topo" de `plan.md`, nove em SVG e o do Spec Kit em `.webp`, com os nomes de arquivo de `data-model.md` e das origens em "Arquivos dos símbolos" de `research.md`. Antes, conferir se cada fonte ainda mostra o mesmo símbolo, terminar a leitura das regras da Vercel e comparar o símbolo do Next.js com o oficial. Se algo for diferente ou não for permitido, avisar Diego. Não redesenhar, não converter, não alterar forma nem cores, e não usar o pacote de ícones do Azure. Criar `public/icones/licencas.txt` com origem, data e licença ou dono de cada arquivo, o texto da licença MIT para o Devicon e o Spec Kit, e a frase de que o site não tem vínculo com as marcas

### Conteúdo central e botões

- [X] T016 [US1] **Reaberta**: o teste não confere a altura do topo nem os botões novos. Ampliar o teste de 360 x 640px em `tests/pagina.spec.ts`: em 360 x 640px e em 1280 x 800px, o topo ocupa pelo menos a altura da tela (RF-028), e os dois links ficam lado a lado, com o LinkedIn primeiro (RF-017, RF-030). Manter o que já confere (CS-002, RF-016)
- [X] T022 [US1] **Reaberta**: o axe não confere o contraste com o mouse em cima nem com foco. Ampliar o teste de acessibilidade em `tests/pagina.spec.ts`: texto dos dois botões com pelo menos 4,5:1 no estado normal, com o mouse e com foco. Borda do GitHub, fundo do LinkedIn e contorno de foco com pelo menos 3:1 sobre a página (RF-015, RF-030, CS-004)
- [X] T017 [US1] **Reaberta**: o topo atual é alinhado à esquerda, não ocupa a tela inteira e tem dois botões iguais. Refazer `src/blocos/topo.tsx` conforme "Posição e tamanho" e "Botões do LinkedIn e do GitHub" de `plan.md`: conteúdo no centro, nome em até duas linhas e ainda o maior texto da página, altura mínima de `100svh` que cresce se preciso, LinkedIn como primário e GitHub como secundário com borda. Manter título de nível 1, textos, endereços, nomes acessíveis e área de toque já prontos (RF-001, RF-002, RF-008 a RF-010, RF-017, RF-028, RF-030)

### Ícones e blocos 3D

- [X] T042 [US1] Escrever em `tests/pagina.spec.ts` o teste dos ícones, ainda parados: dez a partir de 1024px e os cinco do RF-022 abaixo disso, sem baixar no celular os arquivos dos outros cinco. Cada bloco mostra um símbolo que carrega ou, se não tiver símbolo, a sigla. Os ícones são ignorados por leitor de tela e teclado. Em 360 x 640px, 1024 x 768px e 1280 x 800px, nenhum cobre nome, atuação ou links nem impede o clique (RF-018, RF-022 a RF-024, RF-027, CS-008). Contar blocos, sem depender de haver símbolo ou sigla
- [X] T043 [US1] Criar `src/blocos/cena.tsx` com a lista de ícones e mostrá-la em `src/blocos/topo.tsx`, atrás do conteúdo e sem receber clique. Cada ícone segue `Ícone do topo.Tecnologia`, `Ícone do topo.Sigla`, `Ícone do topo.Símbolo`, `Ícone do topo.Lado, posição e tamanho` e `Ícone do topo.No celular` de `data-model.md`. Exibir os arquivos com `next/image`, com `unoptimized` no `.webp` do Spec Kit, e com as áreas reservadas de "Posição e tamanho" de `plan.md` e sem formar uma grade visível (RF-026). Apagar o campo do símbolo faz a sigla aparecer no mesmo bloco
- [X] T044 [US1] Criar em `src/app/globals.css` o bloco 3D dos ícones, com cantos arredondados, degradê, luz na borda e sombra fixa. O efeito fica só no bloco: o símbolo não recebe recorte, filtro, sombra, giro ou inclinação. Escolher fundo claro ou escuro para o Next.js vendo a página, e fundo escuro para o Spec Kit (RF-027)
- [X] T045 [US1] Conferir em imagens da página, em 360 x 640px e no tamanho real, se .NET, C#, SQL Server, Azure e Flutter são reconhecíveis sem ampliar. Ajustar em `src/blocos/cena.tsx` o bloco para até 56px, se preciso. Conferir também o do Spec Kit em 1024 x 768px e 1280 x 800px, com bloco de 80px ou mais, se couber. Se um símbolo ainda não for reconhecível, **PARADA**: levar a Diego a troca pela sigla

### Movimento

- [X] T031 [US1] **Reaberta**: o teste só confere Competências e Tecnologias. Ampliar o teste de movimento reduzido em `tests/pagina.spec.ts` com os ícones: nenhum se move. Cobrir também a mudança da preferência com a página aberta e a página sem JavaScript. A seta, a entrada, o mouse e o botão de pausa entram neste teste nas T048 a T051, junto com o código de cada um (RF-021, CS-009)
- [X] T046 [US1] Ampliar o teste dos ícones da T042 em `tests/pagina.spec.ts` para vários pontos da flutuação, nos três tamanhos de tela. Avançar a animação de CSS direto para cada ponto. A entrada e o mouse entram neste teste nas T049 e T050 (RF-023, CS-008)
- [X] T047 [US1] Criar em `src/blocos/cena.tsx` o estado único do movimento, conforme `Estado do movimento` de `data-model.md` e "Estados" de `plan.md`, acompanhando a preferência por movimento reduzido com `matchMedia` e mantendo a pausa se essa preferência for ligada e desligada. Criar em `src/app/globals.css` a flutuação contínua, na camada de dentro de cada ícone, e as regras para movimento reduzido e sem JavaScript (RF-019, RF-021, RF-025)
- [X] T048 [US1] Ampliar o teste de 360 x 640px em `tests/pagina.spec.ts` com a seta visível sem rolar e sem nada por cima, também em 1280 x 800px. Conferir que ela se move no máximo 6px e, no teste da T031, que fica parada com movimento reduzido e sem JavaScript. Criar a seta de rolagem em `src/blocos/cena.tsx`, com o `ChevronDown` do Lucide, decorativa e não clicável, e seu movimento em `src/app/globals.css`, ligado ao mesmo estado (RF-029)
- [X] T049 [US1] Ampliar em `tests/pagina.spec.ts` o teste dos ícones, para conferir desde a abertura, nos três tamanhos de tela, que nenhum cobre o conteúdo durante a entrada, e o da T031, para conferir que não há entrada com movimento reduzido. Criar em `src/blocos/cena.tsx` a entrada dos ícones com Motion, na camada de fora, uma vez e em menos de 1 segundo. Mudar só posição e tamanho, sem mudar a proporção nem a transparência. Nome, atuação e links aparecem desde o início (RF-019, RF-023, CS-008)
- [X] T050 [US1] Ampliar em `tests/pagina.spec.ts` o teste dos ícones: no computador, eles se deslocam até 10px com o mouse, nome, atuação e links não saem do lugar e, com o mouse nos cantos, nada é coberto. Ampliar também o da T031: com movimento reduzido, não há reação. Criar em `src/blocos/cena.tsx` a reação ao mouse com Motion, de até 10px e conforme o tamanho do ícone, só com mouse e a partir de 1024px. Nome, atuação e links não se movem (RF-020, RF-021, RF-023, CS-008, CS-009)

### Botão de pausa

- [X] T024 [US2] **Reaberta**: o botão de pausa entra na ordem do teclado, depois dos links. Ampliar o teste de links em `tests/pagina.spec.ts`: Tab passa por LinkedIn, GitHub e botão de pausa, com foco visível nos três (RF-008 a RF-010, RF-015, RF-025, CS-003, CS-004)
- [X] T051 [US1] Escrever em `tests/pagina.spec.ts` o teste de pausa: acionar com Enter e com Espaço, mover o mouse e confirmar que ícones e seta não mudam de lugar. Retomar e confirmar que voltam a se mover. Conferir os dois nomes do botão e, em 360 x 640px e no computador, que ele aparece sem rolar e sem nenhum ícone por cima, também durante o movimento. Conferir que a pausa é mantida depois de ligar e desligar o movimento reduzido, e que o botão não aparece com movimento reduzido nem sem JavaScript (RF-021, RF-025, CS-008 a CS-010)
- [X] T052 [US1] Incluir em `src/conteudo/perfil.ts` os textos `Botão de pausa.Pausar` e `Botão de pausa.Retomar` de `data-model.md`. Criar o botão em `src/blocos/cena.tsx`, com `Pause` e `Play` do Lucide, 44 x 44px, no canto inferior direito, e só quando há movimento. Ele pausa e retoma flutuação, entrada, seta e reação ao mouse (RF-025)

### Conferência do topo

- [X] T053 Rodar `npm run lint`, `npm run build` e `npm test`. Medir o Lighthouse para celular 3 vezes sobre `out` e anotar em "Medições" deste `tasks.md`. Abaixo de 90 na nota do meio, seguir um passo por vez de "Se a nota ficar abaixo de 90" de `plan.md` e medir de novo. O passo 4 muda a spec e é uma **PARADA** (CS-005)
- [X] T054 Ver a página de `out` no navegador em 360 x 640px, 768px, 1024px e 1280px, com texto em 200% e sem JavaScript. Corrigir em `src/blocos/` e `src/app/globals.css` cortes, sobreposições e ícones que chamem mais atenção que o nome (RF-001, RF-023, RF-028)
- [X] T055 [US1] **PARADA**: deixar a página aberta para Diego com `npx serve out` e informar o endereço para o computador e para o celular na mesma rede. Ele confere os itens 2, 3, 6 e 9 a 13 de `specs/001-apresentacao-profissional/quickstart.md` e as notas. Registrar a resposta, com data, em "Visual do topo pronto" nas "Decisões de Diego" de `specs/001-apresentacao-profissional/plan.md`
- [X] T023 [US1] **Movida. PARADA**: Diego compara a página com "Estrutura" e "Tela" de `specs/001-apresentacao-profissional/contracts/pagina.md` e confere Competências e Tecnologias com o protótipo escolhido. Os protótipos só são apagados na T056
- [X] T026 [US2] **Movida. PARADA**: Diego abre os dois links em `out/index.html`, servido com `npx serve out`, usando mouse, toque e teclado, e confirma que são os perfis dele
- [X] T034 **Movida. PARADA**: Diego vê a entrada de Competências e Tecnologias e as notas registradas neste `tasks.md`

**Conferência**: os sete testes passam, a nota do meio é 90 ou mais, e Diego aprovou o topo e fez as conferências
das T023, T026 e T034.

---

## Fase 8: Publicação

**Objetivo**: publicar só o que Diego aprovou.

**⚠️ O site só é publicado no fim do projeto, por decisão de Diego em 2027-01-01. As tarefas abertas desta fase esperam até lá.**

- [X] T056 **PARADA**, só depois da T023: perguntar a Diego se os protótipos podem ser apagados. Só com o "sim" dele, apagar `specs/001-apresentacao-profissional/prototipos/` e tirar a pasta da estrutura em `specs/001-apresentacao-profissional/plan.md`
- [X] T058 [US1] Trocar as quatro competências pelas cinco do RF-003 e a descrição de busca pela do RF-013, primeiro em `spec.md` e nos documentos afetados, depois em `tests/pagina.spec.ts` e em `src/conteudo/perfil.ts`. Ajustar os cartões de `src/blocos/competencias.tsx` para preencherem linhas inteiras em qualquer largura, com o ícone novo de "Ícones" de `plan.md`. Manter os outros textos e o máximo de 100 palavras (CS-001)
- [X] T059 [US1] **PARADA**: Diego vê as cinco competências no navegador, no computador e no celular, antes da T035
- [X] T035 Fazer a "Conferência manual, antes de publicar" de `specs/001-apresentacao-profissional/quickstart.md`, inclusive texto em 200%, leitor de tela e página sem JavaScript. Corrigir o que falhar
- [ ] T057 **PARADA**: pedir a Diego o aval para o merge de `feature/competencias` na `main`, só no fim do projeto e com os textos aprovados. Ela já inclui tudo o que está em `feature/home`. Avisar antes se o repositório já estiver conectado à hospedagem, porque nesse caso o merge publica o site e precisa também do aval da T037. Registrar a resposta em "Decisões de Diego" de `specs/001-apresentacao-profissional/plan.md`
- [ ] T037 **PARADA**, só no fim do projeto: pedir a Diego o aval para publicar. Antes, confirmar que não há texto nem hospedagem pendente em "Decisões de Diego" de `plan.md` (RF-014, CS-007) e rodar `npm run lint`, `npm run build` e `npm test`, para que `out` tenha as últimas correções e os textos aprovados. Só com o "sim" dele, publicar o conteúdo de `out` na hospedagem e pela forma que ele escolher. Ele cria a conta e faz o login
- [ ] T038 Abrir o endereço público em uma janela anônima, confirmar que não pede login (RF-011) e medir o Lighthouse para celular 3 vezes, anotando as notas em "Medições" deste `tasks.md`. Se a nota do meio ficar abaixo de 90, corrigir, publicar de novo e repetir a medição (CS-005)
- [ ] T039 **PARADA**: Diego confirma a posse do site no Google Search Console. Se ele usar o arquivo de verificação, colocá-lo em `public/` e publicar de novo. Inspecionar o endereço com o teste ao vivo e confirmar que pode ser indexado (RF-012, CS-006)

**Conferência**: a página está pública, aprovada e pode ser indexada.

---

## Dependências e ordem

```text
Fase 1 (escolha visual) → Fase 2 (base) → Fase 3 (US1) ┬→ Fase 4 (US2) ┬→ Fase 6 → Fase 7 (topo) → Fase 8
                                                        └→ Fase 5 (US3) ┘
```

- **US1** depende só da base. Ela já inclui os links visíveis, porque o CS-002 exige que apareçam.
- **US2** depende da US1, pois completa os links criados no topo.
- **US3** depende da base e do teste de conteúdo criado na US1. Não depende da US2.
- **Fase 7** refaz o topo da US1 e os links da US2. A ordem é: conteúdo central, ícones, movimento e pausa. A
  pausa vem por último porque precisa parar tudo o que já se move.
- **T023, T026 e T034** são conferências de Diego feitas logo depois da T055, nessa ordem. A T023 usa os
  protótipos, por isso vem antes da T056.
- **Fase 8** só começa com o topo aprovado na T055 e as T023, T026 e T034 concluídas. Ordem: T056, T058, T059, T035, feature 002 inteira e, no fim do projeto, T057, T037, T038 e T039.
- **US2 e US3** mexem no mesmo arquivo de testes, por isso devem ser feitas uma de cada vez.

### O que pode ser feito ao mesmo tempo

- **Fase 1**: T002 e T003, um arquivo para cada protótipo.
- **Fase 2**: T007, T008, T009, T010 e T011, depois da T006.
- **Fase 7**: só a T041, que baixa arquivos enquanto a T040 mede. As outras mexem nos mesmos arquivos.
- **US1, US2 e US3**: nenhuma tarefa. Os blocos são feitos um por vez para Diego conferir, e todos os
  testes ficam no mesmo arquivo.

## Estratégia

1. **Primeira versão útil**: Fases 1 a 3. A página já mostra o perfil, as competências, as tecnologias
   e os links.
2. **Completar**: US2, depois US3.
3. **Acabamento**: animação, com medição antes e depois.
4. **Topo animado**: pronto para Diego ver no navegador antes de qualquer outra seção.
5. **Publicação**: só no fim do projeto, com os textos aprovados e os avais das T057 e T037.

## Medições

| Momento | Nota 1 | Nota 2 | Nota 3 | Nota do meio |
|---------|--------|--------|--------|--------------|
| T030, sem animação | 99 | 100 | 100 | 100 |
| T033, com animação | 100 | 100 | 100 | 100 |
| T040, antes do topo animado | 100 | 100 | 99 | 100 |
| T053, com o topo animado | 100 | 100 | 100 | 100 |
| T038, endereço público | | | | |
