# Modelo de Conteúdo: Reformular a Seção Competências

**Plano**: [plan.md](./plan.md) | **Spec**: [spec.md](./spec.md)

Não há banco de dados. Os textos ficam em `src/conteudo/perfil.ts`, e as ilustrações, em `src/blocos/`.

## Seção

| Campo | Regra |
|-------|-------|
| Título | "Competências" (RF-001) |
| Cards | Exatamente 6, na ordem do RF-002 |

## Card de competência

| Campo | Regra |
|-------|-------|
| Título | Obrigatório e sem repetição. Identifica o card e a sua ilustração |
| Texto | Obrigatório, igual ao do RF-002, uma frase de até 20 palavras |
| Ferramentas | Uma ou mais. Cada nome aparece no texto, escrito do mesmo jeito. Só serve para o destaque |

Os textos estão só no [RF-002](./spec.md#requisitos-funcionais), para não haver duas versões. As ferramentas são:

| Título | Ferramentas em destaque |
|--------|-------------------------|
| APIs | ASP.NET Core |
| Banco de dados | SQL Server |
| Acesso a dados | Entity Framework Core, Dapper |
| Full stack | Angular 17+, Java, MySQL, Docker |
| Mobile | Flutter |
| Nuvem | Azure App Service, Functions |

"CI/CD" não recebe destaque, porque é uma prática, e não uma ferramenta.

## Ilustração

É visual e decorativa, por isso não fica em `perfil.ts`.

| Campo | Regra |
|-------|-------|
| Card | Uma ilustração por título. O TypeScript acusa erro se faltar |
| Cor do card | Neutra, azul, lilás ou verde |
| Peças | De 3 a 5. Cada uma tem o ponto de partida e a ordem de montagem |
| Peça principal | Exatamente uma, a única que se move no celular e no tablet |

## Estados do movimento

| Estado | Quando |
|--------|--------|
| Montado e parado | No HTML inicial, com JavaScript desligado ou com falha, ou com movimento reduzido |
| Montando | O card está entrando na tela. A posição depende só da rolagem |
| Montado | O card está inteiro na tela ou já passou para cima dela. Ao rolar de volta, retorna a "Montando" quando deixa de estar inteiro na parte de baixo |

O modo diz quanto se move:

| Modo | Quando | O que se move |
|------|--------|---------------|
| `parado` | No HTML inicial e com movimento reduzido | Nada |
| `simples` | JavaScript carregado, abaixo de 1024px | O card e a peça principal |
| `completo` | JavaScript carregado, a partir de 1024px | O card e todas as peças |

O modo muda com a página aberta se a largura ou a preferência de movimento mudar.

## Estado do conteúdo

Rascunho → aprovado por Diego → publicado. Os textos e as ideias das ilustrações estão aprovados. Os desenhos prontos são rascunho até as decisões 4
e 5 do [plano](./plan.md#decisões-de-diego).
