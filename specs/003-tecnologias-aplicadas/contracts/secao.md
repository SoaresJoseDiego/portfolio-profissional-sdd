# Contrato da Seção Tecnologias

O que a seção garante a visitantes e leitores de tela. Ao fim da feature, substitui as partes sobre Tecnologias do
[contrato da página](../../001-apresentacao-profissional/contracts/pagina.md).

## Estrutura

| Ordem | Elemento | Garantia | Requisito |
|-------|----------|----------|-----------|
| 1 | Região "Tecnologias e práticas que aplico" | Logo depois de Competências, com título de nível 2 | RF-001 |
| 2 | Lista | 10 itens, na ordem do RF-003 | RF-003 |
| 3 | Item | Título de nível 3 seguido de uma frase | RF-004, RF-013 |

- O leitor de tela ouve só títulos e frases.
- Não há links, botões nem nada que receba foco (RF-012).

## Tela

- 1 coluna até 767px, 2 de 768 a 1023px e 3 a partir de 1024px. O primeiro e o último cards ocupam duas colunas quando há
  espaço. Não sobra lugar vazio.
- Nomes do mesmo tamanho, menores que o nome de Diego, e cards da mesma linha com a mesma altura.
- C#, .NET e ASP.NET abre a seção e é o único com dois símbolos (RF-009).
- Fundo escuro. A passagem a partir de Competências não muda (RF-011).
- Sem rolagem horizontal a partir de 360px. Nada cortado com o texto em 200%.
- Contraste de texto de 4,5:1 ou mais.
- No máximo 120 palavras na seção e 230 na página, sem contar as ilustrações (RF-016).

## Movimento

- A posição depende só da rolagem: mesmo ponto, mesma posição, na descida e na subida.
- Todo card inteiro na tela está montado (RF-020).
- Nomes e frases ficam legíveis durante todo o movimento.
- A rolagem não é presa nem alterada.
- No celular e no tablet, só o card e uma peça se movem.
- Com movimento reduzido, ou com o JavaScript desligado ou com falha, tudo está montado e parado.

## Competências

O conteúdo, o visual e o movimento de Competências não mudam.
