import type { Canal } from '@/conteudo/perfil'

type Props = {
  nome: string
  atuacao: string
  canais: readonly Canal[]
}

// Termos que não podem ser separados pela quebra de linha, como "back-" em uma linha e "end" na outra.
const termosInteiros = /(Full Stack|back-end \.NET)/

export function Topo({ nome, atuacao, canais }: Props) {
  return (
    <header className="mx-auto max-w-[76rem] px-4 pt-16 pb-8 md:px-8 md:pt-36 md:pb-16">
      <h1 className="font-stretch-expanded text-[clamp(min(4.1rem,18.3vw),10.2vw,8.6rem)] leading-[.92] font-[650] tracking-[-.045em]">
        {nome}
      </h1>
      <p className="mt-[clamp(1.25rem,2.8vw,2.25rem)] text-[clamp(1.45rem,2.75vw,2.2rem)] leading-[1.2] font-medium tracking-[-.02em] text-pretty text-cinza">
        {atuacao.split(termosInteiros).map((trecho, i) =>
          i % 2 === 1 ? (
            <span key={trecho} className="whitespace-nowrap">
              {trecho}
            </span>
          ) : (
            trecho
          ),
        )}
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        {canais.map((canal) => (
          <a
            key={canal.endereco}
            href={canal.endereco}
            aria-label={canal.nomeAcessivel}
            className="rounded-sm border border-traco px-5 py-3 font-semibold hover:bg-branco hover:text-fundo"
          >
            {canal.nome}
          </a>
        ))}
      </div>
    </header>
  )
}
