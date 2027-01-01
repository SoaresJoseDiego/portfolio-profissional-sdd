# Guia de Conferência

Como verificar se a página atende à [spec](./spec.md). Os comandos passam a existir na Etapa 2 do
[plano](./plan.md#etapas), e o de testes na Etapa 3.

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
| `npm test` | Os testes existentes passam sobre a pasta `out`, inclusive o limite de 100 palavras e o topo sem rolar em 360 x 640px. Rode depois do build |

## Conferência manual, antes de publicar

1. **Links**: abra os dois e confirme que chegam aos seus perfis.
2. **Teclado**: use só Tab e Enter. O foco aparece nos dois links.
3. **360px**: no modo de celular do Chrome, use 360 x 640. Nome, atuação e os dois links aparecem sem
   rolar, e não há rolagem para o lado.
4. **Texto em 200%**: aumente o zoom do navegador para 200%. Nada fica cortado ou sobreposto.
5. **Leitor de tela**: com o Narrador do Windows, os links são lidos como "LinkedIn de Diego Soares" e
   "GitHub de Diego Soares".
6. **Movimento reduzido**: no Windows, desligue "Efeitos de animação" em Configurações >
   Acessibilidade > Efeitos visuais e recarregue. Os blocos aparecem sem se mover.
7. **Sem JavaScript**: desative o JavaScript nas ferramentas do Chrome e recarregue. Todo o conteúdo
   aparece.
8. **Lighthouse**: sirva a pasta com `npx serve out`, abra uma janela anônima e rode a análise de
   desempenho para celular 3 vezes. A nota do meio é 90 ou mais. Se não for, siga a
   [regra de remoção do motion](./plan.md#animação).
9. **Textos**: leia tudo e registre sua aprovação em
   [Decisões de Diego](./plan.md#decisões-de-diego).

## Depois de publicar

1. Abra o endereço em uma janela anônima. A página aparece sem pedir login.
2. Repita o Lighthouse no endereço público.
3. No Google Search Console, inspecione o endereço com o teste ao vivo. Ele informa que a página pode
   ser indexada. Aparecer na busca pode levar mais tempo.
