import { Competencias } from '@/blocos/competencias'
import { Entrada } from '@/blocos/entrada'
import { Tecnologias } from '@/blocos/tecnologias'
import { Topo } from '@/blocos/topo'
import { perfil } from '@/conteudo/perfil'

export default function Pagina() {
  return (
    <main>
      <Topo
        nome={perfil.nome}
        atuacao={perfil.atuacao}
        canais={perfil.canais}
        botaoDePausa={perfil.botaoDePausa}
      />
      <Entrada>
        <Competencias titulo={perfil.competencias.titulo} frases={perfil.competencias.frases} />
      </Entrada>
      <Entrada>
        <Tecnologias titulo={perfil.tecnologias.titulo} nomes={perfil.tecnologias.nomes} />
      </Entrada>
    </main>
  )
}
