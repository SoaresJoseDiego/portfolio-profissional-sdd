// Todos os textos sobre Diego ficam aqui. Mudou um texto? Ele precisa de nova aprovação antes de publicar.

export type Canal = {
  nome: string
  endereco: `https://${string}`
  nomeAcessivel: string
}

export const perfil = {
  nome: 'Diego Soares',
  atuacao: 'Desenvolvedor de Software Full Stack, com foco em back-end .NET',
  canais: [
    {
      nome: 'LinkedIn',
      endereco: 'https://www.linkedin.com/in/diegoj-soares',
      nomeAcessivel: 'LinkedIn de Diego Soares',
    },
    {
      nome: 'GitHub',
      endereco: 'https://github.com/SoaresJoseDiego',
      nomeAcessivel: 'GitHub de Diego Soares',
    },
  ] satisfies Canal[],
  competencias: {
    titulo: 'Competências',
    frases: [
      'Desenvolver APIs REST com ASP.NET Core.',
      'Modelar dados com Entity Framework Core e criar consultas com Dapper.',
      'Criar tabelas, consultas e procedures em SQL Server.',
      'Criar telas com Angular e Next.js e aplicativos com Flutter, integrados a APIs.',
      'Trabalhar com Azure App Service e Functions e criar pipelines de CI/CD com testes unitários.',
    ],
  },
  tecnologias: {
    titulo: 'Tecnologias e práticas que aplico',
    nomes: [
      'C#/.NET',
      'ASP.NET',
      'Azure',
      'Flutter',
      'React',
      'Next.js',
      'Entity Framework Core',
      'Dapper',
      'SQL Server',
      'JavaScript/TypeScript',
      'Angular',
      'Spec-Driven Development (SDD)',
    ],
  },
  botaoDePausa: {
    pausar: 'Pausar animação',
    retomar: 'Retomar animação',
  },
  busca: {
    titulo: 'Diego Soares: Desenvolvedor de Software Full Stack',
    descricao:
      'Portfólio de Diego Soares, desenvolvedor full stack com foco em .NET, SQL Server, Angular, Next.js e Flutter.',
  },
} as const

export type Competencia = (typeof perfil.competencias.frases)[number]
export type Tecnologia = (typeof perfil.tecnologias.nomes)[number]
