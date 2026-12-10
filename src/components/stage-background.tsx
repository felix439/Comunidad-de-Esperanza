'use client'

import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

/**
 * La foto del santuario queda fija detrás de todo el sitio, como un escenario.
 * En Inicio, el scroll la va cubriendo; en las demás páginas queda tenue.
 * Con movimiento reducido no hay zoom ni degradado continuo: un solo cambio de opacidad.
 */
export function StageBackground() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const [vh, setVh] = useState(800)
  const [passed, setPassed] = useState(false)

  useEffect(() => {
    const update = () => setVh(window.innerHeight)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  useMotionValueEvent(scrollY, 'change', (y) => setPassed(y > vh * 0.45))

  const range = [0, vh * 0.7]
  const washScroll = useTransform(scrollY, range, [0, 0.88])
  const scrimScroll = useTransform(scrollY, range, [1, 0])
  const zoom = useTransform(scrollY, [0, vh * 2], [1, 1.08])

  const innerWash = 0.9
  const washOpacity = !isHome ? innerWash : reduce ? (passed ? 0.88 : 0) : washScroll
  const scrimOpacity = !isHome ? 0 : reduce ? (passed ? 0 : 1) : scrimScroll

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 h-[100lvh] overflow-hidden bg-canvas">
      <motion.div className="absolute inset-0" style={{ scale: reduce || !isHome ? 1 : zoom }}>
        <Image
          src="/images/fondo-santuario.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_28%]"
        />
      </motion.div>
      <motion.div
        className="absolute inset-0 bg-[linear-gradient(180deg,rgb(7_14_24/0.62)_0%,rgb(7_14_24/0.46)_38%,rgb(7_14_24/0.9)_100%)]"
        style={{ opacity: scrimOpacity }}
        transition={{ duration: 0.1 }}
      />
      <motion.div
        className="absolute inset-0 bg-canvas"
        style={{ opacity: washOpacity }}
        transition={{ duration: 0.1 }}
      />
    </div>
  )
}
