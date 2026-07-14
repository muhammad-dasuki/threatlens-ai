// We always import React at the top of every component file
import React from 'react'

// The component is just a function that receives props and returns UI
// We destructure the props directly in the function signature
export default function StatCard({ label, value, accent }) {
  return (
    <div
      style={{
        // Card background and shape
        background:   'var(--surface)',
        border:       '1px solid var(--border)',
        borderRadius: 8,
        padding:      '16px 20px',

        // The coloured top border — uses whatever colour was passed in
        borderTop: `3px solid ${accent}`,
      }}
    >
      {/* The label — small uppercase text above the number */}
      <div
        style={{
          fontSize:      11,
          letterSpacing: 1.5,
          color:         'var(--muted)',
          marginBottom:  8,
          textTransform: 'uppercase',
          fontFamily:    'Share Tech Mono, monospace',
        }}
      >
        {label}
      </div>

      {/* The big number — coloured to match the accent */}
      <div
        style={{
          fontSize:   32,
          fontWeight: 700,
          color:      accent,
          lineHeight: 1,
        }}
      >
        {value}
      </div>
    </div>
  )
}