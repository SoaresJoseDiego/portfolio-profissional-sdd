# Modelo de Conteúdo: Tecnologias e Onde São Aplicadas

**Plano**: [plan.md](./plan.md) | **Spec**: [spec.md](./spec.md)

Não há banco de dados. Os textos ficam em `src/conteudo/perfil.ts`, e as ilustrações, em `src/blocos/`.

## Seção

| Campo | Regra |
|-------|-------|
| Título | "Tecnologias e práticas que aplico" (RF-001) |
| Tecnologias | Exatamente 10, na ordem do RF-003 |

## Tecnologia aplicada

| Campo | Regra |
|-------|-------|
| Nome | Obrigatório e sem repetição. Identifica o card e a sua ilustração |
| Frase | Obrigatória, igual à do [RF-003](./spec.md#requisitos-funcionais), com até 12 palavras |

Não há campo de destaque: C#, .NET e ASP.NET se destaca pela posição, pela largura e pelos dois símbolos.

## Ilustração

| Campo | Regra |
|-------|-------|
| Tecnologia | Uma ilustração por nome. O TypeScript acusa erro se faltar |
| Peças | De 3 a 4, cada uma com um lado de partida diferente e uma ordem |
| Peça principal | Exatamente uma, a única que se move no celular e no tablet |
| Símbolo | Arquivo do topo, sem alteração. Dois em C#, .NET e ASP.NET, um nos outros. Ausente em Entity Framework e Dapper |

Durante o piloto, só o primeiro card tem ilustração.

## Estados do movimento

São os mesmos de [Competências](../002-reformular-competencias/data-model.md#estados-do-movimento): `parado`, `simples` e
`completo`.

## Estado do conteúdo

Rascunho → aprovado por Diego → publicado. As frases estão aprovadas. As ilustrações são rascunho até as decisões 4 e 5 do
[plano](./plan.md#decisões-de-diego).
