import { MapPin } from 'lucide-react'
import Link from 'next/link'
import { Container } from '@/components/container'
import { GalleryCarousel } from '@/components/gallery-carousel'
import { Timeline } from '@/components/timeline'
import { milestones, ministries, photos } from '@/lib/content'
import { site } from '@/lib/site'

export default function HomePage() {
  return (
    <>
      {/* Hero: la foto del santuario es el escenario (ver StageBackground) */}
      <section
        aria-labelledby="titulo-inicio"
        className="stage-scope flex min-h-svh items-end pb-14 pt-32 text-ink md:pb-20"
      >
        <Container>
          <h1 id="titulo-inicio" className="t-display rise max-w-[22ch]">
            Comenzamos al aire libre en 2013. Hoy somos una familia en Azua.
          </h1>
          <p className="t-lead rise rise-1 mt-6 max-w-[52ch]">
            Iglesia Comunidad de Esperanza, {site.denomination}. Te esperamos en El Prado.
          </p>
          <div className="rise rise-2 mt-8 flex flex-wrap gap-3">
            <Link href="/historia" className="btn btn-primary">
              Conoce nuestra historia
            </Link>
            <Link href="/contacto" className="btn btn-secondary">
              Cómo llegar
            </Link>
          </div>
          <p className="rise rise-3 mt-10 flex items-start gap-2 text-sm text-muted">
            <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
            <span>{site.address.line}</span>
          </p>
        </Container>
      </section>

      {/* Quiénes somos */}
      <section aria-labelledby="titulo-quienes" className="py-16 md:py-24">
        <Container>
          <div className="panel grid gap-10 p-6 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:p-14">
            <div>
              <h2 id="titulo-quienes" className="t-h2">
                Empezamos sin instrumentos, sin pulpito y sin luz las 24 horas.
              </h2>
              <div className="prose-measure mt-6 space-y-4 text-muted">
                <p>
                  La Iglesia Comunidad de Esperanza abrió el {site.foundedLabel} en el sector El Prado, con una
                  campaña evangelística al aire libre frente a su primer local. Allí aceptaron a Cristo varias
                  personas, y algunas siguen firmes hasta hoy.
                </p>
                <p>
                  Los pastores {site.pastors[0]} y {site.pastors[1]} dirigieron esos primeros pasos y continúan al
                  frente. Su legado es servicio y amor a Dios y al prójimo.
                </p>
              </div>
            </div>
            <dl className="space-y-5 self-start border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <div>
                <dt className="text-sm text-muted">Fundada</dt>
                <dd className="mt-1 font-medium">{site.foundedLabel}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Pastores</dt>
                <dd className="mt-1 font-medium">
                  {site.pastors[0]}
                  <br />
                  {site.pastors[1]}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Afiliación</dt>
                <dd className="mt-1 font-medium">{site.denomination}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Obra social</dt>
                <dd className="mt-1 font-medium">{site.foundation}</dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>

      {/* Galería */}
      <section aria-labelledby="titulo-galeria" className="py-16 md:py-24">
        <Container className="mb-8 md:mb-12">
          <h2 id="titulo-galeria" className="t-h2 max-w-[22ch]">
            Así se vive la iglesia
          </h2>
          <p className="t-lead mt-4 max-w-[56ch]">
            Cultos, celebraciones y familias que se reúnen cada semana en El Prado.
          </p>
        </Container>
        <div className="mx-auto w-full max-w-[var(--vp-wide)]">
          <GalleryCarousel photos={photos} />
        </div>
      </section>

      {/* Historia resumida */}
      <section aria-labelledby="titulo-historia" className="py-16 md:py-24">
        <Container>
          <div className="panel grid gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16 lg:p-14">
            <div>
              <h2 id="titulo-historia" className="t-h2">
                De una capilla pequeña a una iglesia organizada
              </h2>
              <p className="mt-4 max-w-[48ch] text-muted">
                Los pastores empezaron solos. Hoy hay líderes, maestros, ministerios y una fundación.
              </p>
              <Link href="/historia" className="btn btn-secondary mt-8">
                Leer la historia completa
              </Link>
            </div>
            <Timeline items={milestones} />
          </div>
        </Container>
      </section>

      {/* Ministerios */}
      <section aria-labelledby="titulo-ministerios" className="py-16 md:py-24">
        <Container>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 id="titulo-ministerios" className="t-h2 max-w-[22ch]">
              Un lugar para cada edad
            </h2>
            <Link href="/ministerios" className="btn btn-secondary">
              Ver los ministerios
            </Link>
          </div>
          <ul className="panel grid divide-y divide-line overflow-hidden sm:grid-cols-2 sm:divide-y-0">
            {ministries.map((m, i) => (
              <li
                key={m.name}
                className={`flex min-h-16 flex-col justify-center px-6 py-4 ${i >= 2 ? 'sm:border-t sm:border-line' : ''} ${i % 2 === 1 ? 'sm:border-l sm:border-line' : ''}`}
              >
                <span className="font-medium">{m.name}</span>
                {m.audience && <span className="text-sm text-muted">{m.audience}</span>}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Invitación */}
      <section aria-labelledby="titulo-visita" className="pb-20 pt-8 md:pb-28">
        <Container>
          <div className="panel flex flex-col items-start justify-between gap-8 p-8 sm:p-12 md:flex-row md:items-center">
            <div>
              <h2 id="titulo-visita" className="t-h2">
                Visítanos en El Prado
              </h2>
              <p className="mt-3 max-w-[48ch] text-muted">
                {site.address.street}, {site.address.sector}, {site.address.city}, {site.address.reference}.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Cómo llegar
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
              <Link href="/contacto" className="btn btn-secondary">
                Escríbenos
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
