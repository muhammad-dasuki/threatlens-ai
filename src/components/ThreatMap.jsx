import React, { useEffect, useRef } from 'react'

// We import Leaflet directly instead of react-leaflet
// because it gives us more control over the map styling
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fake attack origins — these represent real cities
// where cyber attacks commonly originate from
const ATTACK_ORIGINS = [
  { lat: 39.9042,  lng: 116.4074, city: 'Beijing',       count: 47 },
  { lat: 55.7558,  lng: 37.6173,  city: 'Moscow',        count: 38 },
  { lat: 40.7128,  lng: -74.0060, city: 'New York',      count: 29 },
  { lat: 51.5074,  lng: -0.1278,  city: 'London',        count: 21 },
  { lat: 35.6762,  lng: 139.6503, city: 'Tokyo',         count: 18 },
  { lat: 48.8566,  lng: 2.3522,   city: 'Paris',         count: 15 },
  { lat: 28.6139,  lng: 77.2090,  city: 'New Delhi',     count: 24 },
  { lat: -23.5505, lng: -46.6333, city: 'São Paulo',     count: 12 },
  { lat: 6.5244,   lng: 3.3792,   city: 'Lagos',         count: 9  },
  { lat: 37.5665,  lng: 126.9780, city: 'Seoul',         count: 31 },
  { lat: 52.5200,  lng: 13.4050,  city: 'Berlin',        count: 14 },
  { lat: 31.2304,  lng: 121.4737, city: 'Shanghai',      count: 42 },
  { lat: 19.0760,  lng: 72.8777,  city: 'Mumbai',        count: 17 },
  { lat: 25.2048,  lng: 55.2708,  city: 'Dubai',         count: 11 },
  { lat: -33.8688, lng: 151.2093, city: 'Sydney',        count: 8  },
  { lat: 41.0082,  lng: 28.9784,  city: 'Istanbul',      count: 16 },
  { lat: 10.5105,  lng: 7.4165,   city: 'Zaria',         count: 3  },
]

// Target — our monitored system location (Zaria, Nigeria)
const TARGET = { lat: 10.5105, lng: 7.4165 }

export default function ThreatMap() {
  const mapRef    = useRef(null)
  const mapObj    = useRef(null)

  useEffect(() => {
    // Only initialise the map once
    if (mapObj.current) return

    // Create the Leaflet map
    mapObj.current = L.map(mapRef.current, {
      center:          [20, 10],
      zoom:            2,
      zoomControl:     true,
      scrollWheelZoom: false,
      attributionControl: false,
    })

    // Use a dark tile layer from CartoDB — perfect for our dark theme
    L.tileLayer(
      'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
      { subdomains: 'abcd', maxZoom: 6 }
    ).addTo(mapObj.current)

    // Add the target marker — our system being monitored
    const targetIcon = L.divIcon({
      className: '',
      html: `
        <div style="
          width: 14px; height: 14px;
          background: #34d399;
          border: 2px solid #34d399;
          border-radius: 50%;
          box-shadow: 0 0 12px #34d399, 0 0 24px rgba(52,211,153,0.4);
        "></div>
      `,
      iconSize:   [14, 14],
      iconAnchor: [7, 7],
    })

    L.marker([TARGET.lat, TARGET.lng], { icon: targetIcon })
      .addTo(mapObj.current)
      .bindPopup('<b style="color:#34d399">Your System — Zaria, Nigeria</b><br>Monitored target')

    // Add attack origin markers and lines to target
    ATTACK_ORIGINS.forEach(origin => {
      // Skip Zaria itself as an attacker
      if (origin.city === 'Zaria') return

      // Size the dot based on attack count
      const size = Math.min(6 + origin.count * 0.2, 16)

      // Red pulsing dot for each attack origin
      const attackIcon = L.divIcon({
        className: '',
        html: `
          <div style="
            width: ${size}px; height: ${size}px;
            background: #f43f5e;
            border-radius: 50%;
            box-shadow: 0 0 8px #f43f5e, 0 0 16px rgba(244,63,94,0.3);
            opacity: 0.85;
          "></div>
        `,
        iconSize:   [size, size],
        iconAnchor: [size / 2, size / 2],
      })

      L.marker([origin.lat, origin.lng], { icon: attackIcon })
        .addTo(mapObj.current)
        .bindPopup(`
          <b style="color:#f43f5e">${origin.city}</b><br>
          ${origin.count} attacks detected
        `)

      // Draw a line from attack origin to target
      L.polyline(
        [[origin.lat, origin.lng], [TARGET.lat, TARGET.lng]],
        {
          color:   '#f43f5e',
          weight:  0.5,
          opacity: 0.25,
        }
      ).addTo(mapObj.current)
    })

    // Cleanup on unmount
    return () => {
      if (mapObj.current) {
        mapObj.current.remove()
        mapObj.current = null
      }
    }
  }, [])

  return (
    <div style={{
      background:   'var(--surface)',
      border:       '1px solid var(--border)',
      borderRadius: 8,
      overflow:     'hidden',
    }}>
      {/* ── Header ──────────────────────────────── */}
      <div style={{
        padding:        '12px 16px',
        borderBottom:   '1px solid var(--border)',
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{
            background:    'rgba(244, 63, 94, 0.1)',
            border:        '1px solid rgba(244, 63, 94, 0.25)',
            color:         'var(--red)',
            fontSize:      9,
            fontFamily:    'Share Tech Mono, monospace',
            letterSpacing: 2,
            padding:       '3px 8px',
            borderRadius:  3,
          }}>
            ● GLOBAL THREAT MAP
          </span>
        </div>
        <div style={{
          display:    'flex',
          alignItems: 'center',
          gap:        16,
          fontSize:   10,
          fontFamily: 'Share Tech Mono, monospace',
          color:      'var(--muted)',
        }}>
          <span>
            <span style={{
              display:      'inline-block',
              width:        7, height: 7,
              borderRadius: '50%',
              background:   'var(--red)',
              marginRight:  5,
              boxShadow:    '0 0 4px var(--red)',
            }}/>
            ATTACK ORIGIN
          </span>
          <span>
            <span style={{
              display:      'inline-block',
              width:        7, height: 7,
              borderRadius: '50%',
              background:   'var(--green)',
              marginRight:  5,
              boxShadow:    '0 0 4px var(--green)',
            }}/>
            YOUR SYSTEM
          </span>
        </div>
      </div>

      {/* ── Map ─────────────────────────────────── */}
      <div
        ref={mapRef}
        style={{ height: 320, width: '100%' }}
      />

      {/* ── Footer ──────────────────────────────── */}
      <div style={{
        padding:    '8px 16px',
        borderTop:  '1px solid var(--border)',
        fontSize:   10,
        color:      'var(--muted)',
        fontFamily: 'Share Tech Mono, monospace',
        display:    'flex',
        justifyContent: 'space-between',
      }}>
        <span>{ATTACK_ORIGINS.length - 1} active attack origins detected</span>
        <span>Target: Zaria, Nigeria · Click any dot for details</span>
      </div>
    </div>
  )
}