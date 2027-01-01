# Contrato da Página

O que a página publicada garante a visitantes, leitores de tela e buscadores. Os textos exatos estão
em [data-model.md](../data-model.md).

## Endereço

A página responde em `/`, é pública e não pede cadastro.

## Estrutura

| Ordem | Elemento | Garantia | Requisito |
|-------|----------|----------|-----------|
| 1 | Topo | Um único título de nível 1, com o nome. A atuação vem logo depois | RF-001, RF-002 |
| 2 | Links de contato | LinkedIn e GitHub, nessa ordem, com o nome do canal em texto visível | RF-008 a RF-010 |
| 3 | Botão de pausa | Só existe quando há movimento. Mostra só o símbolo, com nome em português | RF-025 |
| 4 | Competências | Título de nível 2 e lista com 6 itens, cada um com título de nível 3 e um texto | RF-003, RF-006 |
| 5 | Tecnologias | Título de nível 2 e lista com 10 itens, cada um com título de nível 3 e uma frase. Não são clicáveis | RF-004, RF-005 |

O [contrato da seção Competências](../../002-reformular-competencias/contracts/secao.md) detalha o item 4, e o
[da seção Tecnologias](../../003-tecnologias-aplicadas/contracts/secao.md), o item 5.

O topo também tem ícones e um indicador de rolagem, e cada card de competência e de tecnologia, uma ilustração. Eles são decorativos e não fazem parte da estrutura
lida por leitores de tela (RF-024, RF-029).

## Ícones do topo

- Cada ícone mostra o símbolo da tecnologia, com forma e cores originais. O de Spec-Driven Development é o
  logo do Spec Kit (RF-018, RF-027).
- O efeito 3D fica no bloco, nunca no símbolo.
- Os símbolos vêm do próprio site, sem pedidos a outros endereços.
- Os cinco símbolos do celular são reconhecíveis sem ampliar a tela.
- Nada na página sugere parceria com as marcas ou apoio delas, e os símbolos não são links.
- Se um símbolo for removido, a sigla ocupa o mesmo bloco e as outras garantias continuam valendo.

## Metadados

- Idioma `pt-BR` (RF-007).
- Título e descrição com o nome e a atuação (RF-013).
- Nenhuma instrução que impeça a indexação (RF-012).

## Teclado e leitor de tela

- A tecla Tab passa pelo LinkedIn, pelo GitHub e pelo botão de pausa, quando ele existe. Enter abre os
  links. Enter ou Espaço acionam o botão.
- O nome do botão informa a próxima ação: "Pausar animação" ou "Retomar animação".
- O foco é sempre visível.
- O nome acessível de cada link contém o texto visível e identifica Diego.
- Ícones, ilustrações e fundos são decorativos e ignorados pelo leitor de tela.
- Os links abrem na mesma aba.

## Movimento e JavaScript

- Os ícones do topo entram uma vez, flutuam sem parar e, com mouse no computador, reagem a ele. Nome,
  atuação e links não se movem.
- Em Competências e em Tecnologias, cards e ilustrações se montam conforme a rolagem e voltam pelo mesmo caminho. Sem rolagem, nada se move.
- Depois da pausa, nada se move no topo até a pessoa retomar, mesmo que ela ligue e desligue o movimento
  reduzido (CS-010).
- Com movimento reduzido no sistema, nada se move e o botão de pausa não aparece (CS-009).
- Sem JavaScript, todo o conteúdo e os dois links aparecem e funcionam. Os ícones, o indicador e as
  ilustrações ficam parados, e o botão de pausa não aparece.

## Tela

- Sem rolagem horizontal a partir de 360px.
- O topo ocupa no mínimo a altura da tela e cresce se o conteúdo não couber (RF-028).
- Dez ícones a partir de 1024px de largura e cinco abaixo disso (RF-022).
- Nenhum ícone cobre o nome, a atuação, os links ou o botão, nem impede o clique neles (CS-008).
- Texto dos botões com contraste mínimo de 4,5:1 em todos os estados (RF-030).
- Nome, atuação, os dois links, o botão de pausa e o indicador visíveis sem rolar em 360 x 640px
  (CS-002, RF-025, RF-029).
- Os seis cards de competências e os dez de tecnologias preenchem linhas inteiras em qualquer largura, sem espaço vazio ao
  lado (RF-003).
- Topo e Tecnologias têm fundo escuro, e Competências, branco, com passagens de cor graduais e sem texto sobre elas.
- No máximo 230 palavras visíveis, sem contar as ilustrações (CS-001).
- Nada cortado ou sobreposto com o texto em 200%.
