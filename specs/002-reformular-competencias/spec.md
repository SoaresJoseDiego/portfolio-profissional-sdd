# Especificação da Funcionalidade: Reformular a Seção Competências

**Identificador**: `002-reformular-competencias`

**Criada em**: 2027-01-01

**Status**: Rascunho

**Entrada**: pedido de Diego Soares para reformular a seção Competências, o primeiro bloco depois do topo
(hero), em substituição à seção atual da [feature 001](../001-apresentacao-profissional/spec.md).

> **Nota de 2027-01-01**: a [feature 003](../003-tecnologias-aplicadas/spec.md) substituiu a lista de tecnologias por dez cards e mudou o
> limite da página para 230 palavras. A entrada única de Tecnologias também saiu. Onde este documento diz que a lista não muda, vale só para
> esta feature.

## Contexto e Objetivo

Hoje a seção lista cinco frases no infinitivo, como "Desenvolver APIs REST com ASP.NET Core.". Elas dizem o
que Diego sabe fazer, mas não mostram que ele faz.

A nova seção apresenta cards com um título e um texto breve, em primeira pessoa, sobre como ele usa cada
ferramenta na prática. Em uma leitura rápida, o recrutador DEVE entender o que Diego faz e com quais
ferramentas.

## Clarifications

### Session 2027-01-01

- Q: O sistema de gestão de logística foi desenvolvido com quais ferramentas? → A: Angular 17+, Java, MySQL
  e Docker. Next.js não foi usado nele.
- Q: Como fica o card, se só Angular é front-end? → A: O título muda de "Front-end" para "Full stack", e o
  texto cita as quatro ferramentas (RF-002).
- Q: Java, MySQL e Docker entram na lista "Tecnologias e práticas que aplico"? → A: Não. A lista da feature
  001 não muda. Diego não trabalha com Java hoje e só usa Docker por causa do Azure.
- Correção de Diego no card "Nuvem": ele trabalha com Azure hoje, então o texto passa de "Já trabalhei" para
  "Trabalho".
- Diego aprovou os demais textos do RF-002 e os limites do RF-013.
- Pedido de Diego, antes do plano: fundo branco com transição suave a partir do topo, seis cards com ilustração,
  montagem que acompanha a rolagem e versão mais simples no celular. Ver RF-014 a RF-024. O RF-008, o RF-009 e o
  RF-011 foram ajustados.
- A imagem enviada por Diego serve só como exemplo de organização: ilustração em cima, título e texto embaixo, e
  alguns cards com cor suave. Textos, imagens e marcas dela não são usados.
- Q: A animação pode depender de JavaScript? → A: Sim, só ela. O conteúdo vem pronto na página e continua visível e
  montado se o JavaScript falhar (RF-024 e RF-025).
- Q: Como fica a passagem para Tecnologias? → A: As seções alternam entre preto e branco: topo preto, Competências
  branca e Tecnologias preta, com transição suave. As próximas seções serão decididas quando forem criadas (RF-016).
- Q: Quantos cards por linha no tablet? → A: Dois (RF-009).
- Q: As ideias das seis ilustrações estão aprovadas? → A: Sim, com dados fictícios e sem parecer telas de sistemas
  reais (RF-019).
- Q: O site é publicado antes desta seção? → A: Não, só depois dela.
- Q: E se o desempenho ficar abaixo de 90 no card piloto? → A: O trabalho para, e Diego é avisado antes de continuar.
- Q: Diego pode aceitar uma nota abaixo de 90? → A: Não. Ele escolhe como recuperar a nota, e a feature só fecha com 90
  ou mais (CS-007).

## Cenários de Usuário e Testes *(obrigatório)*

### História de Usuário 1 - Entender o que Diego faz e com quais ferramentas (Prioridade: P1)

Como recrutador da área de tecnologia, quero ver como Diego usa cada ferramenta na prática, para
perceber que ele tem experiência real e decidir se o perfil atende à vaga.

