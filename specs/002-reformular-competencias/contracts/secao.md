# Contrato da Seção Competências

O que a seção garante a visitantes e leitores de tela. Ao fim da feature, substitui as partes sobre Competências do
[contrato da página](../../001-apresentacao-profissional/contracts/pagina.md).

## Estrutura

| Ordem | Elemento | Garantia | Requisito |
|-------|----------|----------|-----------|
| 1 | Região "Competências" | Primeiro bloco depois do topo, com título de nível 2 | RF-001, RF-011 |
| 2 | Lista | 6 itens, na ordem do RF-002 | RF-002 |
| 3 | Item | Título de nível 3 seguido de um texto | RF-003, RF-011 |

- O leitor de tela ouve só títulos e textos. As ilustrações têm `aria-hidden` (RF-018).
- A seção não tem links, botões nem nada que receba foco (RF-010). A ordem da tecla Tab não muda.

## Tela

- 1 card por linha até 767px, 2 de 768 a 1023px e 3 a partir de 1024px (RF-009).
- Sem rolagem horizontal a partir de 360px. Nada cortado ou sobreposto com o texto em 200%.
- Fundo branco entre duas seções pretas, o topo e Tecnologias, com passagem gradual nas duas pontas. Nenhum texto fica
  sobre o degradê (RF-014, RF-016).
- Contraste de texto de 4,5:1 ou mais.
- No máximo 100 palavras na seção e 230 na página, sem contar as ilustrações (RF-013). O limite da página vem da
  [feature 003](../../003-tecnologias-aplicadas/spec.md), que também substituiu a lista de tecnologias e tirou `entrada.tsx`.

## Movimento

- A posição de cards e peças depende só da rolagem: mesmo ponto, mesma posição (CS-010).
- Todo card inteiro na tela está montado (CS-011).
- Títulos e textos nunca ficam transparentes, cortados, cobertos, girados ou com outro tamanho (CS-008).
- A rolagem não é presa nem alterada (RF-022).
- No celular e em tablets, só o card e uma peça se movem.
- Com movimento reduzido, tudo está montado e parado (CS-009).
- Títulos, textos e ilustrações já vêm montados no HTML. Com o JavaScript desligado ou com falha, continuam visíveis e
  parados (RF-025).
