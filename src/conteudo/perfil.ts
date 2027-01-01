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
    // Cada ferramenta é destacada no texto, por isso precisa estar escrita nele do mesmo jeito.
    cards: [
      {
        titulo: 'APIs',
        texto: 'Crio APIs REST com ASP.NET Core no dia a dia.',
        ferramentas: ['ASP.NET Core'],
      },
      {
        titulo: 'Banco de dados',
        texto: 'Já criei tabelas, procedures e consultas em SQL Server.',
        ferramentas: ['SQL Server'],
      },
      {
        titulo: 'Acesso a dados',
        texto:
          'Uso Entity Framework Core e Dapper todos os dias para criar e manter consultas e melhorar o desempenho delas.',
        ferramentas: ['Entity Framework Core', 'Dapper'],
      },
      {
        titulo: 'Full stack',
        texto:
          'Desenvolvi um sistema de gestão de logística com Angular 17+, Java, MySQL e Docker.',
        ferramentas: ['Angular 17+', 'Java', 'MySQL', 'Docker'],
      },
      {
        titulo: 'Mobile',
        texto:
          'Crio funcionalidades em Flutter no dia a dia, para um aplicativo de saúde usado por médicos e pacientes.',
        ferramentas: ['Flutter'],
      },
      {
        titulo: 'Nuvem',
        texto: 'Trabalho com Azure App Service e Functions e criei CI/CD com testes unitários.',
        ferramentas: ['Azure App Service', 'Functions'],
      },
    ],
  },
  tecnologias: {
    titulo: 'Tecnologias e práticas que aplico',
    itens: [
      {
        nome: 'C#, .NET e ASP.NET',
        frase: 'São a base das APIs que desenvolvo.',
      },
      {
        nome: 'Entity Framework e Dapper',
        frase: 'Fazem a conexão a dados no meu dia a dia.',
      },
      {
        nome: 'SQL Server',
        frase: 'É onde eu visualizo os dados no dia a dia.',
      },
      {
        nome: 'Azure',
        frase: 'Configuro pipelines de CI/CD, Functions, App Services e hospedagem.',
      },
      {
        nome: 'Angular',
        frase: 'Usei em um sistema de logística e em projetos particulares.',
      },
      {
        nome: 'TypeScript',
        frase: 'Crio telas robustas e seguras.',
      },
      {
        nome: 'JavaScript',
        frase: 'Também uso na criação de telas robustas e seguras.',
      },
      {
        nome: 'Flutter',
        frase: 'Uso em um aplicativo da área de saúde.',
      },
      {
        nome: 'Next.js',
        frase: 'Construo meus projetos particulares, inclusive esse.',
      },
      {
        nome: 'Spec Kit (SDD)',
        frase: 'Crio sistemas completos e escaláveis com IA.',
      },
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

export type Competencia = (typeof perfil.competencias.cards)[number]
export type Tecnologia = (typeof perfil.tecnologias.itens)[number]
