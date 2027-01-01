# Guia de Conferência

Como verificar se a página atende à [spec](./spec.md). Os comandos já existem. Os itens
sobre o topo animado valem depois da Etapa 7 do [plano](./plan.md#etapas). As seções Competências e
Tecnologias têm também guias próprios: [o da 002](../002-reformular-competencias/quickstart.md) e
[o da 003](../003-tecnologias-aplicadas/quickstart.md).

## Antes de começar

- Node.js 20.9 ou mais novo. Sua máquina já tem o 24.15.
- Google Chrome instalado.
- `npm install` na raiz do projeto.

## Conferência automática

| Comando | Resultado esperado |
|---------|--------------------|
| `npm run dev` | Abre a página em `http://localhost:3000` para ver mudanças |
| `npm run lint` | Nenhum erro |
| `npm run build` | Termina sem erro e cria a pasta `out` |
| `npm test` | Os testes existentes passam sobre a pasta `out`, inclusive o limite de 230 palavras, o movimento de Competências e de Tecnologias, o topo sem rolar em 360 x 640px, os ícones sem cobrir nada e a pausa. Rode depois do build |

## Conferência manual, antes de publicar

1. **Links**: abra os dois e confirme que chegam aos seus perfis.
2. **Teclado**: use só Tab e Enter. O foco aparece nos dois links e no botão de pausa, nessa ordem.
3. **360px**: no modo de celular do Chrome, use 360 x 640. Nome, atuação, os dois links, os
   cinco ícones, o botão de pausa e o indicador aparecem sem rolar, e não há rolagem para o lado.
4. **Texto em 200%**: aumente o zoom do navegador para 200%. Nada fica cortado ou
   sobreposto, inclusive pelos ícones do topo.
5. **Leitor de tela**: com o Narrador do Windows, os links são lidos como "LinkedIn de Diego Soares" e
   "GitHub de Diego Soares", e o botão, como "Pausar animação" ou "Retomar animação". Os ícones do topo e as
   ilustrações de Competências e de Tecnologias não são lidos.
6. **Movimento reduzido**: no Windows, desligue "Efeitos de animação" em Configurações >
   Acessibilidade > Efeitos visuais e recarregue. Nada se move, e o botão de
   pausa não aparece.
7. **Sem JavaScript**: desative o JavaScript nas ferramentas do Chrome e recarregue. Todo o conteúdo
   aparece, os ícones e as ilustrações ficam parados e o botão de pausa não aparece.
8. **Lighthouse**: sirva a pasta com `npx serve out`, abra uma janela anônima e rode a análise de
   desempenho para celular 3 vezes. A nota do meio é 90 ou mais. Se não for, siga os
   [passos de simplificação](./plan.md#se-a-nota-ficar-abaixo-de-90).
9. **Pausa**: no computador, acione o botão e mova o mouse sobre o topo. Ícones e indicador ficam
   parados. Acione de novo, e o movimento volta. Repita com o teclado e em um celular.
10. **Topo no computador**: o nome chama mais atenção que os ícones, e o LinkedIn, mais que o GitHub. Passe
    o mouse nos dois botões e confirme que o texto continua legível.
11. **Símbolos no celular**: em um celular real, confirme que reconhece .NET, C#, SQL Server, Azure e Flutter
    sem ampliar a tela, parados e em movimento.
12. **Marcas**: compare os símbolos com a [lista](./plan.md#ícones-do-topo) e com os
    [arquivos oficiais](./research.md#arquivos-dos-símbolos). Forma e cores são iguais, e o efeito 3D
    está só no bloco. Spec-Driven Development aparece com o logo do Spec Kit, e nenhum ícone mostra sigla. Nada na página sugere parceria ou apoio, e
    `public/icones/licencas.txt` tem a origem e os créditos.
13. **Movimento no computador**: recarregue a página. Os ícones entram de forma suave, flutuam levemente e reagem
    pouco ao mouse. Nome, atuação e links já aparecem desde o início e não saem do lugar.

A aprovação dos textos que faltam é pedida no fim do projeto, antes de publicar.

## Se for preciso remover um símbolo

Siga [Trocar um símbolo por sigla](./plan.md#trocar-um-símbolo-por-sigla). Resultado esperado: a sigla aparece
no mesmo bloco, nada mais muda de lugar e `npm test` passa sem alterar os testes.

## Depois de publicar

1. Abra o endereço em uma janela anônima. A página aparece sem pedir login.
2. Repita o Lighthouse no endereço público.
3. No Google Search Console, inspecione o endereço com o teste ao vivo. Ele informa que a página pode
   ser indexada. Aparecer na busca pode levar mais tempo.
