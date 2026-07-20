import type { Metadata } from 'next'

/* La URL de esta página incluye el nombre del cliente (?nombre=…).
   La marcamos como no indexable para que nunca aparezca en buscadores. */
export const metadata: Metadata = {
  title: 'Gracias por tu solicitud',
  robots: { index: false, follow: false, nocache: true },
}

export default function GraciasLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