**Motivo da prioridade**: é o objetivo da mudança. Uma lista de nomes não mostra experiência.

**Teste independente**: abrir a página, ir à seção Competências e comparar os seis títulos e textos com o
RF-002. Lendo só os títulos e as ferramentas em destaque, conferir que cada área aparece ligada às suas
ferramentas.

**Cenários de aceitação**:

1. **Dado** que o recrutador passou do topo, **quando** chega ao primeiro bloco, **então** encontra a seção
   "Competências" com os seis cards do RF-002, na ordem definida.
2. **Dado** que o recrutador lê um card, **quando** termina o texto, **então** sabe o que Diego faz ou já fez
   naquela área e com quais ferramentas.
3. **Dado** que o recrutador só passa os olhos pela seção, **quando** vê os cards, **então** distingue os
   títulos e os nomes das ferramentas do restante do texto.
4. **Dado** que o recrutador compara os textos, **quando** um trabalho é do dia a dia ou já foi feito antes,
   **então** o texto deixa essa diferença clara.

---

### História de Usuário 2 - Ler os cards em qualquer tela ou com tecnologia assistiva (Prioridade: P2)

Como recrutador que usa o celular, texto ampliado ou leitor de tela, quero ler os mesmos cards sem
esforço, para avaliar o perfil onde eu estiver.

**Motivo da prioridade**: o conteúdo precisa existir antes, mas não cumpre o objetivo se parte das pessoas não
conseguir ler.

**Teste independente**: abrir a seção em 360px de largura, com texto em 200% e com leitor de tela, e
confirmar que os seis cards são lidos por completo e em ordem.

**Cenários de aceitação**:

1. **Dado** que o recrutador usa uma tela de 360px de largura, **quando** percorre a seção, **então** lê todos
   os cards sem rolagem horizontal e sem texto cortado.
2. **Dado** que o recrutador usa um leitor de tela, **quando** percorre a seção, **então** ouve o título da
   seção e, em cada card, o título seguido do texto.
3. **Dado** que o recrutador saiu do topo escuro, **quando** chega à seção de fundo branco, **então** a mudança de
   cor é gradual, e ele reconhece a mesma tipografia e o mesmo estilo de formas.

---

### História de Usuário 3 - Ver as competências se montarem ao rolar (Prioridade: P3)

Como recrutador, quero ver cada competência representada por uma ilustração que se monta enquanto rolo a página,
para perceber rapidamente do que trata cada card.

**Motivo da prioridade**: reforça o conteúdo, mas a seção já cumpre o objetivo sem ilustração e sem movimento.

**Teste independente**: rolar a seção devagar para baixo e para cima, no computador e no celular, e repetir com
movimento reduzido e sem JavaScript.

**Cenários de aceitação**:

1. **Dado** que o recrutador rola para baixo, **quando** um card entra na tela, **então** o card e as peças da
   ilustração se montam conforme a rolagem avança.
2. **Dado** que um card está se montando, **quando** o recrutador para de rolar, **então** o movimento também para.
   **Quando** ele rola de volta, **então** o movimento volta pelo mesmo caminho.
3. **Dado** que um card está no meio do movimento, **quando** o recrutador lê o título ou o texto, **então** eles
   estão inteiros e legíveis.
4. **Dado** que o recrutador rola com mouse, toque ou teclado, **quando** passa pela seção, **então** a página
   anda na velocidade de sempre, sem prender.
5. **Dado** que o sistema pede menos movimento, ou que o JavaScript está desligado ou falhou, **quando** a seção aparece, **então** os
   cards e as ilustrações já estão montados e parados.

### Casos de Borda

