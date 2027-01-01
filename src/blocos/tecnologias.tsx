import { AppWindow, Cloud, Database, FileText, Server, Smartphone, type LucideIcon } from 'lucide-react'
import type { Tecnologia } from '@/conteudo/perfil'

type Props = {
  titulo: string
  nomes: readonly Tecnologia[]
}

// O ícone indica só o tipo da tecnologia. O TypeScript acusa erro se um nome ficar sem ícone.
const icones: Record<Tecnologia, LucideIcon> = {
  'C#/.NET': Server,
  'ASP.NET': Server,
  Azure: Cloud,
  Flutter: Smartphone,
  React: AppWindow,
  'Next.js': AppWindow,
  'Entity Framework Core': Database,
  Dapper: Database,
  'SQL Server': Database,
  'JavaScript/TypeScript': AppWindow,
  Angular: AppWindow,
  'Spec-Driven Development (SDD)': FileText,
}

export function Tecnologias({ titulo, nomes }: Props) {
  return (
    <section
      aria-labelledby="tecnologias"
      className="mx-auto max-w-[76rem] px-4 pt-18 pb-20 md:px-8 md:pt-24"
    >
      <h2
        id="tecnologias"
        className="text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.1] font-semibold tracking-[-.03em] text-balance hyphens-auto wrap-anywhere font-stretch-[112%]"
      >
        {titulo}
      </h2>
      <ul role="list" className="mt-7 flex max-w-[58rem] flex-wrap gap-2.5">
        {nomes.map((nome) => {
          const Icone = icones[nome]
          return (
            <li key={nome} className="flex items-center gap-2 rounded-sm bg-cartao px-3.5 py-2">
              <Icone className="size-[1.1rem] shrink-0 text-cinza" />
              <span className="wrap-anywhere">{nome}</span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
