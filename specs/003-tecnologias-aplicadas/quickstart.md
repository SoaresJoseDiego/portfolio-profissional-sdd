# Guia de Conferência: Seção Tecnologias

Como verificar se a seção atende à [spec](./spec.md) e ao [contrato](./contracts/secao.md). Vale depois da implementação. Os
requisitos da máquina são os do [guia da 001](../001-apresentacao-profissional/quickstart.md#antes-de-começar).

## Conferência automática

| Comando | Resultado esperado |
|---------|--------------------|
| `npm run lint` | Nenhum erro |
| `npm run build` | Termina sem erro e atualiza a pasta `out` |
| `npm test` | Todos os testes passam, inclusive os do topo e de Competências. Rode depois do build |

## Card piloto, na Etapa 2

**Primeiro, o desempenho**: 3 medições do Lighthouse para celular sobre `npx serve out`, em janela anônima e sem outros
programas pesados abertos. Se a nota do meio ficar abaixo de 90, o trabalho para, e você escolhe uma das
[opções](./plan.md#se-a-nota-ficar-abaixo-de-90).

Rode `npm run build` e depois `npx serve out`. No computador, abra o endereço local. No celular, na mesma rede Wi-Fi, abra o
endereço de rede que o comando mostra.

1. Role devagar até C#, .NET e ASP.NET: o card sobe, e as peças se encaixam. Pare no meio: tudo para.
2. Quando o card estiver inteiro na tela, ele está completo.
3. Role para cima: o movimento volta pelo mesmo caminho.
4. Leia o nome e a frase no meio do movimento: estão inteiros e legíveis.
5. Role rápido, com mouse, toque e tecla Espaço: a página não prende nem muda de velocidade.
6. Recarregue no meio da seção: o conteúdo aparece desde o início.
7. No celular, o movimento é menor. Avalie a altura do card, pois serão dez empilhados.
8. Veja se C# e .NET se destacam por abrir a seção, no card largo e com dois símbolos, mesmo com todos os cards no mesmo
   peso.
9. Role por Competências: nada mudou.
10. Aprove ou peça ajustes, e responda sobre as ideias das outras nove ilustrações (decisão 4).

## Conferência manual, com os dez cards

1. **Textos**: iguais aos do RF-003.
2. **Ilustrações**: dados fictícios, sem clientes, pessoas ou dado de saúde. Nenhuma parece um botão.
3. **Larguras**: 360, 768, 1024 e 1280px, sem espaço sobrando nem rolagem para o lado.
4. **Encontrar**: peça a alguém que não conhece a página para achar uma tecnologia. Leva até 10 segundos (CS-002).
5. **Texto em 200%**: nada cortado ou sobreposto.
6. **Narrador**: lê o título da seção e, em cada card, o nome e a frase.
7. **Movimento reduzido**: ligue e desligue no Windows com a página aberta. Ligado, tudo fica completo e parado.
8. **Sem JavaScript**: desative nas ferramentas do Chrome e recarregue. Tudo aparece completo e parado.
9. **Outro navegador**: Safari ou Firefox, se tiver acesso.
10. **Lighthouse para celular**: 3 medições, com a nota do meio em 90 ou mais.
