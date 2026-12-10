import type { NavItem } from '@/types'

const addressLine = 'C/ Francisco Alberto Caamaño, sector El Prado, Azua'

export const site = {
  name: 'Iglesia Comunidad de Esperanza',
  shortName: 'Comunidad de Esperanza',
  denomination: 'Asamblea de Dios Río de Vida',
  description:
    'Iglesia Comunidad de Esperanza, Asamblea de Dios Río de Vida, en El Prado, Azua. Fundada el 11 de enero de 2013. Conoce nuestra historia, ministerios y cómo visitarnos.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  founded: '2013-01-11',
  foundedLabel: '11 de enero de 2013',
  address: {
    street: 'C/ Francisco Alberto Caamaño',
    sector: 'sector El Prado',
    city: 'Azua',
    region: 'Azua',
    country: 'DO',
    reference: 'frente al colmado de Calmito',
    line: addressLine,
  },
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'C/ Francisco Alberto Caamaño, El Prado, Azua, República Dominicana',
  )}`,
  pastors: ['Lic. Misael Mejía Melo', 'Lic. Leidy Rosalynd Sánchez Santana'],
  foundation: 'Fundación Zapatitos de Seda',
} as const

export const nav: NavItem[] = [
  { href: '/', label: 'Inicio' },
  { href: '/historia', label: 'Historia' },
  { href: '/ministerios', label: 'Ministerios' },
  { href: '/contacto', label: 'Contacto' },
]
