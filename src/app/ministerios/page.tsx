import type { Metadata } from 'next'
import Link from 'next/link'
import { Container } from '@/components/container'
import { PageHeader } from '@/components/page-header'
import { ministries } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Ministerios',
  description:
    'Escuela Bíblica, adoración, danza, atalayas, misiones y los ministerios de damas, caballeros y jóvenes de la Iglesia Comunidad de Esperanza en Azua.',
  alternates: { canonical: '/ministerios' },
}

export default function MinisteriosPage() {
  return (
    <>
      <PageHeader
        id="titulo-ministerios-pagina"
        title="Ministerios"
        lead="Grupos donde niños, jóvenes y adultos aprenden, sirven y oran juntos."
      />

      <Container className="pb-20 md:pb-28">
        <ul className="panel divide-y divide-line overflow-hidden">
          {ministries.map((m) => (
            <li key={m.name} className="grid gap-1 px-6 py-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] sm:gap-10 sm:px-10">
              <div>
                <h2 className="t-h3">{m.name}</h2>
                {m.audience && <p className="mt-1 text-sm font-medium text-accent">{m.audience}</p>}
              </div>
              <p className="text-muted">{m.description}</p>
            </li>
          ))}
        </ul>

        <div className="panel mt-10 flex flex-wrap items-center justify-between gap-4 p-6 sm:p-8">
          <p className="max-w-[48ch] font-medium">¿Quieres saber en qué ministerio puedes servir?</p>
          <Link href="/contacto" className="btn btn-primary">
            Escríbenos
          </Link>
        </div>
      </Container>
    </>
  )
}
