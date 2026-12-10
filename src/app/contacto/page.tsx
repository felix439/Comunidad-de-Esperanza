import { MapPin } from 'lucide-react'
import type { Metadata } from 'next'
import { Container } from '@/components/container'
import { ContactForm } from '@/components/contact-form'
import { PageHeader } from '@/components/page-header'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contacto',
  description: `Cómo llegar a la Iglesia Comunidad de Esperanza: ${site.address.line}, ${site.address.reference}.`,
  alternates: { canonical: '/contacto' },
}

export default function ContactoPage() {
  return (
    <>
      <PageHeader
        id="titulo-contacto"
        title="Contacto"
        lead="Visítanos o escríbenos. Con gusto te respondemos."
      />

      <Container className="pb-20 md:pb-28">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
          <section aria-labelledby="h-donde" className="panel self-start p-6 sm:p-10">
            <h2 id="h-donde" className="t-h2">
              Dónde estamos
            </h2>
            <address className="mt-6 flex gap-3 not-italic">
              <MapPin className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
              <div className="space-y-1">
                <p className="font-medium">{site.address.street}</p>
                <p className="text-muted">
                  Sector El Prado, {site.address.city}, República Dominicana
                </p>
                <p className="text-muted">Frente al colmado de Calmito</p>
              </div>
            </address>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-8"
            >
              Abrir en Google Maps
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          </section>

          <section aria-labelledby="h-escribenos">
            <h2 id="h-escribenos" className="t-h2 mb-6">
              Escríbenos
            </h2>
            <ContactForm />
          </section>
        </div>
      </Container>
    </>
  )
}
