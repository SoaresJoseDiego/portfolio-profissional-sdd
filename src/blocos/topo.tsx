import { Cena, type BotaoDePausa } from '@/blocos/cena'
import type { Canal } from '@/conteudo/perfil'

type Props = {
  nome: string
  atuacao: string
  canais: readonly Canal[]
  botaoDePausa: BotaoDePausa
}

// Termos que não podem ser separados pela quebra de linha, como "back-" em uma linha e "end" na outra.
const termosInteiros = /(Full Stack|back-end \.NET)/

// O primeiro canal é o botão primário. O fundo do segundo quase some na página, por isso ele precisa da borda.
const estilos = ['border-linkedin bg-linkedin', 'border-traco bg-github']

export function Topo({ nome, atuacao, canais, botaoDePausa }: Props) {
  return (
    <header className="topo">
      <div className="relative z-10 flex flex-col items-center px-4 text-center [grid-area:conteudo]">
        <h1 className="max-w-[7ch] font-stretch-expanded text-[clamp(min(3.25rem,21vw),min(17vw,16svh),7.5rem)] leading-[.92] font-[650] tracking-[-.045em]">
          {nome}
        </h1>
        <p className="mt-[clamp(1rem,2vw,1.75rem)] max-w-[24ch] text-[clamp(1.2rem,2vw,1.6rem)] leading-[1.25] font-medium tracking-[-.02em] text-balance text-cinza">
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
        <div className="mt-[clamp(1.25rem,2.5vw,2.25rem)] flex flex-wrap justify-center gap-3">
          {canais.map((canal, i) => (
            <a
              key={canal.endereco}
              href={canal.endereco}
              aria-label={canal.nomeAcessivel}
              className={`rounded-md border px-5 py-2.5 font-semibold text-white hover:border-white ${estilos[i]}`}
            >
              {canal.nome}
            </a>
          ))}
        </div>
      </div>
      <Cena botaoDePausa={botaoDePausa} />
    </header>
  )
}
