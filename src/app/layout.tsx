import type { Metadata } from 'next'
import { Archivo } from 'next/font/google'
import type { ReactNode } from 'react'
import { perfil } from '@/conteudo/perfil'
import './globals.css'

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--fonte-archivo',
})

export const metadata: Metadata = {
  title: perfil.busca.titulo,
  description: perfil.busca.descricao,
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={archivo.variable}>
      <body>{children}</body>
    </html>
  )
}
