# Tarefas: Apresentação Profissional Inicial

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [research.md](./research.md),
[data-model.md](./data-model.md), [contracts/pagina.md](./contracts/pagina.md) e
[quickstart.md](./quickstart.md)

**Testes**: os cinco testes automáticos pedidos no plano, todos em `tests/pagina.spec.ts`.

## Como ler

Formato: `- [ ] Número [P] [História] Descrição`

- **[P]**: pode ser feita ao mesmo tempo que as outras [P] da mesma fase.
- **[US1], [US2], [US3]**: história da spec que a tarefa atende.
- **PARADA**: Diego confere ou decide. A tarefa seguinte não começa sem a resposta dele.

## Regras para todas as tarefas

- `npm run lint` e `npm run build` passam antes de concluir qualquer tarefa de código. Como o projeto só
  compila com a base completa, as T006 a T013 só são marcadas como concluídas quando a T014 passar.
- A partir da T017, `npm test` também passa.
- Cada teste é escrito antes do código e precisa falhar primeiro. A tarefa do teste só é marcada como
  concluída junto com a tarefa de código que o faz passar. Há duas exceções, que podem passar já na
  primeira vez: o teste de acessibilidade (T022), que confere a página pronta, e o de links (T024),
  porque os endereços já existem desde a T017.
- Os textos vêm só de `src/conteudo/perfil.ts`. Nenhum texto sobre Diego é inventado.
- Commits, envio ao repositório remoto e publicação só acontecem quando Diego pedir.
- Em 2026-12-31, Diego pediu para seguir até antes da publicação. Por isso, as PARADAS das T015 a T034 não
  interromperam o trabalho. As T015, T023, T026, T034 e T035 continuam abertas: falta a conferência dele.

## Relação com as etapas do plano

| Etapa do plano | Tarefas |
|----------------|---------|
| 1. Direções | T001 a T005 |
| 2. Base | T006 a T015, e T027 e T028 (título e descrição de busca) |
| 3. Topo | T016 e T017, e T024 a T026 (links) |
| 4. Competências | T018 e T019 |
| 5. Tecnologias | T020 a T023 |
| 6. Animação | T030 a T034 |
| 7. Publicação | T035 a T039 |

---

## Fase 1: Direções visuais

**Objetivo**: Diego escolhe o visual antes de o código da página começar.

- [X] T001 Criar `.gitignore` na raiz com `node_modules`, `.next`, `out`, `next-env.d.ts`, `test-results`, `playwright-report` e `.env*`
- [X] T002 [P] Criar o protótipo da Direção A em `specs/001-apresentacao-profissional/prototipos/direcao-a.html`, com a skill `frontend-design`, os textos de `data-model.md`, os ícones do Lucide, as etiquetas com e sem ícone e uma prévia da animação, conforme "Direção A", "Ícones" e "Animação" em `plan.md`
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
- [ ] T015 **PARADA**: Diego lê os textos em `src/conteudo/perfil.ts` e abre a página ainda vazia

**Conferência**: lint e build passam, e os textos estão em um arquivo só.

---

## Fase 3: História 1 - Entender o perfil profissional (P1) 🎯 MVP

**Objetivo**: o recrutador vê quem é Diego, o que ele faz e as tecnologias e práticas que aplica.

**Teste independente**: o texto visível tem no máximo 100 palavras (CS-001), e nome, atuação e os dois
links aparecem sem rolar em 360 x 640px (CS-002).

### Topo

- [X] T016 [US1] Escrever em `tests/pagina.spec.ts` o teste da tela de 360 x 640px: sem rolagem horizontal, e nome, atuação e os links do LinkedIn e do GitHub visíveis sem rolar (CS-002, RF-016)
- [X] T017 [US1] Criar `src/blocos/topo.tsx` com o nome como único título de nível 1, a atuação e os dois links em texto visível (RF-001, RF-002, RF-008 a RF-010), sem animação. Seguir o protótipo escolhido em `specs/001-apresentacao-profissional/prototipos/`. Montar em `src/app/page.tsx`. **PARADA**: Diego confere o topo

### Competências

