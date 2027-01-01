import { ilustracoes } from '@/blocos/ilustracoes-tecnologias'
import { CardQueSeMonta } from '@/blocos/montagem'
import type { Tecnologia } from '@/conteudo/perfil'

type Props = {
  titulo: string
  itens: readonly Tecnologia[]
}

/** Coluna em que cada card começa no computador, a partir de 0. Define o atraso do movimento. */
const colunas = [0, 2, 0, 1, 2, 0, 1, 2, 0, 1]

/** Maior que em Competências, para se perceber que o card inteiro se move, e não só o desenho. */
const subida = { simples: 56, completo: 120 }

export function Tecnologias({ titulo, itens }: Props) {
  return (
    <section
      aria-labelledby="tecnologias"
      // O corte impede que um card ainda abaixo do lugar final aumente a altura da página.
      className="mx-auto max-w-[76rem] overflow-clip px-[16px] pt-18 pb-20 md:px-[32px] md:pt-24"
    >
      <h2
        id="tecnologias"
        className="text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.1] font-semibold tracking-[-.03em] text-balance hyphens-auto wrap-anywhere font-stretch-[112%]"
      >
        {titulo}
      </h2>
      {/* Dez cards, com o primeiro e o último largos, fecham linhas inteiras com 1, 2 e 3 colunas. */}
      <ul
        role="list"
        className="mt-7 grid gap-3 md:grid-cols-2 md:gap-4 md:*:first:col-span-2 md:*:last:col-span-2 lg:grid-cols-3"
      >
        {itens.map((item, i) => (
          <CardQueSeMonta
            key={item.nome}
            ordem={colunas[i]}
            subida={subida}
            className="h-full rounded-md bg-cartao p-[8px]"
          >
            {/* Corta o que passar da área, para nenhuma peça cobrir o texto. */}
            <div
              aria-hidden="true"
              data-ilustracao
              className="relative h-[176px] overflow-hidden rounded-sm bg-fundo select-none [container-type:size] md:h-[240px]"
            >
              {ilustracoes[item.nome]}
            </div>
            <Texto {...item} />
          </CardQueSeMonta>
        ))}
      </ul>
    </section>
  )
}

function Texto({ nome, frase }: Tecnologia) {
  return (
    // Espaço em pixels: com o texto ampliado, a largura fica para as palavras.
    <div className="p-[16px] md:p-[20px]">
      <h3 className="text-[1.5rem] leading-[1.2] font-semibold tracking-[-.02em] wrap-anywhere font-stretch-[108%]">
        {nome}
      </h3>
      <p className="mt-2 text-pretty wrap-anywhere text-cinza">{frase}</p>
    </div>
  )
}
