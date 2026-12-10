import { NextResponse } from 'next/server'
import { contactSchema } from '@/lib/contact-schema'

export const runtime = 'nodejs'

export async function POST(req: Request) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json(
      { message: 'No pudimos leer tu mensaje. Recarga la página e inténtalo de nuevo.' },
      { status: 400 },
    )
  }

  const parsed = contactSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { message: 'Revisa los campos marcados en el formulario e inténtalo otra vez.' },
      { status: 422 },
    )
  }

  // Campo trampa lleno: responder “ok” sin guardar nada.
  if (parsed.data.website) return NextResponse.json({ ok: true })

  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_PUBLISHABLE_KEY
  if (!url || !key) {
    return NextResponse.json(
      {
        message:
          'El formulario todavía no está conectado. Visítanos en la dirección de esta página y con gusto te atendemos.',
      },
      { status: 503 },
    )
  }

  const { name, contact, message } = parsed.data
  try {
    // La tabla solo acepta inserciones desde la clave pública (RLS); nadie puede leerla desde la web.
    const res = await fetch(`${url}/rest/v1/contact_messages`, {
      method: 'POST',
      headers: {
        apikey: key,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({ name, contact, message }),
    })
    if (!res.ok) throw new Error(`Supabase ${res.status}`)
  } catch {
    return NextResponse.json(
      { message: 'No pudimos guardar tu mensaje. Inténtalo de nuevo en unos minutos.' },
      { status: 502 },
    )
  }

  return NextResponse.json({ ok: true })
}
