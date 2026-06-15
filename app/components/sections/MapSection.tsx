'use client'

import { useEffect, useRef } from 'react'
import { setOptions, importLibrary } from '@googlemaps/js-api-loader'


// 1. Tell TypeScript that google exists on the window object
declare global {
  interface Window {
    google: any;
  }
}

export default function MapSection() {
  const mapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY
  if (!apiKey || !mapRef.current) return

  // ✅ 1. Set your options globally once
  setOptions({
    apiKey: apiKey,
    version: "weekly",
  } as any)

  const initMap = async () => {
  try {
    const { Map } = await importLibrary("maps") as google.maps.MapsLibrary
    const { AdvancedMarkerElement, PinElement } = await importLibrary("marker") as google.maps.MarkerLibrary

    const position = { lat: 6.0258, lng: 80.2175 } // Galle

    const map = new Map(mapRef.current!, {
      center: position,
      zoom: 14,
      // Use this specific Demo ID to bypass the error during development
      mapId: "4504f99051353174", 
      disableDefaultUI: true,
    });

    // ✅ FIXED: Create the pin without using .element
    const pin = new PinElement({
      background: '#c9a84c',
      borderColor: '#fff',
      glyphColor: '#fff',
    })

    // ✅ FIXED: Pass 'pin' directly, NOT 'pin.element'
    new AdvancedMarkerElement({
      map,
      position: position,
      title: 'Gayan622 — Galle',
      content: pin, 
    })
  } catch (error) {
    console.error("Maps error:", error)
  }
}

  initMap()
}, [])

  return (
    <div 
      ref={mapRef} 
      style={{ width: "100%", height: "400px", borderRadius: "8px" }} 
    />
  )
}