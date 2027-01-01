# Especificação da Funcionalidade: Apresentação Profissional Inicial

**Identificador**: `001-apresentacao-profissional`

**Criada em**: 2026-12-31

**Status**: Rascunho

**Entrada**: pedido de Diego Soares para criar a apresentação profissional inicial do seu portfólio.

## Contexto e Objetivo

Diego Soares ainda não possui um portfólio profissional. Ele quer aumentar sua visibilidade,
ser encontrado por recrutadores da área de tecnologia e gerar oportunidades profissionais.

Em até 30 segundos, lendo só o essencial (topo, títulos dos cards e ferramentas em destaque), o recrutador DEVE conseguir
compreender:

- quem Diego é profissionalmente;
- qual é sua área de atuação;
- quais são suas principais competências profissionais;
- como entrar em contato com ele.

## Clarifications

### Session 2026-12-31

- Q: Quais são as três a cinco competências que Diego consegue defender em uma entrevista? → A: As
  listadas no RF-003. Eram quatro e passaram a cinco em 2027-01-01.
- Q: Em qual idioma a página será oferecida? → A: Português do Brasil.
- Q: O Spec-Driven Development (SDD) entra na página? → A: Sim, como conhecimento e habilidade, na
  lista do RF-004.
- Q: Qual é o título do bloco que lista as tecnologias e o SDD? → A: "Tecnologias e práticas que aplico".
- Q: Como verificar o objetivo dos 30 segundos? → A: Sem teste com pessoas: no máximo 100 palavras
  visíveis, e o essencial do topo visível sem rolar.

### Session 2027-01-01

- Pedido de Diego: o topo passa a ser uma apresentação animada, com nome, atuação e links no centro e
  ícones de tecnologias flutuando dos dois lados. Ver RF-017 a RF-030.
- Edição de Diego no RF-018: entrou o ícone de Spec-Driven Development, representado pelo Spec Kit.
- Conferência: os dez ícones correspondem a itens do RF-004. Nenhuma tecnologia nova entrou na lista.
- Q: A flutuação para sozinha ou é contínua? → A: Contínua, com botão de pausa (RF-025).
- Q: Como os elementos do topo são organizados? → A: Como na imagem de referência enviada por Diego:
  conteúdo centralizado e ícones de tamanhos variados espalhados nas laterais (RF-026), sem copiar
  textos, marcas ou imagens da referência.
- Q: Que aparência os ícones das tecnologias devem ter no topo? → A: Símbolo oficial de cada tecnologia,
  nas cores dela, em blocos arredondados com volume, seguindo o estilo da referência (RF-027).
- Q: No celular, quantos e quais ícones devem aparecer no topo? → A: Cinco: .NET, C#, SQL Server, Azure
  e Flutter (RF-022).
- Q: O topo deve ocupar a tela inteira ou deixar aparecer o começo das Competências? → A: A tela inteira,
  no computador e no celular, com um indicador discreto de rolagem embaixo (RF-028 e RF-029).
- Q: O botão de pausa deve mostrar só um símbolo ou também um texto? → A: Só o símbolo, pequeno, no
  canto inferior direito do topo (RF-025).
- Pedido de Diego: os links de contato têm o estilo dos dois botões da referência. LinkedIn é o primário,
  no azul oficial da marca, e GitHub é o secundário, na cor padrão da marca (RF-030).
- Pedido de Diego: as competências passam a ser cinco, com textos novos (RF-003), e a descrição para a busca
  também muda (RF-013). Ele confirmou que todas são verdadeiras e aprovou esses textos.
- Pedido de Diego: a seção Competências passa a ter seis cards, com textos novos, fundo branco, ilustrações e movimento
  que acompanha a rolagem. Os detalhes estão na [feature 002](../002-reformular-competencias/spec.md), e esta spec foi atualizada para combinar com ela.
- Pedido de Diego: a lista de 12 tecnologias dá lugar a dez cards com nome, frase de uso, ilustração e movimento que
  acompanha a rolagem. React sai da lista, e a página passa a ter até 230 palavras. Os detalhes estão na
  [feature 003](../003-tecnologias-aplicadas/spec.md), e esta spec foi atualizada para combinar com ela.

## Cenários de Usuário e Testes *(obrigatório)*