- [X] T018 [US1] Escrever em `tests/pagina.spec.ts` o teste de conteúdo, com e sem JavaScript: idioma, nome, atuação, as 4 competências, nada transparente e no máximo 100 palavras visíveis (CS-001, RF-003, RF-006, RF-007)
- [X] T019 [US1] Criar `src/blocos/competencias.tsx` com título de nível 2 e lista de 4 cartões, cada um com o ícone definido em "Ícones" de `plan.md`. Uma coluna no celular e duas em telas maiores. Seguir o protótipo escolhido em `specs/001-apresentacao-profissional/prototipos/`. Montar em `src/app/page.tsx`. **PARADA**: Diego compara com o RF-003

### Tecnologias e práticas

- [X] T020 [US1] Ampliar o teste de conteúdo em `tests/pagina.spec.ts` com o título "Tecnologias e práticas que aplico" e exatamente os 12 itens do RF-004 (RF-005)
- [X] T021 [US1] Criar `src/blocos/tecnologias.tsx` com título de nível 2 e lista de 12 etiquetas não clicáveis, com ou sem ícone conforme a decisão da T005. Seguir o protótipo escolhido em `specs/001-apresentacao-profissional/prototipos/`. Montar em `src/app/page.tsx`. **PARADA**: Diego compara com o RF-004
- [X] T022 [US1] Escrever em `tests/pagina.spec.ts` o teste de acessibilidade com axe na página completa, com as regras do WCAG até o nível AA (RF-015, CS-004). Corrigir em `src/blocos/` e `src/app/globals.css` o que ele apontar
- [ ] T023 [US1] Rodar `npm run lint`, `npm run build` e `npm test`, e comparar a página com "Estrutura" e "Tela" de `specs/001-apresentacao-profissional/contracts/pagina.md` e com o protótipo escolhido. **PARADA**: com o aval de Diego, apagar `specs/001-apresentacao-profissional/prototipos/`

**Conferência**: a História 1 funciona sozinha, e a página já pode ser mostrada.

---

## Fase 4: História 2 - Entrar em contato (P2)

**Objetivo**: qualquer pessoa chega aos perfis de Diego com mouse, toque, teclado ou leitor de tela.

**Teste independente**: cada link leva ao perfil correto com mouse, toque e somente o teclado.

- [X] T024 [US2] Escrever em `tests/pagina.spec.ts` o teste de links: endereço exato, nome acessível, ordem da tecla Tab e foco visível, sem abrir os sites externos (RF-008 a RF-010, CS-003, CS-004)
- [X] T025 [US2] Completar os links em `src/blocos/topo.tsx` com o nome acessível que identifica Diego, área de toque de pelo menos 24 x 24px e foco visível, abrindo na mesma aba
- [ ] T026 [US2] **PARADA**: depois de lint, build e testes, Diego abre os dois links em `out/index.html`, servido com `npx serve out`, usando mouse, toque e teclado, e confirma que são os perfis dele

**Conferência**: as Histórias 1 e 2 funcionam.

---

## Fase 5: História 3 - Encontrar o perfil em uma busca (P3)

**Objetivo**: a página está pronta para ser lida e indexada por mecanismos de busca.

**Teste independente**: antes de publicar, o HTML tem título e descrição próprios e nada bloqueia a
indexação. O acesso público e a inspeção do buscador são conferidos na Fase 7.

- [X] T027 [US3] Ampliar o teste de conteúdo em `tests/pagina.spec.ts` com título, descrição e ausência de bloqueio à indexação (RF-012, RF-013)
- [X] T028 [US3] Incluir título e descrição em `src/app/layout.tsx`, lidos de `src/conteudo/perfil.ts`
- [X] T029 [US3] Rodar `npm run lint`, `npm run build` e `npm test`, e confirmar em `out/index.html` que os textos da página estão no HTML

**Conferência**: as três histórias estão prontas no computador de Diego.

---

## Fase 6: Animação e acabamento

**Objetivo**: animar dois blocos sem perder desempenho nem acessibilidade.

