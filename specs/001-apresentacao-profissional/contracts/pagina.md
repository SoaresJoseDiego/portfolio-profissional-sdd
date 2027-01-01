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
| 3 | Competências | Título de nível 2 e lista com 4 itens | RF-003, RF-006 |
| 4 | Tecnologias | Título de nível 2 e lista com 12 itens, que não são clicáveis | RF-004, RF-005 |

## Metadados

- Idioma `pt-BR` (RF-007).
- Título e descrição com o nome e a atuação (RF-013).
- Nenhuma instrução que impeça a indexação (RF-012).

## Teclado e leitor de tela

- A tecla Tab passa pelos dois links, na ordem visual, e Enter abre cada um.
- O foco é sempre visível.
- O nome acessível contém o texto visível e identifica Diego.
- Ícones e fundos são decorativos e ignorados pelo leitor de tela.
- Os links abrem na mesma aba.

## Movimento e JavaScript

- Só Competências e Tecnologias têm animação de entrada, uma vez. O topo não se move.
- Com movimento reduzido no sistema, nada se move.
- Sem JavaScript, todo o conteúdo e os dois links aparecem e funcionam.

## Tela

- Sem rolagem horizontal a partir de 360px.
- Nome, atuação e os dois links visíveis sem rolar em 360 x 640px (CS-002).
- No máximo 100 palavras visíveis (CS-001).
- Nada cortado ou sobreposto com o texto em 200%.