- **Texto ampliado em 200%**: os cards crescem, e nenhum título ou texto é cortado ou sobreposto.
- **Textos de tamanhos diferentes**: os cards continuam alinhados, sem que um pareça sobrar ou incompleto.
- **Nomes longos, como "Entity Framework Core"**: quebram de linha sem sair do card.
- **Ilustrações não aparecem**: a seção continua completa, pois elas são decorativas.
- **JavaScript desligado ou com falha**: os seis cards e as ilustrações aparecem montados e parados.
- **Movimento reduzido**: nada se move na seção, mesmo que a preferência mude com a página aberta.
- **Página recarregada no meio da seção**: o conteúdo aparece desde o início, e os cards inteiros na tela não saem do
  lugar.
- **Salto direto para o meio ou o fim da página**: os cards que já entraram por completo na tela aparecem montados.
- **Tela muito alta**: nenhum card fica sem terminar de se montar por falta de página para rolar.
- **Texto ainda não aprovado por Diego**: a mudança não é publicada.

## Requisitos *(obrigatório)*

### Requisitos Funcionais

**Conteúdo**

- **RF-001**: A seção DEVE ter o título "Competências", ser o primeiro bloco depois do topo e substituir
  por completo a seção atual.
- **RF-002**: A seção DEVE apresentar estes seis cards, nesta ordem e com estes textos:

  | # | Título | Texto |
  |---|--------|-------|
  | 1 | APIs | Crio APIs REST com ASP.NET Core no dia a dia. |
  | 2 | Banco de dados | Já criei tabelas, procedures e consultas em SQL Server. |
  | 3 | Acesso a dados | Uso Entity Framework Core e Dapper todos os dias para criar e manter consultas e melhorar o desempenho delas. |
  | 4 | Full stack | Desenvolvi um sistema de gestão de logística com Angular 17+, Java, MySQL e Docker. |
  | 5 | Mobile | Crio funcionalidades em Flutter no dia a dia, para um aplicativo de saúde usado por médicos e pacientes. |
  | 6 | Nuvem | Trabalho com Azure App Service e Functions e criei CI/CD com testes unitários. |

- **RF-003**: Cada card DEVE ter um título e um único texto: uma frase de até 20 palavras, em primeira pessoa.
- **RF-004**: Os textos NÃO DEVEM conter experiência, número ou resultado que Diego não tenha informado.
- **RF-005**: Os textos NÃO DEVEM citar clientes, empresas, nomes de produtos ou dados internos.
- **RF-006**: Os textos do RF-002 DEVEM ser aprovados por Diego antes da publicação. Qualquer mudança
  neles exige nova aprovação.

**Apresentação**

- **RF-007**: O título DEVE ser o elemento de texto de maior destaque do card, e os nomes das ferramentas
  DEVEM se distinguir do restante do texto. Essa distinção NÃO DEVE depender só de cor.
- **RF-008**: A seção DEVE manter a tipografia e o estilo de formas do topo, com fundo branco e cores que
  combinem com as dele, sem competir com o nome de Diego em destaque.
- **RF-009**: Os cards DEVEM ficar três por linha no computador, dois no tablet e um no celular. Em qualquer largura,
  DEVEM preencher linhas inteiras, sem que um pareça sobrar.
- **RF-010**: Os cards DEVEM ser só informativos. NÃO DEVEM parecer clicáveis nem esconder texto que
  dependa de clique, toque ou passagem do mouse.

**Acessibilidade e celular**

- **RF-011**: A seção DEVE seguir o WCAG 2.2 nível AA. O título da seção e os de cada card DEVEM ser
  reconhecidos como títulos por leitores de tela. O contraste DEVE ser conferido sobre o branco e sobre cada cor
  de card.
- **RF-012**: A seção DEVE funcionar a partir de 360px de largura, sem rolagem horizontal.

**Tamanho do texto**

- **RF-013**: A seção DEVE ter no máximo 100 palavras visíveis, e a página inteira, no máximo 230. O
  limite da página era 140 e mudou na [feature 003](../003-tecnologias-aplicadas/spec.md). Os dois substituem o de 100 palavras da feature 001. Os textos dentro das ilustrações não entram na conta
  (RF-018).

**Fundo e cores**

