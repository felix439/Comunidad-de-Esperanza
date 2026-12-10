import type { Ministry, Photo } from '@/types'

/** Para agregar fotos al carrusel: copia el archivo a /public/images y añade un objeto aquí. */
export const photos: Photo[] = [
  {
    src: '/images/foto-1.jpg',
    width: 1280,
    height: 960,
    title: 'Celebrando en comunidad',
    caption:
      'Un grupo de la congregación, vestido de blanco, junto al pastor en el santuario.',
    alt: 'Un pastor habla con un micrófono frente a un grupo de personas vestidas de blanco; algunas sostienen macetas con flores. Detrás se ve el logo iluminado de la iglesia.',
  },
  {
    src: '/images/foto-2.jpg',
    width: 828,
    height: 636,
    title: 'Familia de la iglesia',
    caption: 'Hermanos reunidos con una bebé recién nacida, ante el logo de la iglesia.',
    alt: 'Ocho personas sonríen en el santuario junto al pastor, que sostiene a una bebé. Un niño en primer plano sostiene un certificado.',
  },
  {
    src: '/images/foto-4.jpg',
    width: 1600,
    height: 1200,
    title: 'Tiempo de intercesión',
    caption: 'La congregación en un culto; en la pantalla se anuncia la intercesión.',
    alt: 'Congregación sentada durante un culto. Al fondo, dos jóvenes con ropa oscura y falda lila frente a una pantalla que dice Intercesión.',
  },
]

export const ministries: Ministry[] = [
  {
    name: 'Escuela Bíblica',
    description: 'Enseñanza bíblica a cargo de los maestros de la iglesia.',
  },
  {
    name: 'Ministerio de adoración',
    description: 'Música y alabanza en los cultos.',
  },
  {
    name: 'Ministerio de danza',
    description: 'Se levantó durante los años de mayor crecimiento, 2024–2026.',
  },
  {
    name: 'Atalayas',
    description: 'Ministerio de oración e intercesión.',
  },
  {
    name: 'Misiones',
    description: 'Viajes misioneros a distintos puntos del país y a comunidades vulnerables.',
  },
  {
    name: 'Esforzadas',
    audience: 'Damas',
    description: 'Ministerio de las mujeres de la iglesia.',
  },
  {
    name: 'Hombres de Honor',
    audience: 'Caballeros',
    description: 'Ministerio de los hombres de la iglesia.',
  },
  {
    name: 'Jesús Refugio Seguro',
    audience: 'Jóvenes',
    description: 'Ministerio de los jóvenes de la iglesia.',
  },
]

export type Milestone = { when: string; title: string; text: string }

/** Hitos resumidos para la página de inicio. El detalle completo está en /historia. */
export const milestones: Milestone[] = [
  {
    when: '2013',
    title: 'Un culto al aire libre en El Prado',
    text: 'El 11 de enero de 2013 la iglesia nació con una campaña evangelística frente a su primer local.',
  },
  {
    when: 'Primeros años',
    title: 'Los pastores lo hacían todo solos',
    text: 'Sin miembros activos, sin instrumentos, sin pulpito y con cultos a la luz de una planta eléctrica.',
  },
  {
    when: 'Con el tiempo',
    title: 'Líderes, maestros, local y fundación',
    text: 'Hoy la iglesia es independiente, cuenta con líderes, diáconos y maestros, y tiene la Fundación Zapatitos de Seda.',
  },
  {
    when: '2024–2026',
    title: 'Los años de mayor crecimiento',
    text: 'Nuevos miembros, bautismos, matrimonios civiles, el ministerio de danza y más misiones.',
  },
]
