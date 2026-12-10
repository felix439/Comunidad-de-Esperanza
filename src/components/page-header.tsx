import { Container } from './container'

export function PageHeader({ id, title, lead }: { id: string; title: string; lead: string }) {
  return (
    <section aria-labelledby={id} className="pb-10 pt-32 md:pb-14 md:pt-40">
      <Container>
        <h1 id={id} className="t-h1 max-w-[18ch]">
          {title}
        </h1>
        <p className="t-lead mt-5 max-w-[56ch]">{lead}</p>
      </Container>
    </section>
  )
}
