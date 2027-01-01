# Especificação da Funcionalidade: Tecnologias e Onde São Aplicadas

**Identificador**: `003-tecnologias-aplicadas`

**Criada em**: 2027-01-01

**Status**: Implementada

**Entrada**: pedido de Diego Soares para criar a seção Tecnologias, logo depois de Competências, mostrando as
tecnologias que ele usa e em que prática aplica cada uma.

## Contexto e Objetivo

Hoje a página termina com a lista "Tecnologias e práticas que aplico", criada na
[feature 001](../001-apresentacao-profissional/spec.md). Ela mostra 12 nomes, sem dizer como nem onde Diego usa
cada um.

O recrutador DEVE entender como e onde Diego aplica cada conhecimento, e não só ver uma lista de nomes.
[Competências](../002-reformular-competencias/spec.md) mostra o que ele entrega. Esta seção mostra as ferramentas e
as práticas.

## Clarifications

### Session 2027-01-01

- Q: O limite de 140 palavras não comporta as frases. Qual é o novo? → A: No máximo 230 palavras na página e 120 na
  seção (RF-016).
- Q: O que acontece com a lista atual, com React e com SDD? → A: A nova seção substitui a lista, React sai, e SDD
  aparece no item "Spec Kit (SDD)" (RF-002 e RF-003).
- Q: O sistema de logística e o aplicativo de saúde, já citados em Competências, podem aparecer de novo? → A: Sim, com
  outra frase (RF-005).
- Diego reescreveu as frases de Entity Framework e Dapper, SQL Server e Next.js, e aprovou as outras sem mudança. Na de
  Next.js, só a grafia de "Construo" e a vírgula foram corrigidas.

- Pedido de Diego, no plano: os cards ganham ilustração e se montam conforme a rolagem, na ida e na volta (RF-017 a
  RF-021).
- Q: Como conciliar o mosaico da referência com o destaque de C# e .NET? → A: O primeiro e o último cards são largos, e
  todos têm a mesma altura e o mesmo peso visual. O destaque de C# e .NET vem de abrir a seção em um card largo, com os
  dois símbolos, e não de nome maior ou cor própria (RF-009).

## Cenários de Usuário e Testes *(obrigatório)*

### História de Usuário 1 - Entender onde Diego aplica cada tecnologia (Prioridade: P1)

Como recrutador da área de tecnologia, quero ler em uma frase curta onde Diego aplica cada tecnologia, para
avaliar se a experiência dele serve para a vaga.

**Motivo da prioridade**: é o objetivo da mudança. Os nomes sozinhos já estão na página.

**Teste independente**: abrir a seção e comparar cada nome e frase com o RF-003.

**Cenários de aceitação**:

1. **Dado** que o recrutador terminou Competências, **quando** continua a rolar, **então** encontra a seção de
   tecnologias logo em seguida, em fundo escuro.
2. **Dado** que o recrutador lê um item, **quando** termina a frase, **então** sabe em que prática Diego aplica
   aquela tecnologia.
3. **Dado** que o recrutador já leu Competências, **quando** lê esta seção, **então** não encontra nenhuma frase
   repetida.

---

### História de Usuário 2 - Encontrar rapidamente uma tecnologia (Prioridade: P2)

Como recrutador com uma vaga em mãos, quero localizar uma tecnologia só passando os olhos, para saber logo se
Diego a usa.

**Motivo da prioridade**: acelera a triagem, mas depende de o conteúdo existir.

**Teste independente**: escolher uma tecnologia do RF-003 e localizá-la lendo só os nomes, sem ler as frases.

**Cenários de aceitação**:

1. **Dado** que o recrutador procura uma tecnologia, **quando** passa os olhos pela seção, **então** distingue os
   nomes das frases.
2. **Dado** que o recrutador chega à seção, **quando** olha para ela pela primeira vez, **então** percebe C# e .NET
   antes das outras tecnologias.

---

### História de Usuário 3 - Ler tudo em qualquer tela e sem animações (Prioridade: P2)

