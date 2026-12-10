import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Container } from '@/components/container'
import { PageHeader } from '@/components/page-header'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Nuestra historia',
  description:
    'Cómo pasamos de una campaña al aire libre en El Prado, en 2013, a una iglesia con líderes, ministerios y una fundación. La historia de la Iglesia Comunidad de Esperanza.',
  alternates: { canonical: '/historia' },
}

const challenges = [
  'No había instrumentos.',
  'No contaban con músicos.',
  'No tenían un equipo de líderes.',
  'No tenían maestros de escuela bíblica.',
  'No había pulpito.',
  'La capilla era muy pequeña y el lugar era inseguro, así que había que trasladar todo a diario.',
  'No había luz las 24 horas y los cultos se hacían con planta eléctrica.',
]

const achievements = [
  {
    title: 'Organización y espacio',
    items: [
      'Líderes, diáconos y maestros de escuela bíblica.',
      'Instrumentos, pulpito y sillas cómodas.',
      'Una oficina dentro del mismo local de la iglesia.',
      'La independencia de la iglesia.',
    ],
  },
  {
    title: 'Formación y liderazgo',
    items: [
      'Alumnos enviados al Instituto Bíblico Central.',
      'Ministros acreditados por las Asambleas de Dios.',
      'Pastores licenciados en el área secular y pastores ministros ordenados, según la ordenanza ministerial de las Asambleas de Dios.',
      'Los pastores han sido maestros del Instituto Palabra de Vida en Azua.',
      'Hoy son los líderes nacionales de los HP, los hijos de pastores, a nivel nacional.',
    ],
  },
  {
    title: 'Obra social y espiritual',
    items: [
      `La ${site.foundation}.`,
      'La inauguración del Aposento Alto, un lugar de búsqueda espiritual.',
    ],
  },
]

const projects = [
  'Viajes misioneros a distintos puntos del país y a comunidades vulnerables.',
  'Puntos de predicación en lugares delicados.',
  'Servicios al aire libre.',
  'Separación de los grupos de la iglesia: jóvenes, adultos y niños.',
]

const changes = ['Cambio de local.', 'Cambio de escenario, en varias ocasiones.', 'Cambio de sillas, dos veces.', 'Cambio de instrumentos.']

const toc = [
  { href: '#fundacion', label: 'Fundación' },
  { href: '#primeros-anios', label: 'Primeros años' },
  { href: '#con-el-tiempo', label: 'Con el tiempo' },
  { href: '#crecimiento', label: 'Crecimiento 2024–2026' },
]

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden className="mt-[0.7em] block size-1.5 shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default function HistoriaPage() {
  return (
    <>
      <PageHeader
        id="titulo-historia-pagina"
        title="Nuestra historia"
        lead="Desde el 11 de enero de 2013: cómo pasamos de una campaña al aire libre a una iglesia con líderes, ministerios y una fundación."
      />

      <Container className="pb-20 md:pb-28">
        <div className="grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-16">
          <nav aria-label="En esta página" className="hidden lg:block">
            <ul className="sticky top-28 space-y-1 border-l border-line">
              {toc.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="-ml-px flex min-h-11 items-center border-l border-transparent pl-4 text-muted transition-colors duration-150 hover:border-accent hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="panel space-y-14 p-6 sm:p-10 lg:p-14">
            <section id="fundacion" aria-labelledby="h-fundacion" className="scroll-mt-28">
              <p className="text-sm font-medium text-accent">11 de enero de 2013</p>
              <h2 id="h-fundacion" className="t-h2 mt-2">
                Fundación en El Prado
              </h2>
              <div className="prose-measure mt-6 space-y-4 text-muted">
                <p>
                  La Iglesia Comunidad de Esperanza se fundó el {site.foundedLabel}. Sus primeros pastores fueron el{' '}
                  {site.pastors[0]} y la {site.pastors[1]}, que continúan activos hoy.
                </p>
                <p>
                  Se inauguró ese mismo día en el sector El Prado, {site.address.street}, {site.address.reference},
                  con una campaña evangelística al aire libre frente a su primer local. Allí aceptaron a Cristo varias
                  personas y algunas permanecen firmes hasta hoy.
                </p>
              </div>
              <blockquote className="mt-8 max-w-[60ch] border-l-2 border-accent pl-6">
                <p className="t-h3">Un legado de amor: servicio, amor a Dios y al prójimo.</p>
                <footer className="mt-2 text-sm text-muted">El legado de nuestros pastores</footer>
              </blockquote>
            </section>

            <section id="primeros-anios" aria-labelledby="h-primeros" className="scroll-mt-28">
              <p className="text-sm font-medium text-accent">Primeros años</p>
              <h2 id="h-primeros" className="t-h2 mt-2">
                Los pastores lo hacían todo solos
              </h2>
              <p className="prose-measure mt-6 text-muted">
                La iglesia no tenía miembros activos, así que los pastores debían hacer todas las cosas por sí
                mismos. Estos fueron los principales desafíos:
              </p>
              <div className="prose-measure">
                <Bullets items={challenges} />
              </div>
            </section>

            <section id="con-el-tiempo" aria-labelledby="h-tiempo" className="scroll-mt-28">
              <p className="text-sm font-medium text-accent">Con el tiempo</p>
              <h2 id="h-tiempo" className="t-h2 mt-2">
                Lo que hemos construido
              </h2>
              <div className="mt-8 grid gap-10 md:grid-cols-2">
                {achievements.map((group) => (
                  <div key={group.title}>
                    <h3 className="t-h3">{group.title}</h3>
                    <Bullets items={group.items} />
                  </div>
                ))}
                <div>
                  <h3 className="t-h3">Proyectos y obras evangelistas</h3>
                  <Bullets items={projects} />
                </div>
                <div>
                  <h3 className="t-h3">Cambios en el camino</h3>
                  <Bullets items={changes} />
                </div>
              </div>
            </section>

            <section id="crecimiento" aria-labelledby="h-crecimiento" className="scroll-mt-28">
              <p className="text-sm font-medium text-accent">2024–2026</p>
              <h2 id="h-crecimiento" className="t-h2 mt-2">
                Los años de mayor crecimiento
              </h2>
              <p className="prose-measure mt-6 text-muted">
                Del 2024 al 2026 ha sido el tiempo de mayor crecimiento de la iglesia. Vivimos transiciones
                importantes: organizamos y separamos los grupos, recibimos nuevos miembros, hubo bautismos y
                matrimonios civiles, cambiamos el escenario, levantamos el ministerio de danza y seguimos con las
                misiones.
              </p>
              <figure className="mt-8">
                <div className="overflow-hidden rounded-2xl border border-line">
                  <Image
                    src="/images/foto-4.jpg"
                    alt="Congregación sentada durante un culto, con jóvenes de ropa oscura al fondo frente a una pantalla."
                    width={1600}
                    height={1200}
                    sizes="(min-width: 1024px) 700px, 100vw"
                    className="aspect-[4/3] w-full object-cover sm:aspect-[16/10]"
                  />
                </div>
                <figcaption className="mt-3 text-sm text-muted">La congregación reunida en un culto.</figcaption>
              </figure>
            </section>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
              <p className="font-medium">¿Quieres conocernos en persona?</p>
              <Link href="/contacto" className="btn btn-primary">
                Cómo llegar
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </>
  )
}
