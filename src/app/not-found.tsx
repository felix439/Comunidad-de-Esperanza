import Link from 'next/link'
import { Container } from '@/components/container'

export default function NotFound() {
  return (
    <section aria-labelledby="titulo-404" className="pb-24 pt-40">
      <Container>
        <div className="panel max-w-2xl p-8 sm:p-12">
          <h1 id="titulo-404" className="t-h1">
            No encontramos esa página
          </h1>
          <p className="t-lead mt-4">Puede que la dirección haya cambiado. Vuelve al inicio para seguir explorando.</p>
          <Link href="/" className="btn btn-primary mt-8">
            Ir al inicio
          </Link>
        </div>
      </Container>
    </section>
  )
}
