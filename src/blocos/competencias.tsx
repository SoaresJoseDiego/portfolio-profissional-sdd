import { ilustracoes } from '@/blocos/ilustracoes'
import { CardQueSeMonta } from '@/blocos/montagem'
import type { Competencia } from '@/conteudo/perfil'

type Props = {
  titulo: string
  cards: readonly Competencia[]
}

export function Competencias({ titulo, cards }: Props) {
  return (
    <section aria-labelledby="competencias" className="bg-papel text-texto">
      <div aria-hidden="true" data-passagem className="passagem" />
      <div className="mx-auto max-w-[76rem] px-[16px] py-12 md:px-[32px] md:py-16">
        <h2
          id="competencias"
          className="text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.1] font-semibold tracking-[-.03em] text-balance text-tinta hyphens-auto wrap-anywhere font-stretch-[112%]"
        >
          {titulo}
        </h2>
        {/* Seis cards fecham linhas inteiras com 1, 2 e 3 colunas. */}
        <ul role="list" className="mt-7 grid gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {cards.map((card, ordem) => {
            const ilustracao = ilustracoes[card.titulo]
            return (
              <CardQueSeMonta key={card.titulo} ordem={ordem} className={`h-full overflow-hidden rounded-md ${ilustracao.cor}`}>
                {/* Corta o que passar da área, para nenhuma peça cobrir o texto. */}
                <div
                  aria-hidden="true"
                  data-ilustracao
                  className="@container relative aspect-[16/10] overflow-hidden select-none"
                >
                  {ilustracao.desenho}
                </div>
                <Texto {...card} />
              </CardQueSeMonta>
            )
          })}
        </ul>
      </div>
      <div aria-hidden="true" data-passagem className="passagem passagem-saida" />
    </section>
  )
}

function Texto({ titulo, texto, ferramentas }: Competencia) {
  return (
    // Espaço em pixels: com o texto ampliado, a largura fica para as palavras.
    <div className="p-[24px] md:p-[28px]">
      <h3 className="text-[1.5rem] leading-[1.2] font-semibold tracking-[-.02em] text-tinta wrap-anywhere font-stretch-[108%]">
        {titulo}
      </h3>
      <p className="mt-2 text-pretty wrap-anywhere">
        {separar(texto, ferramentas).map((trecho, i) =>
          i % 2 === 1 ? (
            <strong key={trecho} className="font-semibold text-tinta">
              {trecho}
            </strong>
          ) : (
            trecho
          ),
        )}
      </p>
    </div>
  )
}

/** Divide o texto nas ferramentas. Elas ficam nas posições ímpares. */
function separar(texto: string, ferramentas: readonly string[]) {
  const nomes = ferramentas.map((nome) => nome.replace(/[.+]/g, '\\$&'))
  return texto.split(new RegExp(`(${nomes.join('|')})`))
}
