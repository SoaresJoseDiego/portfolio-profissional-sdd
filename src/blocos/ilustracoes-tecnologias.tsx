import Image from 'next/image'
import type { ReactNode } from 'react'
import { Peca } from '@/blocos/montagem'
import type { Tecnologia } from '@/conteudo/perfil'

// Desenhos decorativos, só com dados fictícios. As medidas em `cqh` acompanham a altura da área, que é fixa em cada
// largura de tela. Assim, o card largo não fica mais alto que o vizinho, e o texto das peças não quebra quando a
// letra da página é ampliada.
const painel =
  'absolute rounded-[4cqh] bg-painel text-branco shadow-[inset_0_1px_0_rgb(255_255_255/0.1),0_5cqh_10cqh_-4cqh_rgb(0_0_0/0.7)]'

const codigo = 'px-[6cqh] py-[5cqh] font-mono text-[6.6cqh] leading-[1.5] whitespace-pre'
const documento = 'px-[6cqh] py-[6cqh] text-[6.6cqh] leading-[1.3] font-semibold whitespace-nowrap'

export const ilustracoes: Record<Tecnologia['nome'], ReactNode> = {
  'C#, .NET e ASP.NET': (
    <>
      <Peca de="esquerda" ordem={0} className="absolute top-[10%] left-[5%] size-[42cqh] md:left-[8%] md:size-[46cqh]">
        <Simbolo arquivo="dotnet.svg" />
      </Peca>
      <Peca
        de="cima"
        ordem={1}
        className="absolute top-[54%] left-[11%] size-[36cqh] md:top-[50%] md:left-[21%] md:size-[38cqh]"
      >
        <Simbolo arquivo="csharp.svg" />
      </Peca>
      <Peca
        de="baixo"
        ordem={2}
        principal
        className={`${painel} top-[8%] right-[5%] z-10 px-[7cqh] py-[6cqh] font-mono text-[6.8cqh] leading-[1.5] whitespace-pre md:right-[22%] md:text-[7.4cqh]`}
      >
        <div>
          app.MapGet(<span className="text-[#9cc3ee]">&quot;/livros&quot;</span>,
        </div>
        <div>{'  (Estante e) =>'}</div>
        <div>{'    e.Listar());'}</div>
      </Peca>
      <Peca
        de="direita"
        ordem={3}
        className={`${painel} right-[9%] bottom-[7%] px-[7cqh] pt-[11cqh] pb-[5cqh] font-mono text-[6.2cqh] leading-[1.6] whitespace-nowrap md:right-[7%]`}
      >
        {[
          ['GET', '/livros'],
          ['POST', '/livros'],
          ['PUT', '/livros/7'],
        ].map(([metodo, rota]) => (
          <div key={metodo} className="flex gap-[4cqh]">
            <span className="w-[16cqh] font-bold">{metodo}</span>
            <span className="text-cinza">{rota}</span>
          </div>
        ))}
      </Peca>
    </>
  ),
  'Entity Framework e Dapper': (
    <>
      <Peca
        de="esquerda"
        ordem={0}
        className={`${painel} ${codigo} top-[9%] left-[calc(50%-57cqh)] z-10 w-[53cqh]`}
      >
        <div>class Livro</div>
        <div className="text-cinza">{'  Titulo'}</div>
        <div className="text-cinza">{'  Autor'}</div>
      </Peca>
      <Peca
        de="direita"
        ordem={1}
        className={`${painel} ${codigo} top-[9%] left-[calc(50%+4cqh)] z-10 w-[53cqh]`}
      >
        <div>SELECT</div>
        <div className="text-cinza">{'  titulo'}</div>
        <div>FROM livros</div>
      </Peca>
      {/* Os dois caminhos descem até os mesmos dados. */}
      <Peca de="baixo" ordem={2} principal className="absolute top-[44%] left-[calc(50%-40cqh)] w-[80cqh] text-traco">
        <svg viewBox="0 0 80 50" fill="none" stroke="currentColor" strokeWidth="1.2" className="block w-full">
          <path d="M10 0v19a8 8 0 0 0 8 8h4M70 0v19a8 8 0 0 1-8 8h-4" strokeLinecap="round" />
          <path d="M22 14v26c0 4 8 7 18 7s18-3 18-7V14" className="fill-painel" />
          <path d="M22 23c0 4 8 7 18 7s18-3 18-7M22 31.5c0 4 8 7 18 7s18-3 18-7" />
          <ellipse cx="40" cy="14" rx="18" ry="7" className="fill-[#9cc3ee]" stroke="none" />
        </svg>
      </Peca>
    </>
  ),
  'SQL Server': (
    <>
      <Peca de="esquerda" ordem={0} className="absolute top-[7%] left-[calc(50%-57cqh)] z-10 size-[38cqh]">
        <Simbolo arquivo="sqlserver.svg" />
      </Peca>
      <Peca
        de="baixo"
        ordem={1}
        principal
        className={`${painel} top-[12%] left-[calc(50%-26cqh)] w-[80cqh] py-[3cqh] text-[6.8cqh] leading-[1.2] whitespace-nowrap`}
      >
        {/* A linha vazia fica para a que está em destaque. */}
        {[
          ['livro', 'ano'],
          ['Marés', '1998'],
          ['', ''],
          ['Vento Sul', '2011'],
          ['Areia', '2016'],
        ].map(([livro, ano], i) => (
          <div
            key={livro}
            className={`flex items-center justify-between pr-[7cqh] pl-[12cqh] ${livro ? 'h-[12.5cqh]' : 'h-[18cqh]'} ${i === 0 ? 'font-semibold' : 'text-cinza'}`}
          >
            {livro && (
              <>
                <span>{livro}</span>
                <span>{ano}</span>
              </>
            )}
          </div>
        ))}
      </Peca>
      <Peca
        de="direita"
        ordem={2}
        className="absolute top-[41.5%] left-[calc(50%-34cqh)] z-10 flex h-[15cqh] w-[92cqh] items-center justify-between rounded-[3cqh] bg-[#9cc3ee] pr-[11cqh] pl-[20cqh] text-[7.4cqh] leading-[1.2] font-semibold whitespace-nowrap text-fundo shadow-[0_5cqh_10cqh_-4cqh_rgb(0_0_0/0.7)]"
      >
        <span>Farol</span>
        <span>2004</span>
      </Peca>
    </>
  ),
  Azure: (
    <>
      <Peca de="cima" ordem={0} className="absolute top-[7%] left-[calc(50%-21cqh)] z-10 size-[42cqh]">
        <Simbolo arquivo="azure.svg" />
      </Peca>
      {/* Etapas que seguem em linha. */}
      <Peca
        de="esquerda"
        ordem={1}
        className={`${painel} top-[18%] left-[calc(50%-57cqh)] h-[22cqh] w-[42cqh]`}
      >
        <svg viewBox="0 0 42 22" fill="none" stroke="currentColor" strokeWidth="1.5" className="block size-full">
          <path d="M8 11h28" className="stroke-traco" />
          <circle cx="8" cy="11" r="3.5" className="fill-[#8fd3b0]" stroke="none" />
          <circle cx="19" cy="11" r="3.5" className="fill-[#8fd3b0]" stroke="none" />
          <circle cx="30" cy="11" r="3.5" className="fill-[#8fd3b0]" stroke="none" />
        </svg>
      </Peca>
      {/* Função: um raio, que roda quando é chamado. */}
      <Peca
        de="direita"
        ordem={2}
        className={`${painel} top-[18%] left-[calc(50%+15cqh)] flex h-[22cqh] w-[42cqh] items-center justify-end gap-[2.5cqh] pr-[6cqh] font-mono text-[7.6cqh] leading-[1.2]`}
      >
        <svg viewBox="0 0 12 16" className="h-[9cqh] fill-[#ffd166]">
          <path d="M7.5 0 1 9h4l-1 7 7-10H6.5z" />
        </svg>
        <span>f(x)</span>
      </Peca>
      <Peca
        de="baixo"
        ordem={3}
        principal
        className={`${painel} top-[55%] left-[calc(50%-40cqh)] w-[80cqh] px-[7cqh] py-[6cqh]`}
      >
        <div className="flex items-center gap-[3.5cqh] text-[8cqh] leading-[1.2] font-semibold whitespace-nowrap">
          <span className="size-[4.5cqh] rounded-full bg-[#8fd3b0]" />
          <span>No ar</span>
        </div>
        {/* Visitas ao longo do tempo. */}
        <svg viewBox="0 0 66 14" fill="none" strokeWidth="1.5" className="mt-[3cqh] block w-full stroke-[#9cc3ee]">
          <path d="M1 12c6 0 7-5 13-5s7 3 13 3 7-8 14-8 7 5 12 5 6-4 12-4" strokeLinecap="round" />
        </svg>
      </Peca>
    </>
  ),
  Angular: (
    <>
      {/* Menu e área principal são blocos soltos que formam a mesma tela. */}
      <Peca
        de="esquerda"
        ordem={0}
        className={`${painel} top-[12%] left-[calc(50%-57cqh)] flex h-[76cqh] w-[30cqh] flex-col gap-[5cqh] p-[6cqh]`}
      >
        <span className="h-[9cqh] rounded-[2cqh] bg-[#c9b8f5]" />
        <span className="h-[9cqh] rounded-[2cqh] bg-traco/40" />
        <span className="h-[9cqh] rounded-[2cqh] bg-traco/40" />
        <span className="h-[9cqh] rounded-[2cqh] bg-traco/40" />
      </Peca>
      <Peca
        de="baixo"
        ordem={1}
        principal
        className={`${painel} top-[12%] left-[calc(50%-23cqh)] grid h-[76cqh] w-[80cqh] grid-cols-2 grid-rows-[9cqh_1fr_1fr] gap-[5cqh] p-[6cqh]`}
      >
        <span className="col-span-2 w-[34cqh] rounded-[2cqh] bg-traco/40" />
        <span className="rounded-[2cqh] bg-[#c9b8f5]" />
        <span className="rounded-[2cqh] bg-[#9cc3ee]" />
        <span className="col-span-2 rounded-[2cqh] bg-traco/40" />
      </Peca>
      <Peca de="direita" ordem={2} className="absolute top-[51%] left-[calc(50%+16cqh)] z-10 size-[42cqh]">
        <Simbolo arquivo="angular.svg" />
      </Peca>
    </>
  ),
  TypeScript: (
    <>
      <Peca de="esquerda" ordem={0} className="absolute top-[8%] left-[calc(50%-54cqh)] z-10 size-[40cqh]">
        <Simbolo arquivo="typescript.svg" />
      </Peca>
      {/* As linhas vizinhas são só traços: o que importa é o campo com o tipo. */}
      <Peca
        de="baixo"
        ordem={1}
        principal
        className={`${painel} top-[32%] left-[calc(50%-46cqh)] w-[92cqh] pt-[21cqh] pb-[8cqh] font-mono text-[8.6cqh] leading-[1.3] whitespace-nowrap`}
      >
        <div className="bg-[#354459] px-[9cqh] py-[3cqh]">
          preco: <span className="text-[#9cc3ee]">number</span>
        </div>
        <div className="mt-[6cqh] ml-[9cqh] h-[4cqh] w-[38cqh] rounded-full bg-traco/40" />
      </Peca>
      <Peca
        de="direita"
        ordem={2}
        className="absolute top-[47%] left-[calc(50%+34cqh)] z-10 size-[24cqh] rounded-full bg-[#8fd3b0] text-fundo shadow-[0_5cqh_10cqh_-4cqh_rgb(0_0_0/0.7)]"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" className="block size-full">
          <path d="m7 12.5 3.5 3.5L17 9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Peca>
    </>
  ),
  JavaScript: (
    <>
      <Peca de="cima" ordem={0} className="absolute top-[8%] left-[calc(50%-55cqh)] size-[40cqh]">
        <Simbolo arquivo="javascript.svg" />
      </Peca>
      {/* Evento: um sinal que se espalha. Em ondas, para não parecer um botão. */}
      <Peca de="esquerda" ordem={1} className="absolute top-[56%] left-[calc(50%-53cqh)] size-[36cqh]">
        <svg viewBox="0 0 36 36" fill="none" strokeWidth="1.3" className="block size-full stroke-[#ffd166]">
          <circle cx="18" cy="18" r="4" className="fill-[#ffd166]" stroke="none" />
          <circle cx="18" cy="18" r="10" className="stroke-[#b79951]" />
          <circle cx="18" cy="18" r="16" className="stroke-[#645738]" />
        </svg>
      </Peca>
      {/* O mesmo bloco, antes, no meio e depois da mudança. */}
      <Peca de="direita" ordem={2} principal className="absolute top-[10%] left-[calc(50%-8cqh)] w-[64cqh]">
        <svg viewBox="0 0 64 80" fill="none" className="block w-full">
          <rect x="1" y="45" width="32" height="32" rx="4" className="stroke-traco" strokeWidth="1.2" strokeDasharray="3 3" />
          <rect x="12" y="27" width="36" height="36" rx="11" className="fill-[#6b6244]" />
          <circle cx="42" cy="23" r="21" className="fill-[#ffd166]" />
        </svg>
      </Peca>
    </>
  ),
  Flutter: (
    <>
      <Peca de="esquerda" ordem={0} className="absolute top-[28%] left-[calc(50%-56cqh)] size-[40cqh]">
        <Simbolo arquivo="flutter.svg" />
      </Peca>
      {/* O aparelho continua para baixo, fora da área. */}
      <Peca
        de="baixo"
        ordem={1}
        className="absolute top-[9%] left-[calc(50%-6cqh)] h-[110cqh] w-[54cqh] rounded-[9cqh] border-[1.6cqh] border-traco bg-painel"
      >
        <div className="mx-auto mt-[4cqh] h-[2cqh] w-[14cqh] rounded-full bg-traco" />
      </Peca>
      {/* As partes da tela, maiores que ela e sem nenhum dado. */}
      <Peca de="direita" ordem={2} principal className="absolute top-[26%] left-[calc(50%-12cqh)] z-10 w-[68cqh]">
        {['bg-[#9cc3ee]', 'bg-[#8fd3b0]', 'bg-[#c9b8f5]'].map((cor) => (
          <div
            key={cor}
            className="mb-[4cqh] flex h-[18cqh] items-center gap-[5cqh] rounded-[4cqh] bg-[#354459] px-[5cqh] shadow-[0_4cqh_8cqh_-4cqh_rgb(0_0_0/0.7)]"
          >
            <span className={`size-[9cqh] rounded-[2.5cqh] ${cor}`} />
            <span className="h-[3.4cqh] w-[34cqh] rounded-full bg-traco" />
          </div>
        ))}
      </Peca>
    </>
  ),
  'Next.js': (
    <>
      {/* Faixas escura, clara e escura, como as deste site. Só cor, sem nada que pareça uma tela. */}
      <Peca
        de="esquerda"
        ordem={0}
        className="absolute top-[12%] left-[calc(50%-57cqh)] h-[28cqh] w-[96cqh] rounded-[4cqh] bg-painel shadow-[inset_0_1px_0_rgb(255_255_255/0.1)]"
      >
        {null}
      </Peca>
      <Peca
        de="direita"
        ordem={1}
        principal
        className="absolute top-[36%] left-[calc(50%-39cqh)] z-10 h-[28cqh] w-[96cqh] rounded-[4cqh] bg-linear-to-r from-[#8fb0d6] to-[#f5f7fa] shadow-[0_5cqh_10cqh_-4cqh_rgb(0_0_0/0.7)]"
      >
        {null}
      </Peca>
      <Peca
        de="baixo"
        ordem={2}
        className="absolute top-[60%] left-[calc(50%-57cqh)] h-[28cqh] w-[96cqh] rounded-[4cqh] bg-painel shadow-[inset_0_1px_0_rgb(255_255_255/0.1)]"
      >
        {null}
      </Peca>
      <Peca de="cima" ordem={3} className="absolute top-[30%] left-[calc(50%-50cqh)] z-20 size-[40cqh]">
        <Simbolo arquivo="nextjs.svg" blocoClaro />
      </Peca>
    </>
  ),
  'Spec Kit (SDD)': (
    <>
      {/* Da esquerda para a direita: a ideia, a spec, o plano e as tarefas, e o código. */}
      <Peca
        de="esquerda"
        ordem={0}
        className="absolute top-[8%] left-[calc(50%-82cqh)] z-10 size-[38cqh] md:top-[26%] md:left-[calc(50%-115cqh)] md:size-[46cqh]"
      >
        <Simbolo arquivo="speckit.webp" />
      </Peca>
      <Peca
        de="cima"
        ordem={1}
        className={`${painel} ${documento} top-[42%] left-[calc(50%-62cqh)] w-[46cqh] md:top-[14%] md:left-[calc(50%-61cqh)] md:w-[50cqh]`}
      >
        <div>spec</div>
        <div className="mt-[4cqh] h-[3cqh] rounded-full bg-traco" />
        <div className="mt-[4cqh] h-[3cqh] w-[80%] rounded-full bg-traco" />
        <div className="mt-[4cqh] h-[3cqh] w-[55%] rounded-full bg-traco" />
      </Peca>
      <Peca
        de="baixo"
        ordem={2}
        className={`${painel} ${documento} top-[10%] left-[calc(50%-24cqh)] w-[58cqh] md:top-[36%] md:left-[calc(50%-19cqh)]`}
      >
        <div>plano e tarefas</div>
        {['w-[24cqh]', 'w-[18cqh]', 'w-[21cqh]'].map((largura) => (
          <div key={largura} className="mt-[3cqh] flex items-center gap-[3cqh]">
            <svg viewBox="0 0 12 12" fill="none" strokeWidth="2" className="size-[6cqh] stroke-[#8fd3b0]">
              <path d="m1.5 6.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className={`h-[3cqh] rounded-full bg-traco ${largura}`} />
          </div>
        ))}
      </Peca>
      <Peca
        de="direita"
        ordem={3}
        principal
        className={`${painel} ${codigo} top-[46%] left-[calc(50%+14cqh)] z-10 md:top-[20%] md:left-[calc(50%+45cqh)]`}
      >
        <div>{'soma(a, b) {'}</div>
        <div>
          {'  '}
          <span className="text-[#9cc3ee]">return</span> a + b
        </div>
        <div>{'}'}</div>
      </Peca>
    </>
  ),
}

/** Símbolo do topo, sem alteração, no mesmo bloco 3D. O arquivo só é baixado quando a seção se aproxima da tela. */
function Simbolo({ arquivo, blocoClaro = false }: { arquivo: string; blocoClaro?: boolean }) {
  return (
    <div className={`bloco ${blocoClaro ? 'bloco-claro' : ''}`}>
      <Image
        src={`/icones/${arquivo}`}
        alt=""
        width={100}
        height={100}
        unoptimized
        draggable={false}
        className="size-[70%] object-contain"
      />
    </div>
  )
}
