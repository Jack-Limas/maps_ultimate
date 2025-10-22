import './globals.css'
import 'leaflet/dist/leaflet.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Fitness Map',
  description: 'App de rutas con OpenStreetMap',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-[#F9EACB] min-h-screen flex items-center justify-center">
        {children}
      </body>
    </html>
  )
}
