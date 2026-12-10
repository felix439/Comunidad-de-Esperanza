'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { contactSchema, type ContactValues } from '@/lib/contact-schema'
import { sendContact } from '@/services/contact'

type Status = 'idle' | 'sent' | 'error'

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: { name: '', contact: '', message: '', website: '' },
  })

  const onSubmit = async (values: ContactValues) => {
    setStatus('idle')
    const result = await sendContact(values)
    if (result.ok) {
      setStatus('sent')
      reset()
    } else {
      setServerError(result.message)
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="panel p-8">
        <CheckCircle2 className="size-8 text-accent" aria-hidden />
        <h2 className="t-h3 mt-4">Mensaje enviado</h2>
        <p className="mt-2 text-muted">Gracias por escribirnos. Te responderemos por el medio que dejaste.</p>
        <button type="button" className="btn btn-secondary mt-6" onClick={() => setStatus('idle')}>
          Enviar otro mensaje
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="panel space-y-6 p-6 sm:p-8">
      <div>
        <label htmlFor="name" className="mb-2 block font-medium">
          Nombre
        </label>
        <input
          id="name"
          autoComplete="name"
          className="field"
          aria-invalid={errors.name ? 'true' : 'false'}
          aria-describedby={errors.name ? 'name-error' : undefined}
          {...register('name')}
        />
        {errors.name && (
          <p id="name-error" className="mt-2 text-sm text-[#b42318] dark:text-[#fda29b]">
            {errors.name.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact" className="mb-2 block font-medium">
          Correo o teléfono
        </label>
        <input
          id="contact"
          autoComplete="email"
          className="field"
          aria-invalid={errors.contact ? 'true' : 'false'}
          aria-describedby={errors.contact ? 'contact-error' : 'contact-hint'}
          {...register('contact')}
        />
        {errors.contact ? (
          <p id="contact-error" className="mt-2 text-sm text-[#b42318] dark:text-[#fda29b]">
            {errors.contact.message}
          </p>
        ) : (
          <p id="contact-hint" className="mt-2 text-sm text-muted">
            Lo usamos solo para responderte.
          </p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block font-medium">
          Mensaje
        </label>
        <textarea
          id="message"
          rows={5}
          className="field resize-y"
          aria-invalid={errors.message ? 'true' : 'false'}
          aria-describedby={errors.message ? 'message-error' : undefined}
          {...register('message')}
        />
        {errors.message && (
          <p id="message-error" className="mt-2 text-sm text-[#b42318] dark:text-[#fda29b]">
            {errors.message.message}
          </p>
        )}
      </div>

      {/* Campo trampa para bots */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label htmlFor="website">No llenes este campo</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      {status === 'error' && (
        <p role="alert" className="rounded-xl border border-[#b42318]/40 bg-[#b42318]/5 p-4 text-[#b42318] dark:border-[#fda29b]/40 dark:text-[#fda29b]">
          {serverError}
        </p>
      )}

      <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="size-4 animate-spin motion-reduce:animate-none" aria-hidden />}
        {isSubmitting ? 'Enviando…' : 'Enviar mensaje'}
      </button>
    </form>
  )
}
