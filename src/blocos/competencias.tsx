import {
  CloudUpload,
  Database,
  MonitorSmartphone,
  TableProperties,
  Webhook,
  type LucideIcon,
} from 'lucide-react'
import type { Competencia } from '@/conteudo/perfil'

type Props = {
  titulo: string
  frases: readonly Competencia[]
}

// O TypeScript acusa erro se uma frase mudar e ficar sem ícone.
const icones: Record<Competencia, LucideIcon> = {
  'Desenvolver APIs REST com ASP.NET Core.': Webhook,
  'Modelar dados com Entity Framework Core e criar consultas com Dapper.': TableProperties,
  'Criar tabelas, consultas e procedures em SQL Server.': Database,
  'Criar telas com Angular e Next.js e aplicativos com Flutter, integrados a APIs.': MonitorSmartphone,
  'Trabalhar com Azure App Service e Functions e criar pipelines de CI/CD com testes unitários.':
    CloudUpload,
}

export function Competencias({ titulo, frases }: Props) {
  return (
    <section
      aria-labelledby="competencias"
      className="mx-auto max-w-[76rem] px-4 pt-18 md:px-8 md:pt-24"
    >
      <h2
        id="competencias"
        className="text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.1] font-semibold tracking-[-.03em] text-balance hyphens-auto wrap-anywhere font-stretch-[112%]"
      >
        {titulo}
      </h2>
      {/* Cinco cartões sem sobra: 2 + 2 + 1 na largura toda em telas médias, e 3 + 2 nas grandes. */}
      <ul role="list" className="mt-7 grid gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-6">
        {frases.map((frase) => {
          const Icone = icones[frase]
          return (
            <li
              key={frase}
              className="flex flex-col gap-7 rounded-md bg-cartao p-6 md:min-h-80 md:justify-between md:p-9 md:max-lg:last:col-span-2 md:max-lg:last:min-h-0 md:max-lg:last:flex-row md:max-lg:last:items-center md:max-lg:last:justify-start lg:col-span-2 lg:nth-[n+4]:col-span-3"
            >
              <Icone
                strokeWidth={1.5}
                className="-ml-2 size-24 shrink-0 text-traco *:[vector-effect:non-scaling-stroke] md:size-36"
              />
              <p className="max-w-[26ch] text-pretty wrap-anywhere text-[clamp(1.2rem,1.8vw,1.5rem)] leading-[1.3] font-medium">
                {frase}
              </p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
