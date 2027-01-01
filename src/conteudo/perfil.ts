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
      'Criar APIs com ASP.NET.',
      'Acessar e modelar dados através do código com Entity Framework Core/Dapper.',
      'Acessar dados com SQL Server.',
      'Criar telas integradas a APIs com Angular/Next.js e, em mobile, com Flutter.',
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
    descricao: 'Diego Soares é Desenvolvedor de Software Full Stack, com foco em back-end .NET.',
  },
} as const

export type Competencia = (typeof perfil.competencias.frases)[number]
export type Tecnologia = (typeof perfil.tecnologias.nomes)[number]
