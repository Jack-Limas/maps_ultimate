'use client'

import dynamic from 'next/dynamic'
import { useMemo } from 'react'

// dynamic import de componentes de react-leaflet
const MapContainer = dynamic(() => import('react-leaflet').then(m => m.MapContainer), { ssr: false })
const TileLayer = dynamic(() => import('react-leaflet').then(m => m.TileLayer), { ssr: false })
const Polyline = dynamic(() => import('react-leaflet').then(m => m.Polyline), { ssr: false })
const Marker = dynamic(() => import('react-leaflet').then(m => m.Marker), { ssr: false })
const Popup = dynamic(() => import('react-leaflet').then(m => m.Popup), { ssr: false })
const L = typeof window !== 'undefined' ? require('leaflet') : null

export default function MapRoute() {
  // ruta de ejemplo (lat, lng)
  const route = useMemo(() => [
    [1.2136, -77.2811],
    [1.2140, -77.2806],
    [1.2146, -77.2809],
    [1.2156, -77.2814],
    [1.2160, -77.2818],
  ], [])

  // iconos inline SVG como data URI (inicio y fin)
  const startIcon = L ? new L.Icon({
    iconUrl: 'data:image/svg+xml;utf8,' + encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="11" fill="#ffffff" stroke="#ffb01a" stroke-width="2"/>
        <circle cx="12" cy="12" r="5" fill="#ffb01a"/>
      </svg>
    `),
    iconSize: [36,36],
    iconAnchor: [18,36],
  }) : null

  const endIcon = L ? new L.Icon({
    iconUrl: 'data:image/svg+xml;utf8,' + encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 24 24">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#ffffff" stroke="#0ea5a4" stroke-width="2"/>
        <circle cx="12" cy="9" r="3" fill="#0ea5a4"/>
      </svg>
    `),
    iconSize: [34,34],
    iconAnchor: [17,34],
  }) : null

  return (
    <figure className="w-[340px] h-[420px] rounded-3xl overflow-hidden card-shadow relative bg-white">
      <MapContainer center={route[1]} zoom={16} scrollWheelZoom={false} className="h-full w-full">
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Polyline positions={route} pathOptions={{ color: '#ffb01a', weight: 5, opacity: 0.98 }} />
        {startIcon && <Marker position={route[0]} icon={startIcon}><Popup>Inicio</Popup></Marker>}
        {endIcon && <Marker position={route[route.length - 1]} icon={endIcon}><Popup>Meta</Popup></Marker>}
      </MapContainer>
    </figure>
  )
}
