# Especificação da Funcionalidade: Apresentação Profissional Inicial

**Identificador**: `001-apresentacao-profissional`

**Criada em**: 2026-12-31

**Status**: Rascunho

**Entrada**: pedido de Diego Soares para criar a apresentação profissional inicial do seu portfólio.

## Contexto e Objetivo

Diego Soares ainda não possui um portfólio profissional. Ele quer aumentar sua visibilidade,
ser encontrado por recrutadores da área de tecnologia e gerar oportunidades profissionais.

Em até 30 segundos, o recrutador DEVE conseguir compreender:

- quem Diego é profissionalmente;
- qual é sua área de atuação;
- quais são suas principais competências profissionais;
- como entrar em contato com ele.

## Clarifications

### Session 2026-12-31

- Q: Quais são as três a cinco competências que Diego consegue defender em uma entrevista? → A: As
  quatro listadas no RF-003.
- Q: Em qual idioma a página será oferecida? → A: Português do Brasil.

## Cenários de Usuário e Testes *(obrigatório)*

### História de Usuário 1 - Entender o perfil profissional (Prioridade: P1)

Como recrutador da área de tecnologia, quero identificar rapidamente quem é Diego, o que ele faz
e o que ele domina, para decidir se o perfil atende à vaga que procuro preencher.

**Motivo da prioridade**: é o objetivo central da página. Sem isso, o contato e a descoberta não
geram valor.

**Teste independente**: mostrar a página por 30 segundos a uma pessoa que não conhece Diego e pedir
que ela diga o nome, a atuação e as competências apresentadas.

**Cenários de aceitação**:

1. **Dado** que o recrutador abriu a página, **quando** ela termina de carregar, **então** o nome
   "Diego Soares" e a atuação "Desenvolvedor de Software Full Stack, com foco em back-end .NET"
   estão visíveis sem rolar a página, inclusive em uma tela de 360 x 640px.
2. **Dado** que o recrutador está na página, **quando** consulta as competências, **então** encontra
   as quatro competências do RF-003, todas aprovadas por Diego.
3. **Dado** que o recrutador está na página, **quando** consulta as tecnologias profissionais,
   **então** encontra todas as tecnologias listadas no RF-004.
4. **Dado** que o recrutador lê as tecnologias, **quando** vê o título do grupo, **então** entende
   que são tecnologias que Diego domina, e não uma lista do que foi usado para construir o site.
5. **Dado** que o recrutador abriu a página, **quando** lê o conteúdo, **então** encontra os textos
   em português do Brasil.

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
- **Texto ampliado em 200%**: nenhum conteúdo ou link é cortado, sobreposto ou perdido.
- **GitHub ou LinkedIn fora do ar**: a apresentação continua completa, pois não depende deles.
- **Imagens ou ícones não carregam**: os links continuam identificáveis por texto.
- **Conteúdo ainda não aprovado por Diego**: a página não é publicada.

## Requisitos *(obrigatório)*

### Requisitos Funcionais

**Apresentação**

- **RF-001**: A página DEVE exibir o nome "Diego Soares" como a informação de maior destaque.
- **RF-002**: A página DEVE exibir a atuação "Desenvolvedor de Software Full Stack, com foco em
  back-end .NET" junto ao nome.
- **RF-003**: A página DEVE apresentar estas quatro competências profissionais:
  1. Criar APIs com ASP.NET.
  2. Acessar e modelar dados através do código com Entity Framework Core/Dapper.
  3. Acessar dados com SQL Server.
  4. Criar telas integradas a APIs com Angular/Next.js e, em mobile, com Flutter.
- **RF-004**: A página DEVE mencionar estas tecnologias profissionais: C#/.NET, ASP.NET, Azure,
  Flutter, React, Next.js, Entity Framework Core, Dapper, SQL Server, JavaScript/TypeScript e
  Angular.
- **RF-005**: A página DEVE identificar as tecnologias do RF-004 como tecnologias que Diego domina e
  NÃO DEVE incluir outras só por terem sido usadas na construção do site.
- **RF-006**: Cada competência DEVE ser descrita em no máximo uma frase de até 20 palavras.
- **RF-007**: O conteúdo da página DEVE ser oferecido em português do Brasil.

**Contato**

- **RF-008**: A página DEVE oferecer um link para `https://github.com/SoaresJoseDiego`.
- **RF-009**: A página DEVE oferecer um link para `https://www.linkedin.com/in/diegoj-soares`.
- **RF-010**: Cada link de contato DEVE ter o nome do canal em texto visível.

**Descoberta e publicação**

- **RF-011**: A página DEVE ser acessível publicamente, sem cadastro ou autenticação.
- **RF-012**: A página DEVE permitir a indexação por mecanismos de busca.
- **RF-013**: A página DEVE ter título e descrição próprios que informem o nome e a atuação de Diego.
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
- **Competência profissional**: uma frase curta. São as quatro do RF-003.
- **Tecnologia profissional**: nome de uma tecnologia que Diego domina.
- **Canal de contato**: nome do canal e endereço público do perfil.

## Critérios de Sucesso *(obrigatório)*

### Resultados Mensuráveis

- **CS-001**: Em um teste com pelo menos 5 pessoas que não conhecem Diego, no mínimo 80% informam
  corretamente, após 30 segundos na página, o nome, a atuação, pelo menos duas competências e um
  canal de contato.
- **CS-002**: No mesmo teste, no mínimo 80% das pessoas localizam um canal de contato em até 10
  segundos.
- **CS-003**: 100% dos links de contato levam ao perfil correto.
- **CS-004**: A página não apresenta nenhuma violação conhecida do WCAG 2.2 nível AA, em verificação
  automática e manual, e 100% dos links podem ser usados somente com o teclado.
- **CS-005**: A página atinge nota 90 ou mais em desempenho para celular, na medição definida pelo
  Princípio V da Constitution.
- **CS-006**: A ferramenta de inspeção de pelo menos um mecanismo de busca considera a página
  indexável.
- **CS-007**: 100% do conteúdo sobre Diego tem sua aprovação registrada antes da publicação.

## Ambiguidades Identificadas

**Resolvidas por Diego**

1. **Competências**: definidas no RF-003.
2. **Idioma**: definido no RF-007.

**Resolvidas com uma premissa, a confirmar**

3. **Frase incompleta**: o pedido termina em "sem descrições extensas ou". Foi considerada somente a
   parte escrita, traduzida no limite do RF-006.
4. **TypeScript repetido**: o pedido cita "Javascript/Typescript" e "Angular/TypeScript". Para não
   repetir, a página mostra "JavaScript/TypeScript" e "Angular".
5. **Competências e tecnologias**: foram tratadas como dois grupos: o que Diego faz (RF-003) e as
   tecnologias que ele domina (RF-004).

## Premissas

- O público principal são recrutadores da área de tecnologia, que podem não ter formação técnica.
- GitHub e LinkedIn são os únicos canais de contato. E-mail e telefone não serão exibidos.
- Os dois perfis são públicos e mantidos por Diego.
- Estar indexável não garante posição nem prazo de aparição nos resultados de busca.
- Os limites do RF-006, do CS-001 e do CS-002 são propostas para tornar o pedido verificável.
- As tecnologias de construção e o local de publicação serão definidos no planejamento técnico.
