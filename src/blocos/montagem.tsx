'use client'

import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { createContext, useContext, useRef, useSyncExternalStore, type ReactNode } from 'react'

/** Quanto se move: nada, só o card e a peça principal, ou o card e todas as peças. */
type Modo = 'parado' | 'simples' | 'completo'

/** Distâncias em pixels. `atraso` é a parte do percurso que a última coluna espera para começar. */
const medidas = {
  parado: { card: 0, peca: 0, escala: 1, atraso: 0 },
  simples: { card: 20, peca: 16, escala: 1, atraso: 0 },
  completo: { card: 48, peca: 40, escala: 0.95, atraso: 0.1 },
}

const colunasNoComputador = 3

/** Cada peça usa esta parte do percurso e começa um pouco depois da anterior. Cinco peças cabem no total. */
const trechoDaPeca = 0.4
const esperaEntrePecas = 0.15

const lados = {
  esquerda: [-1, 0],
  direita: [1, 0],
  cima: [0, -1],
  baixo: [0, 1],
} as const

const movimentoReduzido = '(prefers-reduced-motion: reduce)'
const telaDeComputador = '(width >= 64rem)'

function acompanharTela(avisar: () => void) {
  const consultas = [movimentoReduzido, telaDeComputador].map((consulta) => matchMedia(consulta))
  for (const consulta of consultas) consulta.addEventListener('change', avisar)
  return () => {
    for (const consulta of consultas) consulta.removeEventListener('change', avisar)
  }
}

function lerModo(): Modo {
  if (matchMedia(movimentoReduzido).matches) return 'parado'
  return matchMedia(telaDeComputador).matches ? 'completo' : 'simples'
}

const Montagem = createContext<{ modo: Modo; avanco: MotionValue<number> } | null>(null)

type PropsDoCard = {
  /** Posição na lista, a partir de 0. */
  ordem: number
  /** Quanto o card sobe, em pixels, no lugar da medida padrão. */
  subida?: { simples: number; completo: number }
  className: string
  children: ReactNode
}

/**
 * Item da lista com um card que se monta conforme a rolagem. O item fica parado e é medido. Só o conteúdo se move.
 * O HTML sai em `parado`, e assim tudo continua montado se o JavaScript falhar.
 */
export function CardQueSeMonta({ ordem, subida, className, children }: PropsDoCard) {
  const item = useRef<HTMLLIElement>(null)
  const modo = useSyncExternalStore<Modo>(acompanharTela, lerModo, () => 'parado')

  // De quando o card começa a aparecer até entrar inteiro na tela.
  const { scrollYProgress, scrollYLength } = useScroll({
    target: item,
    offset: ['start end', 'end end'],
  })
  // Antes da primeira medição o avanço é 0, e o card inteiro na tela sairia do lugar. Até lá, vale como montado.
  const avanco = useTransform(() => {
    const atual = scrollYProgress.get()
    return scrollYLength.get() > 0 ? atual : 1
  })

  const { card: padrao, atraso } = medidas[modo]
  const card = modo === 'parado' ? 0 : (subida?.[modo] ?? padrao)
  const inicio = (atraso * (ordem % colunasNoComputador)) / (colunasNoComputador - 1)
  const y = useTransform(() => card * (1 - trecho(avanco.get(), inicio, 1)))

  return (
    <li ref={item}>
      <motion.div className={className} style={{ y }}>
        <Montagem value={{ modo, avanco }}>{children}</Montagem>
      </motion.div>
    </li>
  )
}

type PropsDaPeca = {
  /** Lado de onde a peça vem. */
  de: keyof typeof lados
  /** Ordem de montagem, a partir de 0. */
  ordem: number
  /** A única que se move no celular e no tablet. */
  principal?: boolean
  className: string
  children: ReactNode
}

/** Peça de uma ilustração. Só funciona dentro de `CardQueSeMonta`. */
export function Peca({ de, ordem, principal = false, className, children }: PropsDaPeca) {
  const montagem = useContext(Montagem)
  if (!montagem) throw new Error('Peca precisa estar dentro de CardQueSeMonta')

  const { modo, avanco } = montagem
  const { peca, escala } = medidas[modo === 'simples' && !principal ? 'parado' : modo]
  const [ladoX, ladoY] = lados[de]
  const inicio = ordem * esperaEntrePecas
  // Direto do avanço, como o card. Um valor intermediário faria as peças chegarem um quadro depois dele.
  const falta = () => 1 - trecho(avanco.get(), inicio, inicio + trechoDaPeca)
  const x = useTransform(() => ladoX * peca * falta())
  const y = useTransform(() => ladoY * peca * falta())
  const scale = useTransform(() => 1 - (1 - escala) * falta())

  return (
    <motion.div
      data-peca
      data-principal={principal || undefined}
      className={className}
      style={{ x, y, scale }}
    >
      {children}
    </motion.div>
  )
}

/** Converte o avanço do card no avanço de um trecho, de 0 a 1. */
function trecho(avanco: number, inicio: number, fim: number) {
  return Math.min(1, Math.max(0, (avanco - inicio) / (fim - inicio)))
}