### História de Usuário 1 - Entender o perfil profissional (Prioridade: P1)

Como recrutador da área de tecnologia, quero identificar rapidamente quem é Diego, o que ele faz
e o que ele domina, para decidir se o perfil atende à vaga que procuro preencher.

**Motivo da prioridade**: é o objetivo central da página. Sem isso, o contato e a descoberta não
geram valor.

**Teste independente**: contar o texto visível da página, que tem no máximo 230 palavras, e abrir a
página em 360 x 640px para confirmar que nome, atuação e os links do LinkedIn e do GitHub aparecem
sem rolar.

**Cenários de aceitação**:

1. **Dado** que o recrutador abriu a página, **quando** ela termina de carregar, **então** o nome
   "Diego Soares", a atuação "Desenvolvedor de Software Full Stack, com foco em back-end .NET" e os
   links do LinkedIn e do GitHub estão visíveis sem rolar a página, inclusive em uma tela de
   360 x 640px.
2. **Dado** que o recrutador está na página, **quando** consulta as competências, **então** encontra
   os seis cards do RF-003, todos aprovados por Diego.
3. **Dado** que o recrutador está na página, **quando** consulta as tecnologias e práticas,
   **então** encontra todas as listadas no RF-004.
4. **Dado** que o recrutador lê as tecnologias e práticas, **quando** vê o título "Tecnologias e
   práticas que aplico", **então** entende que são as que Diego aplica, e não uma lista do que foi
   usado para construir o site.
5. **Dado** que o recrutador abriu a página, **quando** lê o conteúdo, **então** encontra os textos
   em português do Brasil.
6. **Dado** que o recrutador abriu a página no computador, **quando** vê o topo, **então** encontra o
   nome em destaque no centro, com a atuação e os links, e ícones de tecnologias flutuando levemente
   dos dois lados. O LinkedIn aparece como botão primário azul, e o GitHub, como secundário escuro.
7. **Dado** que o recrutador está no computador, **quando** move o mouse sobre o topo, **então** os
   ícones reagem com um deslocamento pequeno, e o nome, a atuação e os links não saem do lugar.
8. **Dado** que o recrutador abriu a página no celular, **quando** vê o topo, **então** encontra só os
   cinco ícones do RF-022, menores do que no computador, sem que nenhum cubra o texto ou os links.
9. **Dado** que os ícones estão em movimento, **quando** a pessoa aciona o botão de pausa com mouse,
   toque ou teclado, **então** todo o movimento do topo para, e o mesmo botão permite retomá-lo.

---

### História de Usuário 2 - Entrar em contato (Prioridade: P2)

Como recrutador interessado no perfil, quero acessar os canais profissionais de Diego, para
conhecer melhor seu trabalho ou iniciar uma conversa.

**Motivo da prioridade**: transforma o interesse em oportunidade, mas depende de o recrutador antes
entender o perfil.

**Teste independente**: abrir a página, localizar os links do GitHub e do LinkedIn e confirmar que
cada um leva ao perfil correto, usando mouse, toque e somente o teclado.

**Cenários de aceitação**:

1. **Dado** que o recrutador está na página, **quando** aciona o link do GitHub, **então** chega a
   `https://github.com/SoaresJoseDiego`.
2. **Dado** que o recrutador está na página, **quando** aciona o link do LinkedIn, **então** chega a
   `https://www.linkedin.com/in/diegoj-soares`.
3. **Dado** que o recrutador usa somente o teclado, **quando** navega pela página, **então** alcança
   e aciona os dois links, com o foco sempre visível.
4. **Dado** que o recrutador usa um leitor de tela, **quando** chega a um dos links, **então** ouve
   um nome que identifica o canal e o seu dono.

---

### História de Usuário 3 - Encontrar o perfil em uma busca (Prioridade: P3)

Como recrutador que pesquisa profissionais, quero que a página de Diego possa aparecer nos
mecanismos de busca, para encontrá-lo sem ter recebido o link.

**Motivo da prioridade**: amplia o alcance, mas a página já gera valor quando Diego compartilha o
link diretamente.

**Teste independente**: acessar o endereço público sem autenticação e verificá-lo na ferramenta de
inspeção de um mecanismo de busca.

**Cenários de aceitação**:

1. **Dado** que a página foi publicada, **quando** uma pessoa acessa o endereço público sem estar
   autenticada, **então** vê todo o conteúdo.