- **RF-014**: A seção DEVE ter fundo branco. A passagem do topo escuro para o branco DEVE ser gradual, começar
  depois do topo e não ter texto sobre ela. O topo NÃO DEVE mudar.
- **RF-015**: Alguns cards DEVEM ter uma cor suave, e os outros, um tom neutro. A cor NÃO DEVE ser a única forma de
  passar uma informação.
- **RF-016**: As seções DEVEM alternar entre fundo preto e branco: topo preto, Competências branca e Tecnologias
  preta. "Preto" é o fundo escuro que a página já usa. A passagem de Competências para Tecnologias DEVE ser gradual,
  sem texto sobre ela, e NÃO DEVE mudar o conteúdo nem o visual da lista.

**Ilustrações**

- **RF-017**: Cada card DEVE ter uma ilustração simples da competência em uso, além do título e do texto do RF-002.
- **RF-018**: As ilustrações DEVEM ser decorativas: ignoradas por leitores de tela, fora da navegação por teclado,
  fora do limite de palavras e sem informação que só exista nelas.
- **RF-019**: As ilustrações DEVEM usar só dados fictícios, em português quando houver palavras comuns. NÃO DEVEM
  mostrar marcas, clientes, pessoas, dados de saúde, nem número que pareça um resultado de Diego. Também NÃO DEVEM
  parecer telas de sistemas reais.
- **RF-020**: As ilustrações DEVEM ser criadas para este site e aprovadas por Diego antes da publicação. NÃO DEVEM
  copiar textos, imagens ou marcas da referência.

**Movimento**

- **RF-021**: Os cards e as peças das ilustrações DEVEM se montar acompanhando a rolagem para baixo e voltar pelo
  mesmo caminho na rolagem para cima. Sem rolagem, NÃO DEVE haver movimento na seção.
- **RF-022**: A seção NÃO DEVE prender a rolagem nem mudar sua velocidade.
- **RF-023**: Os títulos e textos DEVEM ficar legíveis durante todo o movimento: sem transparência, corte,
  sobreposição, giro ou mudança de tamanho.
- **RF-024**: Com movimento reduzido, ou com o JavaScript desligado ou com falha, tudo DEVE aparecer montado e parado.
  No celular, o movimento DEVE ser mais simples que no computador.
- **RF-025**: Títulos, textos e ilustrações DEVEM vir prontos na página, sem depender de JavaScript para aparecer. Só a
  animação PODE depender dele.

### Requisitos da Feature 001 que Mudam

| Item da 001 | Hoje | Com esta feature |
|-------------|------|------------------|
| RF-003 | Cinco competências em frases no infinitivo | Substituído pelos seis cards do RF-002. A regra de não sobrar cartão continua no RF-009 |
| RF-006 | Uma frase de até 20 palavras por competência | O limite continua. Entram o título do card e a primeira pessoa (RF-003) |
| CS-001 | No máximo 100 palavras na página, lidas em cerca de 30 segundos | No máximo 140 palavras na página, lidas em cerca de 42 segundos (RF-013) |
| Objetivo dos 30 segundos | Verificado pela leitura da página inteira | Continua, mas vale para o essencial: topo, títulos e ferramentas em destaque. Ver CS-002 |
| História 1, teste independente e cenário 2 | Citam 100 palavras e cinco competências | Passam a citar 140 palavras e seis cards |
| Entidade "Competência profissional" | Uma frase curta | Título e texto breve |
| CS-001, o que conta como texto visível | Todo texto que aparece na página | Os textos decorativos das ilustrações não contam (RF-018) |
| Direção visual B, escura, escolhida no plano da 001 em 2026-12-31 | Página inteira escura | Topo e Tecnologias continuam escuros. Competências fica branca (RF-014) |
| Ícones dos cartões, no plano da 001 | Um ícone de linha por competência | Uma ilustração por card (RF-017) |
| Entrada do bloco Competências, no contrato da 001 | Acontece uma vez, sozinha | Acompanha a rolagem, na ida e na volta (RF-021) |

