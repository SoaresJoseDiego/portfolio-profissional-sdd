'use client'

import { MotionConfig, motion } from 'motion/react'
import type { ReactNode } from 'react'

// Move só a posição, nunca a transparência: sem JavaScript, o conteúdo continua visível.
// A classe `entrada` é usada em `globals.css` para anular o movimento quando o sistema pede.
export function Entrada({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="entrada"
        initial={{ y: 28 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  )
}
