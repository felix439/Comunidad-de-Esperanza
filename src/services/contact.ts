import type { ContactValues } from '@/lib/contact-schema'

export type ContactResult = { ok: true } | { ok: false; message: string }

export async function sendContact(values: ContactValues): Promise<ContactResult> {
  try {
    const res = await fetch('/api/contacto', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    })
    if (res.ok) return { ok: true }
    const data = (await res.json().catch(() => null)) as { message?: string } | null
    return {
      ok: false,
      message: data?.message ?? 'No pudimos enviar el mensaje. Inténtalo de nuevo en unos minutos.',
    }
  } catch {
    return {
      ok: false,
      message: 'No hay conexión con el servidor. Revisa tu internet y vuelve a intentarlo.',
    }
  }
}