Como recrutador que usa celular, texto ampliado, leitor de tela ou movimento reduzido, quero ler o mesmo conteúdo,
para avaliar o perfil onde eu estiver.

**Motivo da prioridade**: o conteúdo não cumpre o objetivo se parte das pessoas não conseguir ler.

**Teste independente**: ler a seção em 360px de largura, com texto em 200%, com leitor de tela, com movimento
reduzido e sem JavaScript.

**Cenários de aceitação**:

1. **Dado** uma tela de 360px de largura, **quando** o recrutador percorre a seção, **então** lê todos os itens sem
   rolagem horizontal e sem texto cortado.
2. **Dado** que o sistema pede menos movimento ou que o JavaScript não funciona, **quando** a seção aparece,
   **então** todo o conteúdo está visível e parado.
3. **Dado** que o recrutador usa um leitor de tela, **quando** percorre a seção, **então** ouve o título dela e, em
   cada item, o nome seguido da frase.

---

### História de Usuário 4 - Ver os cards se montarem ao rolar (Prioridade: P3)

Como recrutador, quero ver cada card se montar enquanto rolo a página, para perceber rapidamente do que ele trata.

**Motivo da prioridade**: reforça o conteúdo, mas a seção já cumpre o objetivo sem ilustração e sem movimento.

**Teste independente**: rolar a seção devagar para baixo e para cima, no computador e no celular.

**Cenários de aceitação**:

1. **Dado** que o recrutador rola para baixo, **quando** um card entra na tela, **então** as peças se encaixam conforme
   a rolagem, e o card está completo quando aparece inteiro.
2. **Dado** que um card está se montando, **quando** o recrutador para de rolar, **então** o movimento para. **Quando**
   ele rola de volta, **então** o movimento volta pelo mesmo caminho.
3. **Dado** que o recrutador usa mouse, toque ou teclado, **quando** passa pela seção, **então** a página anda na
   velocidade de sempre, sem prender.

### Casos de Borda

- **Texto ampliado em 200%**: os itens crescem, sem corte nem sobreposição.
- **Nomes longos, como "Entity Framework e Dapper"**: quebram de linha sem sair do item.
- **Frases de tamanhos diferentes**: nenhum item parece incompleto ou sobrando.
- **Ilustrações ou ícones não aparecem**: a seção continua completa, pois os nomes estão em texto.
- **JavaScript desligado ou com falha**: os dez cards aparecem completos e parados.
- **Página recarregada no meio da seção**: o conteúdo aparece desde o início, e os cards inteiros na tela não saem do
  lugar.
- **Tela muito alta ou salto para o fim da página**: todo card inteiro na tela está completo.
- **Texto ainda não aprovado por Diego**: a mudança não é publicada.

## Requisitos *(obrigatório)*

### Requisitos Funcionais

**Conteúdo**

- **RF-001**: A seção DEVE vir logo depois de Competências e manter o título já aprovado, "Tecnologias e práticas
  que aplico".
- **RF-002**: A seção DEVE substituir por completo a lista atual de 12 nomes. React NÃO DEVE aparecer nela.
- **RF-003**: A seção DEVE apresentar estes itens, com C# e .NET em primeiro lugar. As frases foram
  aprovadas por Diego em 2027-01-01:

  | # | Tecnologia | Uso informado por Diego | Frase aprovada |
  |---|------------|-------------------------|----------------|
  | 1 | C#, .NET e ASP.NET | Desenvolvimento de APIs | São a base das APIs que desenvolvo. |
  | 2 | Entity Framework e Dapper | Acesso a dados no dia a dia | Fazem a conexão a dados no meu dia a dia. |
  | 3 | SQL Server | Leitura de dados no dia a dia | É onde eu visualizo os dados no dia a dia. |
  | 4 | Azure | Pipelines, CI/CD, Functions, App Services e hospedagem | Configuro pipelines de CI/CD, Functions, App Services e hospedagem. |
  | 5 | Angular | Sistema de logística e projetos particulares | Usei em um sistema de logística e em projetos particulares. |
  | 6 | TypeScript | Criação de telas robustas e seguras | Crio telas robustas e seguras. |
  | 7 | JavaScript | Mesmo uso do TypeScript | Também uso na criação de telas robustas e seguras. |
  | 8 | Flutter | Aplicativo da área de saúde | Uso em um aplicativo da área de saúde. |
  | 9 | Next.js | Projetos particulares, inclusive este portfólio | Construo meus projetos particulares, inclusive esse. |
  | 10 | Spec Kit (SDD) | Criação de sistemas completos e escaláveis com IA | Crio sistemas completos e escaláveis com IA. |

