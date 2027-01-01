import { Database, MonitorSmartphone, TableProperties, Webhook, type LucideIcon } from 'lucide-react'
import type { Competencia } from '@/conteudo/perfil'

type Props = {
  titulo: string
  frases: readonly Competencia[]
}

// O TypeScript acusa erro se uma frase mudar e ficar sem ícone.
const icones: Record<Competencia, LucideIcon> = {
  'Criar APIs com ASP.NET.': Webhook,
  'Acessar e modelar dados através do código com Entity Framework Core/Dapper.': TableProperties,
  'Acessar dados com SQL Server.': Database,
  'Criar telas integradas a APIs com Angular/Next.js e, em mobile, com Flutter.': MonitorSmartphone,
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
      <ul role="list" className="mt-7 grid gap-3 md:grid-cols-2 md:gap-4">
        {frases.map((frase) => {
          const Icone = icones[frase]
          return (
            <li
              key={frase}
              className="flex flex-col gap-7 rounded-md bg-cartao p-6 md:min-h-80 md:justify-between md:p-9"
            >
              <Icone
                strokeWidth={1.5}
                className="-ml-2 size-24 text-traco *:[vector-effect:non-scaling-stroke] md:size-36"
              />
              <p className="max-w-[26ch] wrap-anywhere text-[clamp(1.2rem,1.8vw,1.5rem)] leading-[1.3] font-medium">
                {frase}
              </p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
