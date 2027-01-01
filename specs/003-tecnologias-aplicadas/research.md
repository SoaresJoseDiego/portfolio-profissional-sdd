# Pesquisa: Tecnologias e Onde São Aplicadas

**Data**: 2027-01-01 | **Plano**: [plan.md](./plan.md)

## 1. Movimento

**Decisão**: usar `CardQueSeMonta` e `Peca`, de `montagem.tsx`. Desde a decisão 4, a subida do card é uma
propriedade opcional, usada só em Tecnologias.

**Motivo**: já fazem o que Diego pediu, foram aprovados e têm testes. O intervalo termina com o card inteiro na tela, e o
HTML sai montado.

**Conferido no código**:

- `ordem` só é usada para calcular a coluna do atraso. Passar a coluna inicial do card resolve o caso dos cards largos.
- O item da lista não recebe classe. A largura pode ser definida pela lista, no primeiro e no último item.
- O teste atual exige que cada peça venha de um lado diferente. Como há quatro lados, o limite é de quatro peças.

**Alternativas**:

- **Nova propriedade para a classe do item**: recusada, por mexer em um arquivo compartilhado sem necessidade.
- **Copiar `montagem.tsx`**: recusada, por manter duas versões do mesmo efeito.
- **Manter `Entrada`**: recusada, porque acontece uma vez e deslocaria o card duas vezes.

## 2. Organização

**Decisão**: três colunas, com o primeiro e o último cards ocupando duas. No tablet, duas colunas, com os mesmos dois
ocupando a linha inteira.

**Motivo**: dez cards, com dois largos, ocupam 12 espaços. Isso fecha quatro linhas de três e seis linhas de duas, e segue o
mosaico da referência.

**Alternativas**:

- **Só o primeiro card largo, na linha inteira**: fecha no computador, mas no tablet ocupa 11 espaços e deixa um vazio.
- **Dez cards da mesma largura**: sobra um card no computador, e C# e .NET perdem destaque.
- **Nome maior e cor própria no primeiro card**: recusada por Diego em 2027-01-01. Todos os cards têm o mesmo peso, como na
  referência.

## 3. Ícones

**Decisão**: usar os arquivos de `public/icones` e a classe visual `bloco`, com uma lista curta de caminhos no arquivo das
ilustrações.

**Motivo**: os arquivos já são baixados no topo e têm origem e licença registradas. No celular, cinco deles não aparecem no
topo, e por isso são baixados só nesta seção, sob demanda. Os dez somam cerca de 30 KB.

**Alternativa**: tirar a lista de ícones de `cena.tsx` para um arquivo comum. Recusada, porque mexeria no topo para evitar a
repetição de dez caminhos.

**Sem ícone no topo**: ASP.NET usa o símbolo do .NET, que já está no mesmo card. Entity Framework e Dapper usam formas
próprias.

## 4. Medidas das ilustrações

**Decisão**: área com altura fixa por largura de tela e peças medidas pela altura dela.

**Motivo**: em Competências, a proporção é fixa e as peças acompanham a largura. Aqui, um card largo teria o dobro da altura
do vizinho, e os nomes ficariam desalinhados.

## 5. Desempenho

**Decisão**: medir três vezes antes, no piloto e no fim, e usar a nota do meio.

**Motivo**: a última nota do meio foi 99, mas uma comparação com seis cards deu de 78 a 100, com 93 no meio. A
variação foi atribuída ao computador em uso. Com 16 cards animados, a margem é menor.

**Alternativa**: `content-visibility`, para adiar o desenho do que está fora da tela. Recusada no início, porque muda a
altura estimada da página, da qual o movimento depende.

## 6. Cores

**Decisão**: manter as cores do tema escuro e criar só `#232D3F`, para os painéis.

**Motivo**: o menor contraste de texto é 6,05:1, calculado com a fórmula do WCAG.
