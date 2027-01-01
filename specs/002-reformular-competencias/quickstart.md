# Guia de Conferência: Seção Competências

Como verificar se a seção atende à [spec](./spec.md). Vale depois da implementação. Os requisitos da máquina são os
do [guia da 001](../001-apresentacao-profissional/quickstart.md#antes-de-começar).

## Conferência automática

| Comando | Resultado esperado |
|---------|--------------------|
| `npm run lint` | Nenhum erro |
| `npm run build` | Termina sem erro e atualiza a pasta `out` |
| `npm test` | Todos os testes passam, inclusive os do topo. Rode depois do build |

## Card piloto, na Etapa 2

**Primeiro, o desempenho**: 3 medições do Lighthouse para celular sobre `npx serve out`, em janela anônima. Se a nota do
meio ficar abaixo de 90, o trabalho para, e você recebe as notas e escolhe uma das
[opções](./plan.md#se-a-nota-ficar-abaixo-de-90) para recuperar. Com 90 ou mais, siga os passos abaixo.

Rode `npm run build` e depois `npx serve out`, para ver a mesma versão que foi medida e que será publicada. No computador,
abra o endereço local. No celular real, na mesma rede, abra o endereço de rede que o comando mostra.

1. Role devagar para baixo: o card APIs sobe, e as peças se encaixam. Pare no meio: tudo para.
2. Role para cima: o movimento volta pelo mesmo caminho.
3. Leia o título e o texto no meio do movimento: estão inteiros e legíveis.
4. Role rápido, com o mouse, o toque e a tecla Espaço: a página não prende nem muda de velocidade.
5. No celular, o movimento é menor, e só uma peça se move dentro da ilustração.
6. Veja as passagens: do topo preto para o branco e do branco para Tecnologias, preta.
7. Aprove ou peça ajustes, inclusive na escala das peças (0,95) e no atraso entre as colunas (10%). O atraso só
   aparece por completo com os seis cards. A resposta vai para a decisão 4 do [plano](./plan.md#decisões-de-diego).

## Conferência manual, com os seis cards

1. **Textos**: iguais aos do RF-002, com as ferramentas em destaque.
2. **Ilustrações**: dados fictícios, sem marcas, pessoas ou resultados. Nenhuma parece um botão nem a tela de um
   sistema real.
3. **Larguras**: 360, 768, 1024 e 1280px, com 1, 2, 3 e 3 cards por linha e sem rolagem para o lado.
4. **Texto em 200%**: nada cortado ou sobreposto nos títulos e textos.
5. **Leitor de tela**: com o Narrador, são lidos o título da seção e, em cada card, o título e o texto. As
   ilustrações não são lidas.
6. **Movimento reduzido**: ligue e desligue a preferência do Windows com a página aberta. Ligada, tudo fica montado
   e parado.
7. **Sem JavaScript**: desative nas ferramentas do Chrome e recarregue. Tudo aparece montado e parado. A falha
   do JavaScript é conferida pelo `npm test`.
8. **Outro navegador**: abra no Safari ou no Firefox, se tiver acesso. O movimento é o mesmo.
9. **Lighthouse para celular**: 3 medições sobre `npx serve out`, em janela anônima. A nota do meio é 90 ou mais.
   Se não for, pare e escolha uma das [opções](./plan.md#se-a-nota-ficar-abaixo-de-90). A feature não fecha sem atingir 90.
