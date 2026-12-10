import Link from 'next/link'
import { nav, site } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-line bg-surface">
      <div className="mx-auto grid w-full max-w-[var(--vp-wide)] gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div className="space-y-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-full.svg" alt={`${site.name}, ${site.denomination}`} width={220} height={116} className="h-auto w-56 dark:hidden" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-full-dark.svg" alt={`${site.name}, ${site.denomination}`} width={220} height={116} className="hidden h-auto w-56 dark:block" />
        </div>

        <nav aria-label="Pie de página">
          <h2 className="t-h3 mb-3">Páginas</h2>
          <ul className="space-y-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center text-muted hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="t-h3 mb-3">Dónde estamos</h2>
          <address className="space-y-1 not-italic text-muted">
            <p>{site.address.street}</p>
            <p>
              {site.address.sector[0]?.toUpperCase()}
              {site.address.sector.slice(1)}, {site.address.city}
            </p>
            <p>{site.address.reference[0]?.toUpperCase()}{site.address.reference.slice(1)}</p>
          </address>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-11 items-center font-medium text-accent underline underline-offset-4"
          >
            Abrir en Google Maps
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto w-full max-w-[var(--vp-wide)] px-4 py-6 text-sm text-muted sm:px-6 lg:px-8">
          © {new Date().getFullYear()} {site.name}. {site.denomination}, Azua, República Dominicana.
        </p>
      </div>
    </footer>
  )
}
