import { Competencias } from '@/blocos/competencias'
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
      <Competencias titulo={perfil.competencias.titulo} cards={perfil.competencias.cards} />
      <Tecnologias titulo={perfil.tecnologias.titulo} itens={perfil.tecnologias.itens} />
    </main>
  )
}