- **RF-004**: Cada item DEVE ter uma única frase, de até 12 palavras, que diga onde ou em que prática Diego aplica a
  tecnologia.
- **RF-005**: Nenhuma frase DEVE repetir um texto de Competências. O mesmo trabalho PODE ser citado de novo, com outra
  frase, como o sistema de logística e o aplicativo de saúde.
- **RF-006**: Os textos NÃO DEVEM conter experiência, tempo de uso, nível ou porcentagem que Diego não tenha
  informado.
- **RF-007**: Os textos NÃO DEVEM citar clientes, empresas, nomes de produtos ou dados internos.
- **RF-008**: Diego DEVE aprovar todos os textos antes da publicação. Qualquer mudança exige nova aprovação.

**Apresentação**

- **RF-009**: C# e .NET DEVEM ter o maior destaque entre as tecnologias da seção: o card deles DEVE abrir a seção, ser
  largo no computador e no tablet e mostrar os dois símbolos. Todos os cards DEVEM ter o mesmo peso visual, com nomes do
  mesmo tamanho, e a mesma altura na mesma linha. Nenhum nome DEVE competir com o de Diego no topo.
- **RF-010**: Os nomes DEVEM se distinguir das frases, para serem encontrados sem a leitura delas. Essa distinção
  NÃO DEVE depender só de cor.
- **RF-011**: A seção DEVE ter o fundo escuro que a página já usa. A passagem gradual a partir de Competências NÃO
  DEVE mudar.
- **RF-012**: Os itens DEVEM ser só informativos. NÃO DEVEM parecer clicáveis nem esconder texto que dependa de
  clique, toque ou passagem do mouse.

**Acessibilidade e celular**

- **RF-013**: A seção DEVE seguir o WCAG 2.2 nível AA e ser lida por leitores de tela na ordem visual.
- **RF-014**: A seção DEVE funcionar a partir de 360px de largura, sem rolagem horizontal.
- **RF-015**: Todo o conteúdo DEVE vir pronto na página. Com movimento reduzido, ou com o JavaScript desligado ou com
  falha, DEVE aparecer completo e parado.

**Tamanho do texto**

- **RF-016**: A seção DEVE ter no máximo 120 palavras visíveis, e a página inteira, no máximo 230. Este limite
  substitui o de 140 palavras da página.

**Ilustrações**

- **RF-017**: Cada card DEVE ter uma ilustração decorativa: ignorada por leitores de tela, fora do teclado, sem
  informação que só exista nela e fora do limite de palavras, como já diz o CS-001 da 001.
- **RF-018**: As ilustrações DEVEM usar só dados fictícios, ser criadas para este site e aprovadas por Diego. NÃO DEVEM
  copiar a referência nem parecer telas de sistemas reais. Só os símbolos das tecnologias que já estão no topo PODEM
  aparecer.

**Movimento**

- **RF-019**: Os cards DEVEM se montar acompanhando a rolagem para baixo e voltar pelo mesmo caminho na rolagem para
  cima. Sem rolagem, NÃO DEVE haver movimento. A rolagem NÃO DEVE ser presa nem alterada.
- **RF-020**: Todo card inteiro na tela DEVE estar completo. Nome e frase DEVEM ficar legíveis durante todo o movimento,
  sem transparência, corte, sobreposição ou mudança de tamanho.
- **RF-021**: No celular, o movimento DEVE ser mais simples que no computador.

### Requisitos de Outras Specs que Mudam