2. **Dado** que a página foi publicada, **quando** um mecanismo de busca a analisa, **então** ela é
   considerada indexável e seu conteúdo pode ser lido.
3. **Dado** que a página aparece em um resultado de busca, **quando** seu título e sua descrição são
   exibidos como definidos na página, **então** eles informam o nome e a atuação de Diego.

### Casos de Borda

- **Tela de 360px de largura**: todo o conteúdo permanece legível, sem rolagem horizontal.
- **Texto ampliado em 200%**: nenhum conteúdo ou link é cortado, sobreposto ou perdido, inclusive pelos
  ícones do topo.
- **GitHub ou LinkedIn fora do ar**: a apresentação continua completa, pois não depende deles.
- **Imagens ou ícones não carregam**: os links continuam identificáveis por texto, e o topo continua
  completo sem os ícones flutuantes.
- **Movimento reduzido**: se o sistema da pessoa pede menos movimento, nada se move na página. No topo,
  os ícones aparecem parados, sem entrada, flutuação ou reação ao mouse, e o botão de pausa não aparece.
  O indicador de rolagem aparece parado.
- **Sem JavaScript**: todo o conteúdo e os dois links aparecem e funcionam, os ícones do topo
  ficam parados e o botão de pausa não aparece.
- **Tela de toque**: não há reação ao mouse, e nenhuma informação depende dela.
- **Conteúdo ainda não aprovado por Diego**: a página não é publicada.

## Requisitos *(obrigatório)*

### Requisitos Funcionais

**Apresentação**

- **RF-001**: A página DEVE exibir o nome "Diego Soares" como a informação de maior destaque.
- **RF-002**: A página DEVE exibir a atuação "Desenvolvedor de Software Full Stack, com foco em
  back-end .NET" junto ao nome.
