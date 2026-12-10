import { cn } from '@/lib/utils'

/** Contenedor de página: el único lugar donde se limita el ancho (1280px). */
export function Container({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div className={cn('mx-auto w-full max-w-[var(--vp-wide)] px-4 sm:px-6 lg:px-8', className)} {...props} />
  )
}
