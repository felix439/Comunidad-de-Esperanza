import type { Milestone } from '@/lib/content'

/** Línea de tiempo: aquí sí hay una secuencia real (de 2013 a hoy), por eso el orden se marca. */
export function Timeline({ items }: { items: Milestone[] }) {
  return (
    <ol className="relative space-y-8 border-l border-line pl-8 sm:pl-10">
      {items.map((item) => (
        <li key={item.when} className="relative">
          <span
            aria-hidden
            className="absolute -left-[37px] top-2 block size-3 rounded-full border-2 border-accent bg-canvas sm:-left-[45px]"
          />
          <p className="text-sm font-medium text-accent">{item.when}</p>
          <h3 className="t-h3 mt-1">{item.title}</h3>
          <p className="mt-2 max-w-[60ch] text-muted">{item.text}</p>
        </li>
      ))}
    </ol>
  )
}
