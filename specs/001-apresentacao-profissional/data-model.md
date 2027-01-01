# Modelo de Conteúdo: Apresentação Profissional Inicial

**Plano**: [plan.md](./plan.md) | **Spec**: [spec.md](./spec.md)

Não há banco de dados. O modelo descreve o arquivo único `src/conteudo/perfil.ts` e, no
fim, os ícones do topo, que ficam no código do bloco.

## Perfil profissional

| Campo | Regra | Conteúdo |
|-------|-------|----------|
| Nome | Obrigatório, RF-001 | Diego Soares |
| Atuação | Obrigatório, RF-002 | Desenvolvedor de Software Full Stack, com foco em back-end .NET |
| Canais de contato | Exatamente 2 | Ver abaixo |
| Competências | Exatamente 6 | Ver abaixo |
| Tecnologias e práticas | Exatamente 10, sem repetição | Ver abaixo |

## Canal de contato

Tem nome visível, endereço completo com `https` e nome acessível.

| Nome visível | Endereço | Nome acessível |
|--------------|----------|----------------|
| LinkedIn | `https://www.linkedin.com/in/diegoj-soares` | LinkedIn de Diego Soares |
| GitHub | `https://github.com/SoaresJoseDiego` | GitHub de Diego Soares |

## Competência profissional

Cada um dos seis cards tem título, texto de uma frase com até 20 palavras (RF-006) e as ferramentas em destaque. As regras
e as ferramentas estão no [modelo da feature 002](../002-reformular-competencias/data-model.md#card-de-competência), e os
textos, só no [RF-002 dela](../002-reformular-competencias/spec.md#requisitos-funcionais), para não haver duas versões. Diego aprovou esses textos em
2027-01-01. Eles substituem as cinco frases aprovadas antes, no mesmo dia.

As ilustrações não ficam neste arquivo, porque são visuais. Ver
[Ilustração](../002-reformular-competencias/data-model.md#ilustração).

## Tecnologia ou prática profissional

Cada um dos dez itens tem nome e frase de uso, na ordem do RF-004. As regras estão no
[modelo da feature 003](../003-tecnologias-aplicadas/data-model.md#tecnologia-aplicada), e os textos, só no
[RF-003 dela](../003-tecnologias-aplicadas/spec.md#requisitos-funcionais), para não haver duas versões. Diego aprovou as frases em 2027-01-01.

As ilustrações não ficam neste arquivo, porque são visuais. Ver [Ilustração](../003-tecnologias-aplicadas/data-model.md#ilustração).

## Botão de pausa

Dois nomes lidos pelo leitor de tela, guardados em `perfil.ts` por serem textos da página. Não aparecem
escritos na tela e não entram na conta das 230 palavras.

| Campo | Conteúdo |
|-------|----------|
| Pausar | Pausar animação |
| Retomar | Retomar animação |

## Textos novos, para Diego aprovar

O título do bloco de tecnologias foi aprovado em 2026-12-31, e a descrição na busca, em 2027-01-01. Os outros textos são propostas
feitas só com informações da spec.

| Onde | Proposta |
|------|----------|
| Título do bloco de competências | Competências |
| Título do bloco de tecnologias | Tecnologias e práticas que aplico (aprovado) |
| Título na busca e na aba | Diego Soares: Desenvolvedor de Software Full Stack |
| Nomes do botão de pausa | Pausar animação / Retomar animação |
| Descrição na busca | Portfólio de Diego Soares, desenvolvedor full stack com foco em .NET, SQL Server, Angular, Next.js e Flutter. (aprovada) |

## Ícone do topo

É visual e decorativo, por isso fica em `src/blocos/`, não em `perfil.ts`.

| Campo | Regra |
|-------|-------|
| Tecnologia | Uma das dez do RF-018, sem repetição e sempre presente no RF-004 |
| Sigla | Obrigatória, mesmo quando há símbolo. Só aparece se não houver símbolo |
| Símbolo | Opcional. Arquivo local, em SVG ou WebP, sem alteração. Apagar este campo faz a sigla aparecer |
| Lado, posição e tamanho | Cinco ícones de cada lado no computador, em tamanhos e alturas variados |
| No celular | Sim para .NET, C#, SQL Server, Azure e Flutter. Não para os outros |

| Tecnologia | Símbolo, em `public/icones/` | Sigla | No celular |
|------------|------------------------------|-------|------------|
| .NET | `dotnet.svg` | .NET | Sim |
| C# | `csharp.svg` | C# | Sim |
| SQL Server | `sqlserver.svg` | SQL | Sim |
| Azure | `azure.svg` | Az | Sim |
| Flutter | `flutter.svg` | Fl | Sim |
| JavaScript | `javascript.svg` | JS | Não |
| TypeScript | `typescript.svg` | TS | Não |
| Angular | `angular.svg` | Ng | Não |
| Next.js | `nextjs.svg` | N | Não |
| Spec-Driven Development | `speckit.webp`, o logo do Spec Kit | SDD | Não |

A origem de cada arquivo e os passos da troca estão em [Ícones do topo](./plan.md#ícones-do-topo).

## Estado do movimento

`parado` → `ativo` ⇄ `pausado`. Com movimento reduzido, volta a `parado` de qualquer estado. Se a
preferência for desligada com a página aberta, a pausa é mantida: volta a `pausado` se a pessoa tinha pausado, e a
`ativo` se não tinha. A escolha não é guardada: ao recarregar a página, o movimento recomeça. Ver [Estados](./plan.md#estados).

## Estado do conteúdo

Rascunho → aprovado por Diego → publicado. A aprovação fica na tabela "Decisões de Diego" do
[plan.md](./plan.md#decisões-de-diego). Se um texto mudar depois, ele volta a ser rascunho.
