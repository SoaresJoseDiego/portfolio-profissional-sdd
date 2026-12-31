<!--
Sync Impact Report (temporário: remover antes do commit)
- Versão: template sem versão → 1.0.0 (primeira adoção)
- Princípios modificados: nenhum
- Seções adicionadas: Core Principles (I a VII), Limites desta Constituição,
  Verificação por Etapa, Governance
- Seções removidas: nenhuma
- TODOs pendentes: nenhum
-->

# Portfólio Profissional de Diego Soares Constitution

DEVE e NÃO DEVE indicam regras obrigatórias.

## Core Principles

### I. Conteúdo Verdadeiro

- A IA NÃO DEVE inventar dados, projetos ou experiências.
- Todo conteúdo sobre Diego DEVE ser aprovado por ele antes de ser publicado.

**Motivo**: o portfólio representa uma pessoa real, e uma informação falsa prejudica sua
credibilidade.

### II. Privacidade

- A tela DEVE receber só os campos que mostra.
- Senhas e chaves NÃO DEVEM ir para o navegador nem para o repositório.

**Motivo**: tudo o que chega ao navegador pode ser lido por qualquer visitante, mesmo que não
apareça na tela.

### III. Dados Válidos

- Se houver envio de dados, toda entrada DEVE ser validada no servidor.

**Motivo**: a validação feita no navegador pode ser contornada.

### IV. Acessibilidade

- As páginas DEVEM seguir o WCAG 2.2 nível AA.
- Todo fluxo DEVE funcionar só com o teclado.

**Motivo**: qualquer pessoa deve conseguir usar o site, inclusive com tecnologia assistiva.

### V. Celular e Desempenho

- As páginas DEVEM funcionar a partir de 360px de largura, sem rolagem horizontal.
- As páginas DEVEM ter nota 90 ou mais em desempenho no Lighthouse para celular.

**Motivo**: o site precisa ser rápido e legível também em telas pequenas.

### VI. Simplicidade

- Antes de criar um componente, DEVE-SE procurar um que já exista.
- Dependência nova DEVE ter justificativa no plano.

**Motivo**: menos código e menos dependências facilitam a manutenção.

### VII. Qualidade

- Build, lint e os testes existentes DEVEM passar antes de concluir uma tarefa.

**Motivo**: um erro encontrado na própria tarefa é mais fácil de corrigir.

## Limites desta Constituição

Esta constituição NÃO DEVE definir tecnologias. Essas escolhas DEVEM ficar no plano.

## Verificação por Etapa

- **No plano**: conferir a conformidade com os princípios e a justificativa de cada dependência
  nova (VI).
- **Antes de concluir uma tarefa**: conferir build, lint e testes existentes (VII), além dos
  princípios que a tarefa afeta.
- **Antes de publicar**: conferir a aprovação de Diego para o conteúdo sobre ele (I).

## Governance

- Esta constituição prevalece sobre as demais práticas do projeto.
- Toda mudança nesta constituição DEVE ser aprovada por Diego antes de entrar em vigor.
- A proposta de mudança DEVE informar o que muda, o motivo e a nova versão.
- A versão DEVE seguir o formato MAJOR.MINOR.PATCH:
  - **MAJOR**: remoção ou redefinição incompatível de princípio ou regra de governança.
  - **MINOR**: novo princípio ou seção, ou ampliação relevante de uma regra.
  - **PATCH**: esclarecimento ou correção de texto que não muda o sentido.
- Todo plano e toda revisão DEVEM verificar a conformidade com esta constituição. Se houver
  conflito, DEVE-SE ajustar o trabalho ou propor uma mudança a Diego.