**Não mudam**: o topo (RF-017 a RF-030 da 001), a lista de tecnologias (RF-004 e RF-005 da 001), a descrição para
a busca (RF-013 da 001), os links de contato e os demais requisitos da 001.

**Por que 140**: a página tem hoje 90 palavras e passa a ter 131, das quais 95 são da seção.
O limite de 140 deixa uma folga pequena para ajustes e ainda impede descrições longas.

### Fora do Escopo

- Mudanças no topo ou na lista "Tecnologias e práticas que aplico".
- Páginas de projetos, estudos de caso ou detalhes dos sistemas citados.
- Níveis de domínio, notas, barras de progresso ou anos de experiência.

### Entidades Principais

- **Card de competência**: título da área, texto breve e ferramentas citadas no texto. São os seis do RF-002.
- **Ilustração**: desenho decorativo de um card, formado por peças que se montam. Não faz parte do conteúdo lido.

## Critérios de Sucesso *(obrigatório)*

### Resultados Mensuráveis

- **CS-001**: A seção tem no máximo 100 palavras visíveis, lidas em cerca de 30 segundos, e a página inteira
  tem no máximo 230, limite da feature 003.
- **CS-002**: O topo, os títulos dos cards e as ferramentas em destaque somam no máximo 60 palavras, o que
  permite uma leitura rápida em menos de 20 segundos.
- **CS-003**: 100% dos cards informam uma ação de Diego e pelo menos uma ferramenta.
- **CS-004**: 100% dos textos têm a aprovação de Diego registrada antes da publicação.
- **CS-005**: A seção não apresenta nenhuma violação conhecida do WCAG 2.2 nível AA, em verificação
  automática e manual.
- **CS-006**: Em 360px de largura e com texto em 200%, os seis cards são lidos por completo, sem rolagem
  horizontal.
- **CS-007**: A página continua com nota 90 ou mais em desempenho para celular, medida já com o primeiro card pronto.
  Abaixo disso, o trabalho para, e Diego escolhe como recuperar a nota. A feature NÃO DEVE ser concluída sem atingir 90.
- **CS-008**: Em qualquer ponto da rolagem, 100% dos títulos e textos da seção estão sem transparência, inteiros e
  sem nada por cima.
- **CS-009**: Com movimento reduzido, ou com o JavaScript desligado ou com falha, nenhum card ou peça sai da posição final.
- **CS-010**: Ao voltar a um mesmo ponto da rolagem, cada card e cada peça está na mesma posição de antes.
- **CS-011**: Todo card que entrou por completo na tela está montado, no computador e no celular.

## Pontos a Observar

1. **Next.js**: aparece no topo, na lista de tecnologias e na descrição para a busca, mas deixa de ter um
   exemplo de uso nas Competências.
2. **Java, MySQL e Docker**: aparecem só no card "Full stack", por decisão de Diego: ele não trabalha com
   Java hoje e só usa Docker por causa do Azure. O card conta um trabalho já feito, e a lista mostra o que ele
   aplica.
3. **Ilustrações e verdade do conteúdo**: uma ilustração com número ou tela pode parecer um trabalho real. Por
   isso o RF-019 limita o que ela mostra, e o RF-020 exige a aprovação de Diego.
4. **Cards que não são clicáveis**: a ilustração de uma tela não pode parecer um botão (RF-010).

## Premissas

- O público principal são recrutadores da área de tecnologia, que podem não ter formação técnica.
- Palavra é cada trecho separado por espaço, e a leitura é de cerca de 200 palavras por minuto, como na 001.
- O destaque dos nomes das ferramentas (RF-007) foi proposto para atender à leitura rápida pedida por Diego.
- O site só é publicado depois desta seção. As tarefas de publicação continuam na feature 001.
- Tablet é a tela de 768 a 1023px de largura. Abaixo disso é celular, e acima, computador.
- Até a implementação, os documentos da 001 continuam descrevendo a seção atual. Eles são atualizados
  junto com a mudança, conforme a tabela acima.
