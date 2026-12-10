import type { Metadata, Viewport } from 'next'
import { ThemeProvider } from 'next-themes'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/figtree'
import './globals.css'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { StageBackground } from '@/components/stage-background'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · Azua`,
    template: `%s · ${site.shortName}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    'iglesia en Azua',
    'Comunidad de Esperanza',
    'Asamblea de Dios',
    'Río de Vida',
    'El Prado',
    'iglesia cristiana República Dominicana',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'es_DO',
    siteName: site.name,
    title: site.name,
    description: site.description,
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: `${site.name}, ${site.denomination}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.name,
    description: site.description,
    images: ['/og.jpg'],
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5f7fa' },
    { media: '(prefers-color-scheme: dark)', color: '#0c141f' },
  ],
  width: 'device-width',
  initialScale: 1,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Church',
  name: site.name,
  alternateName: site.denomination,
  description: site.description,
  url: site.url,
  foundingDate: site.founded,
  logo: `${site.url}/brand/logo-full.svg`,
  image: `${site.url}/og.jpg`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${site.address.street}, ${site.address.sector}`,
    addressLocality: site.address.city,
    addressCountry: site.address.country,
  },
  parentOrganization: { '@type': 'Organization', name: 'Asambleas de Dios' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-DO" suppressHydrationWarning>
      <body className="min-h-svh antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <a href="#contenido" className="skip-link">
            Saltar al contenido
          </a>
          <StageBackground />
          <SiteHeader />
          <main id="contenido" className="relative z-10">
            {children}
          </main>
          <SiteFooter />
        </ThemeProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  )
}