| Item | Hoje | Com esta feature |
|------|------|------------------|
| CS-001 e teste da História 1 da 001, RF-013 e CS-001 da 002 | No máximo 140 palavras na página, lidas em cerca de 42 segundos | No máximo 230 palavras na página, lidas em cerca de 69 segundos (RF-016) |
| RF-004 da 001 | 12 itens, com React e Spec-Driven Development (SDD) | Os dez itens do RF-003. React sai, e SDD aparece em "Spec Kit (SDD)" |
| RF-005 da 001 | Lista só de nomes | Cada item ganha uma frase. O título continua |
| "TypeScript repetido", nas ambiguidades resolvidas da 001 | A página mostra "JavaScript/TypeScript" em um item só | TypeScript e JavaScript são dois itens, cada um com a sua frase (RF-003) |
| Entidade "Tecnologia ou prática profissional" da 001 | Só o nome | Nome e frase de uso |
| "Não mudam" e "Fora do Escopo" da 002 | A lista de tecnologias não muda | Valia para a 002. A lista é substituída |

**Por que 230**: a página tem hoje 131 palavras e passa a ter 214, das quais 105 são da seção. O limite deixa uma folga
pequena para ajustes e ainda impede descrições longas.

**Não mudam**: o topo, com seus ícones, os textos e o visual de Competências, os links de contato e a descrição para a
busca. O limite de 100 palavras de Competências e o de 60 para o essencial também continuam.

### Fora do Escopo

- Projetos, contato e rodapé.
- Mudanças no topo e em Competências.
- Campo de busca ou filtro de tecnologias.

### Entidades Principais

- **Tecnologia aplicada**: nome de uma tecnologia, ou de um grupo usado junto, e frase de uso.
- **Ilustração**: desenho decorativo de um card, formado por peças que se montam. Não faz parte do conteúdo lido.

## Critérios de Sucesso *(obrigatório)*

### Resultados Mensuráveis

- **CS-001**: 100% das tecnologias da seção têm uma frase que informa onde ou em que prática são aplicadas.
- **CS-002**: Uma pessoa que não conhece a página localiza qualquer tecnologia da seção em até 10 segundos.
- **CS-003**: Nenhuma frase da seção é igual a um texto de Competências.
- **CS-004**: 100% dos textos têm a aprovação de Diego registrada antes da publicação.
- **CS-005**: Em 360px de largura e com texto em 200%, todos os itens são lidos por completo, sem rolagem horizontal.
- **CS-006**: Com movimento reduzido, ou com o JavaScript desligado ou com falha, 100% do conteúdo está visível, completo
  e parado.
- **CS-007**: A seção não apresenta nenhuma violação conhecida do WCAG 2.2 nível AA, em verificação automática e manual.
- **CS-008**: A página continua com nota 90 ou mais em desempenho para celular.
- **CS-009**: A página respeita o limite de palavras do RF-016: até 230 na página e 120 na seção.
- **CS-010**: Ao voltar a um mesmo ponto da rolagem, cada card e cada peça está na mesma posição de antes.
- **CS-011**: 100% dos cards inteiros na tela estão completos, no computador e no celular.

## Pontos a Observar

1. **Next.js**: um dos usos é este site. Ele já faz parte do RF-004 da 001, então não contraria a regra de não listar
   itens só por terem sido usados no site.
2. **SQL Server**: aqui o uso é visualizar dados no dia a dia. Competências diz que Diego já criou tabelas,
   procedures e consultas. Os dois textos se completam.
3. **Entity Framework**: Diego aprovou o nome sem "Core". Competências continua com "Entity Framework Core".
4. **Ícones do topo**: os dez continuam ligados a tecnologias desta seção, então a saída de React não muda o topo.

## Premissas

- O público principal são recrutadores da área de tecnologia, que podem não ter formação técnica.
- Encontrar rapidamente significa passar os olhos pelos nomes. Com dez itens, busca e filtro não são necessários.
- Tecnologias que Diego informou juntas ficam no mesmo item.
- Palavra é cada trecho separado por espaço, e a leitura é de cerca de 200 palavras por minuto, como na 001.
- Até a implementação, os documentos da 001 e da 002 continuam descrevendo a lista atual. Eles são atualizados junto
  com a mudança.
