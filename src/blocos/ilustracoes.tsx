import type { ReactNode } from 'react'
import { Peca } from '@/blocos/montagem'
import type { Competencia } from '@/conteudo/perfil'

type Ilustracao = {
  /** Classe com a cor de fundo do card. */
  cor: string
  desenho: ReactNode
}

// Desenhos decorativos, só com dados fictícios. As medidas em `cqi` acompanham a largura da ilustração, e por isso
// o texto das peças não quebra quando a letra da página é ampliada.
const camadaDePapel = 'rounded-[1.6cqi] bg-papel text-tinta shadow-[0_1.6cqi_4cqi_-1.4cqi_rgb(16_21_31/0.28)]'
const papel = `absolute ${camadaDePapel}`
const passo =
  'top-[70%] flex h-[10cqi] items-center justify-center gap-[1.4cqi] text-[3.9cqi] leading-[1.2] font-medium whitespace-nowrap'

export const ilustracoes: Record<Competencia['titulo'], Ilustracao> = {
  APIs: {
    cor: 'bg-azul',
    desenho: (
      <>
        <Peca
          de="esquerda"
          ordem={0}
          className={`${papel} z-10 top-[10%] left-[8%] px-[4cqi] py-[2.6cqi] font-mono text-[4.8cqi] leading-[1.3] whitespace-nowrap`}
        >
          <b className="font-bold">GET</b> /pedidos/42
        </Peca>
        <Peca de="cima" ordem={1} className="absolute top-[32%] left-[14%] w-[17%] text-tinta">
          <svg viewBox="0 0 68 72" fill="none" stroke="currentColor" strokeWidth="3" className="block w-full">
            <path d="M6 2v36a18 18 0 0 0 18 18h38" strokeLinecap="round" />
            <path d="m50 44 12 12-12 12" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Peca>
        <Peca
          de="direita"
          ordem={2}
          principal
          className={`${papel} z-10 top-[38%] left-[35%] flex w-[58%] items-center gap-[3cqi] px-[4cqi] py-[3cqi] text-[6.4cqi] leading-[1.2] font-semibold whitespace-nowrap`}
        >
          <span className="size-[3.4cqi] rounded-full bg-[#1f8a5b]" />
          200 OK
        </Peca>
        <Peca
          de="baixo"
          ordem={3}
          className={`${papel} top-[56%] left-[40%] w-[48%] px-[4cqi] pt-[5cqi] pb-[3cqi] text-[3.9cqi] leading-[1.45] whitespace-nowrap`}
        >
          {[
            ['pedido', '42'],
            ['itens', '3'],
            ['situação', 'enviado'],
          ].map(([campo, valor]) => (
            <div key={campo} className="flex justify-between">
              <span className="text-texto">{campo}</span>
              <span className="font-medium">{valor}</span>
            </div>
          ))}
        </Peca>
      </>
    ),
  },
  'Banco de dados': {
    cor: 'bg-neutro',
    desenho: (
      <>
        <Peca de="esquerda" ordem={0} className={`${papel} z-10 top-[10%] left-[8%] w-[37%]`}>
          <Tabela nome="clientes" campos={['id', 'nome', 'cidade']} ligado="id" />
        </Peca>
        <Peca de="direita" ordem={1} principal className={`${papel} z-10 top-[37%] left-[55%] w-[37%]`}>
          <Tabela nome="pedidos" campos={['id', 'cliente_id', 'data']} ligado="cliente_id" />
        </Peca>
        {/* Vai do campo ligado de uma tabela ao da outra. */}
        <Peca de="baixo" ordem={2} className="absolute top-[20.2cqi] left-[44cqi] w-[12cqi] text-tinta">
          <svg viewBox="0 0 12 26" fill="none" stroke="currentColor" strokeWidth=".75" className="block w-full">
            <path d="M1 1.5h3a2 2 0 0 1 2 2v19a2 2 0 0 0 2 2h3" />
          </svg>
        </Peca>
      </>
    ),
  },
  'Acesso a dados': {
    cor: 'bg-neutro',
    desenho: (
      <>
        <Peca
          de="esquerda"
          ordem={0}
          className={`${papel} z-10 top-[10%] left-[8%] px-[4cqi] py-[2.6cqi] font-mono text-[4.8cqi] leading-[1.3] whitespace-nowrap`}
        >
          <b className="font-bold">class</b> Pedido
        </Peca>
        <Peca de="cima" ordem={1} className="absolute top-[16%] left-[51%] w-[14%] text-tinta">
          <svg viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="3" className="block w-full">
            <path d="M2 6h20a18 18 0 0 1 18 18v20" strokeLinecap="round" />
            <path d="m28 34 12 12 12-12" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Peca>
        <Peca
          de="direita"
          ordem={2}
          className={`${papel} z-10 top-[42%] left-[24%] w-[68%] px-[4cqi] py-[2.6cqi] font-mono text-[4.2cqi] leading-[1.3] whitespace-nowrap`}
        >
          <b className="font-bold">SELECT</b> * <b className="font-bold">FROM</b> pedidos
        </Peca>
        <Peca
          de="baixo"
          ordem={3}
          principal
          className={`${papel} top-[56%] left-[29%] w-[58%] px-[4cqi] pt-[4.4cqi] pb-[2.6cqi] text-[3.9cqi] leading-[1.45] whitespace-nowrap`}
        >
          {[
            ['41', 'enviado'],
            ['42', 'enviado'],
            ['43', 'em preparo'],
          ].map(([pedido, situacao]) => (
            <div key={pedido} className="flex justify-between">
              <span className="font-medium">{pedido}</span>
              <span className="text-texto">{situacao}</span>
            </div>
          ))}
        </Peca>
      </>
    ),
  },
  'Full stack': {
    cor: 'bg-lilas',
    desenho: (
      <>
        <Peca de="esquerda" ordem={0} principal className={`${papel} top-[10%] left-[8%] w-[52%] p-[4cqi]`}>
          {/* O trecho já percorrido é contínuo, e o que falta, pontilhado. */}
          <svg viewBox="0 0 88 64" fill="none" stroke="currentColor" strokeWidth="2.6" className="block w-full">
            <path d="M8 8h22a10 10 0 0 1 10 10v8a10 10 0 0 0 10 10h4" strokeLinecap="round" />
            <path d="M54 36h16a10 10 0 0 1 10 10v10" strokeLinecap="round" strokeDasharray="0.1 5.4" />
            <circle cx="8" cy="8" r="4" fill="currentColor" />
            <circle cx="40" cy="22" r="4" className="fill-papel" />
            <circle cx="80" cy="56" r="4" className="fill-papel" />
            <circle cx="54" cy="36" r="6.4" stroke="none" className="fill-[#1f8a5b]" />
          </svg>
        </Peca>
        <Peca
          de="baixo"
          ordem={1}
          className={`${papel} z-10 top-[67%] left-[14%] flex items-center gap-[2.4cqi] px-[4cqi] py-[2.4cqi] text-[4.8cqi] leading-[1.2] font-semibold whitespace-nowrap`}
        >
          <span className="size-[2.8cqi] rounded-full bg-[#1f8a5b]" />
          Em rota
        </Peca>
        <Peca
          de="direita"
          ordem={2}
          className="absolute top-[21%] left-[65%] z-10 w-[27%] text-[4.2cqi] leading-[1.2] font-medium whitespace-nowrap text-tinta"
        >
          {['Tela', 'Serviço', 'Dados'].map((camada, i) => (
            <div key={camada}>
              {i > 0 && <div className="mx-auto h-[3.4cqi] w-[.75cqi] bg-tinta" />}
              <div className={`${camadaDePapel} px-[3cqi] py-[2.4cqi] text-center`}>{camada}</div>
            </div>
          ))}
        </Peca>
      </>
    ),
  },
  Mobile: {
    cor: 'bg-neutro',
    desenho: (
      <>
        <Peca
          de="baixo"
          ordem={0}
          className="absolute top-[5.5cqi] left-[33%] h-[52cqi] w-[34%] rounded-[5cqi] border-[.9cqi] border-tinta bg-papel shadow-[0_1.6cqi_4cqi_-1.4cqi_rgb(16_21_31/0.28)]"
        >
          <div className="mx-auto mt-[2cqi] h-[1cqi] w-[8cqi] rounded-full bg-tinta" />
        </Peca>
        <Peca
          de="cima"
          ordem={1}
          className="absolute top-[13cqi] left-[37%] w-[26%] font-mono text-[3.9cqi] whitespace-nowrap text-texto"
        >
          {/* O espaço do meio fica para o horário em destaque. */}
          {['09:00', '10:00', '', '14:00', '15:00'].map((horario) => (
            <div key={horario} className={`flex items-center gap-[2cqi] ${horario ? 'h-[7cqi]' : 'h-[13cqi]'}`}>
              {horario && (
                <>
                  <span>{horario}</span>
                  <span className="h-[1.6cqi] flex-1 rounded-full bg-neutro" />
                </>
              )}
            </div>
          ))}
        </Peca>
        <Peca
          de="direita"
          ordem={2}
          principal
          className={`${papel} z-10 top-[27.8cqi] left-[24%] flex w-[52%] items-center gap-[2.4cqi] px-[4cqi] py-[2.8cqi] text-[4.8cqi] leading-[1.2] font-semibold whitespace-nowrap`}
        >
          <span className="size-[2.8cqi] rounded-full bg-[#1f8a5b]" />
          <span>11:00</span>
          <span className="ml-auto text-[3.9cqi] font-medium text-texto">reservado</span>
        </Peca>
      </>
    ),
  },
  Nuvem: {
    cor: 'bg-verde',
    desenho: (
      <>
        <Peca de="esquerda" ordem={0} className={`${papel} ${passo} left-[8%] w-[22%]`}>
          <Feito />
          <span>Build</span>
        </Peca>
        <Peca de="baixo" ordem={1} className={`${papel} ${passo} left-[34%] w-[23%]`}>
          <Ligacao />
          <Feito />
          <span>Testes</span>
        </Peca>
        <Peca de="direita" ordem={2} className={`${papel} ${passo} left-[61%] w-[31%]`}>
          <Ligacao />
          <Feito />
          <span>Publicação</span>
        </Peca>
        <Peca de="cima" ordem={3} principal className="absolute top-[9%] left-[27%] w-[46%] text-tinta">
          <svg viewBox="0 0 120 76" fill="none" stroke="currentColor" strokeWidth="2.4" className="block w-full">
            <path d="M30 73a22 22 0 0 1-2-44 30 30 0 0 1 57-5 24.5 24.5 0 0 1 7 49z" className="fill-papel" />
            <path d="M60 60V36M49 47l11-11 11 11" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Peca>
      </>
    ),
  },
}

/** Passo concluído da publicação. */
function Feito() {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="#1f8a5b" strokeWidth="2.2" className="size-[3.2cqi] shrink-0">
      <path d="m1.5 6.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** Traço que liga um passo ao anterior. */
function Ligacao() {
  return <span className="absolute top-1/2 right-full h-[.75cqi] w-[4cqi] -translate-y-1/2 bg-tinta" />
}

/** Tabela de banco de dados. O campo que a liga à outra fica em destaque. */
function Tabela({ nome, campos, ligado }: { nome: string; campos: string[]; ligado: string }) {
  return (
    <div className="px-[2cqi] pb-[1.6cqi] font-mono text-[3.9cqi] whitespace-nowrap">
      <div className="flex h-[10cqi] items-center px-[2cqi] font-sans text-[4.8cqi] font-semibold">{nome}</div>
      {campos.map((campo) => (
        <div
          key={campo}
          className={`flex h-[6.6cqi] items-center rounded-[1cqi] px-[2cqi] ${campo === ligado ? 'bg-azul' : 'text-texto'}`}
        >
          {campo}
        </div>
      ))}
    </div>
  )
}