- **RF-003**: A página DEVE apresentar seis cards de competências profissionais, sem que um pareça sobrar em nenhum
  tamanho de tela: APIs, Banco de dados, Acesso a dados, Full stack, Mobile e Nuvem. Os textos estão só no
  [RF-002 da feature 002](../002-reformular-competencias/spec.md#requisitos-funcionais), que também define o visual e o movimento da seção.
- **RF-004**: A página DEVE mencionar estas tecnologias e práticas profissionais, em dez itens: C#, .NET e ASP.NET;
  Entity Framework e Dapper; SQL Server; Azure; Angular; TypeScript; JavaScript; Flutter; Next.js; e Spec Kit (SDD).
- **RF-005**: A página DEVE apresentar os itens do RF-004 sob o título "Tecnologias e práticas que aplico", cada um com uma
  frase que diz onde Diego o aplica. As frases estão só no [RF-003 da feature 003](../003-tecnologias-aplicadas/spec.md#requisitos-funcionais), que
  também define o visual e o movimento da seção. A página NÃO DEVE incluir outros só por terem sido usados na construção do site. Os ícones do topo (RF-018)
  são decorativos e não substituem essa lista.
- **RF-006**: Cada competência DEVE ter um título e uma única frase de até 20 palavras, em primeira pessoa.
- **RF-007**: O conteúdo da página DEVE ser oferecido em português do Brasil.

**Topo animado**

- **RF-017**: O topo DEVE mostrar, no centro, o nome em destaque, a atuação e, abaixo dela, os links do
  LinkedIn e do GitHub, nessa ordem.
- **RF-018**: No computador, o topo DEVE mostrar, dos dois lados desse conteúdo, ícones de .NET, C#,
  SQL Server, Azure, JavaScript, TypeScript, Angular, Spec-Driven Development (Spec Kit), Next.js e
  Flutter. Só tecnologias e práticas do RF-004 PODEM ter ícone no topo.
- **RF-019**: Os ícones DEVEM entrar de forma suave e flutuar levemente. A entrada NÃO DEVE esconder nem
  atrasar a leitura do nome, da atuação e dos links.
- **RF-020**: No computador, os ícones DEVEM ter uma pequena reação ao movimento do mouse. O nome, a
  atuação e os links NÃO DEVEM se mover com ele.
- **RF-021**: Se a pessoa prefere movimento reduzido, o topo NÃO DEVE ter nenhum movimento.
- **RF-022**: No celular, o topo DEVE mostrar só cinco ícones, menores do que no computador: .NET, C#,
  SQL Server, Azure e Flutter. No computador, DEVE mostrar os dez do RF-018.
- **RF-023**: Os ícones NÃO DEVEM cobrir o nome, a atuação, os links ou o botão de pausa em
  nenhum tamanho de tela, nem durante o movimento. Também NÃO DEVEM impedir o clique ou o toque nos
  links e no botão.
- **RF-024**: Os ícones do topo DEVEM ser decorativos: ignorados por leitores de tela, fora da navegação
  por teclado e sem informação que não exista em texto na página.
- **RF-025**: A flutuação DEVE ser contínua, e o topo DEVE ter um botão que pausa e retoma todo o
  movimento, inclusive a reação ao mouse. O botão DEVE:
  - mostrar só o símbolo de pausar ou retomar, pequeno, no canto inferior direito do topo;
  - funcionar com mouse, toque e teclado, com foco visível;
  - ter um nome em português que informe a ação a leitores de tela;
  - ter menos destaque que o nome e os links, e não cobrir nenhum deles;
  - aparecer sem rolar a página, em 360 x 640px e no computador, sempre que houver movimento.
- **RF-026**: No computador, os ícones DEVEM ficar espalhados nas duas laterais, em tamanhos e alturas
  variados e sem formar uma grade, com espaço vazio entre eles e o conteúdo central. O topo NÃO DEVE
  copiar textos, marcas ou imagens da referência.
- **RF-027**: Cada ícone do topo DEVE mostrar o símbolo oficial da tecnologia, nas cores dela, dentro de
  um bloco de cantos arredondados com aparência 3D (volume, luz e sombra), no estilo da referência. Se não tiver símbolo próprio, o bloco DEVE mostrar a sigla da tecnologia.
- **RF-028**: O topo DEVE ocupar a altura inteira da tela, no computador e no celular. Se o conteúdo não
  couber, como com o texto ampliado, o topo DEVE crescer em vez de cortar.
- **RF-029**: O topo DEVE ter, na parte de baixo, uma seta ou indicador discreto de que há mais conteúdo.
  O indicador DEVE:
  - ser decorativo: sem texto, não clicável e ignorado por leitores de tela;
  - aparecer sem rolar a página e sem ser coberto pelos ícones;
  - ficar parado com movimento reduzido, sem JavaScript ou depois de acionada a pausa (RF-025).
- **RF-030**: Os links de contato DEVEM ter aparência de botão, lado a lado quando couberem, no estilo dos
  botões primário e secundário da referência:
  - **LinkedIn, primário**: fundo no azul oficial do LinkedIn e o maior destaque entre os dois;
  - **GitHub, secundário**: fundo na cor escura padrão do GitHub, mais discreto, mas ainda reconhecível
    como botão sobre o fundo da página;
  - **os dois**: texto legível com contraste nível AA, inclusive com o mouse em cima e com foco.

**Contato**

- **RF-008**: A página DEVE oferecer um link para `https://github.com/SoaresJoseDiego`.
- **RF-009**: A página DEVE oferecer um link para `https://www.linkedin.com/in/diegoj-soares`.
- **RF-010**: Cada link de contato DEVE ter o nome do canal em texto visível.

**Descoberta e publicação**

- **RF-011**: A página DEVE ser acessível publicamente, sem cadastro ou autenticação.
- **RF-012**: A página DEVE permitir a indexação por mecanismos de busca.
- **RF-013**: A página DEVE ter título e descrição próprios que informem o nome e a atuação de Diego. A
  descrição é "Portfólio de Diego Soares, desenvolvedor full stack com foco em .NET, SQL Server, Angular, Next.js
  e Flutter."
- **RF-014**: Todo conteúdo sobre Diego DEVE ser aprovado por ele antes da publicação.

**Qualidade da experiência**

- **RF-015**: A página DEVE seguir o WCAG 2.2 nível AA e funcionar somente com o teclado.
- **RF-016**: A página DEVE funcionar a partir de 360px de largura, sem rolagem horizontal.

### Fora do Escopo

- Seção detalhada sobre Diego.
- Exibição de projetos.
- Formulário de contato.

### Entidades Principais

- **Perfil profissional**: nome e atuação de Diego.
- **Competência profissional**: título e texto breve. São as seis do RF-003.
- **Tecnologia ou prática profissional**: nome de uma tecnologia ou prática de desenvolvimento que
  Diego aplica, ou de um grupo usado junto, e frase de uso.
- **Canal de contato**: nome do canal e endereço público do perfil.

## Critérios de Sucesso *(obrigatório)*

### Resultados Mensuráveis

- **CS-001**: O texto visível da página tem no máximo 230 palavras, o que permite ler tudo em cerca
  de 69 segundos. O essencial, formado pelo topo, pelos títulos dos cards e pelas ferramentas em destaque, tem no máximo
  60 palavras, lidas em menos de 20 segundos. Os textos decorativos das ilustrações não contam.
- **CS-002**: Nome, atuação e os links do LinkedIn e do GitHub aparecem sem rolar a página, em
  360 x 640px.
- **CS-003**: 100% dos links de contato levam ao perfil correto.
- **CS-004**: A página não apresenta nenhuma violação conhecida do WCAG 2.2 nível AA, em verificação
  automática e manual, e 100% dos links podem ser usados somente com o teclado.
- **CS-005**: A página atinge nota 90 ou mais em desempenho para celular, na medição definida pelo
  Princípio V da Constitution.
- **CS-006**: A ferramenta de inspeção de pelo menos um mecanismo de busca considera a página
  indexável.
- **CS-007**: 100% do conteúdo sobre Diego tem sua aprovação registrada antes da publicação.
- **CS-008**: Em 360 x 640px e em 1280 x 800px, nenhum ícone do topo cobre o nome, a atuação, os
  links ou o botão de pausa em nenhum momento da animação.
- **CS-009**: Com a preferência por movimento reduzido ligada, nenhum elemento da página muda de posição
  sozinho ou com o mouse.
- **CS-010**: Depois de acionar a pausa, nem os ícones do topo nem o indicador de rolagem mudam de posição
  até a pessoa retomar o movimento.

## Ambiguidades Identificadas

**Conflitos a observar**

1. **Desempenho (CS-005)**: dez ícones 3D em movimento podem baixar a nota. O limite de 90 continua
   valendo.
2. **Tecnologias do site (RF-005)**: alguns ícones também são de tecnologias usadas na construção do
   site. Por isso eles são só decorativos, e a lista com título continua sendo a fonte da informação.
3. **Destaque do nome (RF-001)**: os ícones não podem chamar mais atenção do que o nome.
4. **Espaço no celular (CS-002)**: nome, atuação, links, botão de pausa, indicador de rolagem e
   ícones dividem a tela de 360 x 640px. Se não couber tudo, diminui-se primeiro o tamanho dos cinco
   ícones.
5. **Cor do GitHub (RF-030)**: a cor padrão da marca é escura, como o fundo da página. O botão pode
   precisar de uma borda discreta para não sumir.

**Resolvidas por Diego**

1. **Competências**: definidas no RF-003.
2. **Idioma**: definido no RF-007.
3. **Frase incompleta**: o pedido termina em "sem descrições extensas ou". Foi considerada somente a
   parte escrita, traduzida no limite do RF-006.
4. **TypeScript repetido**: o pedido cita "Javascript/Typescript" e "Angular/TypeScript". A página
   mostra TypeScript, JavaScript e Angular em três itens, cada um com a sua frase, desde a
   [feature 003](../003-tecnologias-aplicadas/spec.md).
5. **Competências e tecnologias**: são dois grupos: o que Diego faz (RF-003) e as tecnologias e
   práticas que ele aplica (RF-004).
6. **Flutuação do topo**: contínua, com botão de pausa, para atender ao critério 2.2.2 do WCAG 2.2
   (RF-025).

## Premissas

- O público principal são recrutadores da área de tecnologia, que podem não ter formação técnica.
- GitHub e LinkedIn são os únicos canais de contato. E-mail e telefone não serão exibidos.
- Os dois perfis são públicos e mantidos por Diego.
- Estar indexável não garante posição nem prazo de aparição nos resultados de busca.
- No CS-001, palavra é cada trecho separado por espaço, e os tempos supõem uma leitura de cerca de 200 palavras por
  minuto.
- As tecnologias de construção estão no [plano](./plan.md). Falta Diego escolher a hospedagem.
