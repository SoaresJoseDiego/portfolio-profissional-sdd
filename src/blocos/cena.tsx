'use client'

import { ChevronDown, Pause, Play } from 'lucide-react'
import {
  animate,
  cubicBezier,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react'
import Image from 'next/image'
import { useEffect, useState, useSyncExternalStore } from 'react'

type Lugar = {
  /** `inicio` é a esquerda no computador e a faixa de cima no celular. `fim` é o lado oposto. */
  lado: 'inicio' | 'fim'
  /** Posição dentro da área reservada, de 0 (esquerda ou alto) a 1 (direita ou baixo). */
  x: number
  y: number
  /** Lado do bloco, em pixels. */
  tamanho: number
}

type Icone = {
  tecnologia: string
  /** Aparece no lugar do símbolo. Para remover um símbolo, basta apagar o campo `simbolo`. */
  sigla: string
  simbolo?: string
  /** Símbolo escuro, que sumiria no bloco escuro. */
  blocoClaro?: boolean
  computador: Lugar
  /** Sem este campo, o ícone não aparece abaixo de 1024px. */
  celular?: Lugar
}

const icones: readonly Icone[] = [
  {
    tecnologia: '.NET',
    sigla: '.NET',
    simbolo: '/icones/dotnet.svg',
    computador: { lado: 'inicio', x: 0.06, y: 0.43, tamanho: 116 },
    celular: { lado: 'inicio', x: 0.1, y: 0.78, tamanho: 56 },
  },
  {
    tecnologia: 'C#',
    sigla: 'C#',
    simbolo: '/icones/csharp.svg',
    computador: { lado: 'inicio', x: 0.85, y: 0.19, tamanho: 100 },
    celular: { lado: 'inicio', x: 0.46, y: 0.22, tamanho: 56 },
  },
  {
    tecnologia: 'SQL Server',
    sigla: 'SQL',
    simbolo: '/icones/sqlserver.svg',
    computador: { lado: 'fim', x: 0.12, y: 0.17, tamanho: 104 },
    celular: { lado: 'inicio', x: 0.9, y: 0.6, tamanho: 52 },
  },
  {
    tecnologia: 'Azure',
    sigla: 'Az',
    simbolo: '/icones/azure.svg',
    computador: { lado: 'fim', x: 0.12, y: 0.66, tamanho: 112 },
    celular: { lado: 'fim', x: 0.2, y: 0.3, tamanho: 52 },
  },
  {
    tecnologia: 'Flutter',
    sigla: 'Fl',
    simbolo: '/icones/flutter.svg',
    computador: { lado: 'inicio', x: 0.2, y: 0.97, tamanho: 96 },
    celular: { lado: 'fim', x: 0.78, y: 0.62, tamanho: 54 },
  },
  {
    tecnologia: 'JavaScript',
    sigla: 'JS',
    simbolo: '/icones/javascript.svg',
    computador: { lado: 'inicio', x: 0.06, y: 0.04, tamanho: 76 },
  },
  {
    tecnologia: 'TypeScript',
    sigla: 'TS',
    simbolo: '/icones/typescript.svg',
    computador: { lado: 'fim', x: 0.98, y: 0.02, tamanho: 80 },
  },
  {
    tecnologia: 'Angular',
    sigla: 'Ng',
    simbolo: '/icones/angular.svg',
    computador: { lado: 'fim', x: 0.95, y: 0.4, tamanho: 92 },
  },
  {
    tecnologia: 'Next.js',
    sigla: 'N',
    simbolo: '/icones/nextjs.svg',
    blocoClaro: true,
    computador: { lado: 'inicio', x: 0.86, y: 0.7, tamanho: 84 },
  },
  {
    tecnologia: 'Spec-Driven Development',
    sigla: 'SDD',
    simbolo: '/icones/speckit.webp',
    computador: { lado: 'fim', x: 0.84, y: 0.95, tamanho: 104 },
  },
]

/** Nomes lidos pelo leitor de tela. */
export type BotaoDePausa = {
  pausar: string
  retomar: string
}

type Movimento = 'parado' | 'ativo' | 'pausado'

const movimentoReduzido = '(prefers-reduced-motion: reduce)'
const telaDeComputador = '(width >= 64rem)'

/** Duração da entrada de todos os ícones, em segundos. */
const duracaoDaEntrada = 0.7

// Sem ultrapassar o ponto final, para o ícone não sair da folga reservada.
const mola = { stiffness: 120, damping: 24 }

function acompanharPreferencia(avisar: () => void) {
  const consulta = matchMedia(movimentoReduzido)
  consulta.addEventListener('change', avisar)
  return () => consulta.removeEventListener('change', avisar)
}

export function Cena({ botaoDePausa }: { botaoDePausa: BotaoDePausa }) {
  // `null` no HTML inicial, antes de o JavaScript saber a preferência. O `useReducedMotion` do Motion não serve
  // aqui, porque não acompanha a mudança com a página aberta.
  const reduzido = useSyncExternalStore<boolean | null>(
    acompanharPreferencia,
    () => matchMedia(movimentoReduzido).matches,
    () => null,
  )
  // Fica guardada mesmo enquanto o movimento reduzido está ligado.
  const [pausado, setPausado] = useState(false)
  const movimento: Movimento = reduzido !== false ? 'parado' : pausado ? 'pausado' : 'ativo'

  // Andamento da entrada, de 0 a 1, e posição do mouse na tela, de -1 a 1.
  const entrada = useMotionValue(0)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const suaveX = useSpring(mouseX, mola)
  const suaveY = useSpring(mouseY, mola)

  useEffect(() => {
    if (movimento !== 'ativo') return

    // Sempre parte do andamento atual: depois da pausa, a entrada continua de onde parou.
    const chegada = animate(entrada, 1, {
      duration: duracaoDaEntrada * (1 - entrada.get()),
      ease: 'linear',
    })

    const seguirMouse = (evento: PointerEvent) => {
      if (evento.pointerType !== 'mouse' || !matchMedia(telaDeComputador).matches) return
      mouseX.set((evento.clientX / innerWidth) * 2 - 1)
      mouseY.set((evento.clientY / innerHeight) * 2 - 1)
    }
    addEventListener('pointermove', seguirMouse)

    return () => {
      removeEventListener('pointermove', seguirMouse)
      chegada.stop()
      // Congela os ícones onde estão.
      suaveX.jump(suaveX.get())
      suaveY.jump(suaveY.get())
    }
  }, [movimento, entrada, mouseX, mouseY, suaveX, suaveY])

  // Com movimento reduzido, os ícones ficam no lugar final e não entram de novo se a preferência mudar.
  useEffect(() => {
    if (!reduzido) return
    entrada.jump(1)
    for (const valor of [mouseX, mouseY, suaveX, suaveY]) valor.jump(0)
  }, [reduzido, entrada, mouseX, mouseY, suaveX, suaveY])

  return (
    <>
      <div aria-hidden="true" data-movimento={movimento} className="contents">
        {icones.map((icone, ordem) => (
          <IconeDoTopo
            key={icone.tecnologia}
            icone={icone}
            ordem={ordem}
            entrada={entrada}
            mouseX={suaveX}
            mouseY={suaveY}
          />
        ))}
        <ChevronDown data-seta strokeWidth={1.75} className="seta size-7 text-cinza" />
      </div>
      {movimento !== 'parado' && (
        <button
          type="button"
          aria-label={pausado ? botaoDePausa.retomar : botaoDePausa.pausar}
          onClick={() => setPausado(!pausado)}
          className="z-10 mr-2 grid size-11 cursor-pointer place-items-center self-center justify-self-end rounded-md text-cinza [grid-area:controles] hover:text-branco lg:mr-4"
        >
          {pausado ? <Play className="size-5" /> : <Pause className="size-5" />}
        </button>
      )}
    </>
  )
}

type PropsDoIcone = {
  icone: Icone
  ordem: number
  entrada: MotionValue<number>
  mouseX: MotionValue<number>
  mouseY: MotionValue<number>
}

const suavizar = cubicBezier(0.2, 0.7, 0.2, 1)

// A camada de fora é do Motion e a de dentro, do CSS. Assim, um não apaga o `transform` do outro.
function IconeDoTopo({ icone, ordem, entrada, mouseX, mouseY }: PropsDoIcone) {
  const inicio = ordem * 0.04
  const chegada = useTransform(entrada, [inicio, inicio + 0.6], [0, 1], { ease: suavizar })
  // Chega de fora para dentro, sem passar pelo conteúdo.
  const recuo = icone.computador.lado === 'inicio' ? -20 : 20
  // Quanto maior o ícone, mais ele se desloca. Nos cantos da tela, o maior fica abaixo de 10px.
  const forca = icone.computador.tamanho / 17
  const x = useTransform(() => recuo * (1 - chegada.get()) + mouseX.get() * forca)
  const y = useTransform(() => mouseY.get() * forca)
  const scale = useTransform(chegada, [0, 1], [0.8, 1])

  return (
    <motion.div
      className={`icone ${icone.celular ? '' : 'max-lg:hidden'}`}
      style={{ ...variaveis(icone), x, y, scale }}
    >
      <div
        data-icone={icone.tecnologia}
        className={`flutua bloco ${icone.blocoClaro ? 'bloco-claro' : ''}`}
      >
        {icone.simbolo ? (
          // Com `display: none`, o carregamento sob demanda nem baixa o arquivo.
          <Image
            src={icone.simbolo}
            alt=""
            width={100}
            height={100}
            unoptimized
            draggable={false}
            className="size-[70%] object-contain"
          />
        ) : (
          icone.sigla
        )}
      </div>
    </motion.div>
  )
}

/** Entrega os dois lugares ao CSS, que escolhe um conforme a largura da tela. */
function variaveis({ computador, celular = computador }: Icone) {
  return {
    '--lado-c': computador.lado,
    '--x-c': computador.x,
    '--y-c': computador.y,
    '--tamanho-c': computador.tamanho,
    '--lado-m': celular.lado,
    '--x-m': celular.x,
    '--y-m': celular.y,
    '--tamanho-m': celular.tamanho,
  }
}