- [X] T030 Medir o Lighthouse para celular 3 vezes sobre `out`, ainda sem animação, e anotar as notas em "Medições" no fim deste `tasks.md`. Se a nota do meio for menor que 90, corrigir antes de seguir (CS-005)
- [X] T031 Escrever em `tests/pagina.spec.ts` o teste de movimento reduzido: os dois blocos já aparecem no lugar final e não saem dele
- [X] T032 Instalar `motion` na versão de `plan.md` e criar `src/blocos/entrada.tsx`, único componente de cliente, que move só a posição, uma vez. Aplicar em `src/app/page.tsx` a Competências e Tecnologias, e incluir em `src/app/globals.css` a regra que anula o deslocamento com movimento reduzido. Rodar lint, build e os cinco testes
- [X] T033 Medir o Lighthouse 3 vezes de novo e anotar em "Medições" deste `tasks.md`. Se a nota do meio ficar abaixo de 90, aplicar a regra de remoção de `plan.md`: retirar `src/blocos/entrada.tsx`, seu uso, a regra de CSS, o teste da T031 e a dependência
- [ ] T034 **PARADA**: Diego vê a animação, ou o resultado sem ela, e as duas notas registradas neste `tasks.md`

**Conferência**: nota do meio de 90 ou mais, e testes passando.

---

## Fase 7: Publicação

**Objetivo**: publicar só o que Diego aprovou.

- [ ] T035 Fazer a "Conferência manual, antes de publicar" de `specs/001-apresentacao-profissional/quickstart.md`, inclusive texto em 200%, leitor de tela e página sem JavaScript. Corrigir o que falhar
- [ ] T036 **PARADA**: Diego escolhe a hospedagem e a forma de publicar, por envio da pasta `out` ou pelo repositório conectado, e aprova todos os textos, o título e a descrição de busca. Registrar as respostas, com data, em "Decisões de Diego" de `specs/001-apresentacao-profissional/plan.md` (RF-014, CS-007)
- [ ] T037 Publicar o conteúdo de `out` na hospedagem e pela forma escolhidas na T036, a pedido de Diego. Ele cria a conta e faz o login. O merge em `main` só acontece depois da T036
- [ ] T038 Abrir o endereço público em uma janela anônima, confirmar que não pede login (RF-011) e medir o Lighthouse para celular 3 vezes, anotando as notas em "Medições" deste `tasks.md`. Se a nota do meio ficar abaixo de 90, corrigir, publicar de novo e repetir a medição (CS-005)
- [ ] T039 **PARADA**: Diego confirma a posse do site no Google Search Console. Se ele usar o arquivo de verificação, colocá-lo em `public/` e publicar de novo. Inspecionar o endereço com o teste ao vivo e confirmar que pode ser indexado (RF-012, CS-006)

**Conferência**: a página está pública, aprovada e pode ser indexada.

---

## Dependências e ordem

```text
Fase 1 (escolha visual) → Fase 2 (base) → Fase 3 (US1) ┬→ Fase 4 (US2) ┬→ Fase 6 → Fase 7
                                                        └→ Fase 5 (US3) ┘
```

- **US1** depende só da base. Ela já inclui os links visíveis, porque o CS-002 exige que apareçam.
- **US2** depende da US1, pois completa os links criados no topo.
- **US3** depende da base e do teste de conteúdo criado na US1. Não depende da US2.
- **US2 e US3** mexem no mesmo arquivo de testes, por isso devem ser feitas uma de cada vez.

### O que pode ser feito ao mesmo tempo

- **Fase 1**: T002 e T003, um arquivo para cada protótipo.
- **Fase 2**: T007, T008, T009, T010 e T011, depois da T006.
- **US1, US2 e US3**: nenhuma tarefa. Os blocos são feitos um por vez para Diego conferir, e todos os
  testes ficam no mesmo arquivo.

## Estratégia

1. **Primeira versão útil**: Fases 1 a 3. A página já mostra o perfil, as competências, as tecnologias
   e os links.
2. **Completar**: US2, depois US3.
3. **Acabamento**: animação, com medição antes e depois.
4. **Publicação**: só depois da aprovação registrada na T036.

## Medições

| Momento | Nota 1 | Nota 2 | Nota 3 | Nota do meio |
|---------|--------|--------|--------|--------------|
| T030, sem animação | 99 | 100 | 100 | 100 |
| T033, com animação | 100 | 100 | 100 | 100 |
| T038, endereço público | | | | |
