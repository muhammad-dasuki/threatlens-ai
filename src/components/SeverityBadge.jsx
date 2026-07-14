import React from 'react'

// The colour map — each severity level has 3 values:
// bg     = the faint background colour of the badge
// color  = the text colour
// border = the subtle border colour around the badge
const COLORS = {
  critical: {
    bg:     'rgba(244, 63, 94, 0.12)',
    color:  '#f43f5e',
    border: 'rgba(244, 63, 94, 0.3)',
  },
  high: {
    bg:     'rgba(251, 146, 60, 0.12)',
    color:  '#fb923c',
    border: 'rgba(251, 146, 60, 0.3)',
  },
  medium: {
    bg:     'rgba(251, 191, 36, 0.12)',
    color:  '#fbbf24',
    border: 'rgba(251, 191, 36, 0.3)',
  },
  low: {
    bg:     'rgba(56, 189, 248, 0.1)',
    color:  '#38bdf8',
    border: 'rgba(56, 189, 248, 0.2)',
  },
}

// The component receives one prop — severity
// It looks it up in the COLORS map above
export default function SeverityBadge({ severity }) {

  // Look up the colours for this severity level
  // If something unknown is passed in, fall back to 'low' colours
  const c = COLORS[severity] || COLORS.low

  return (
    <span
      style={{
        background:  c.bg,
        color:       c.color,
        border:      `1px solid ${c.border}`,

        // Shape and spacing
        padding:      '2px 8px',
        borderRadius: 3,

        // Text styling
        fontSize:      10,
        fontFamily:    'Share Tech Mono, monospace',
        letterSpacing: 1,
        whiteSpace:    'nowrap',
      }}
    >
      {/* Show the severity in all caps — toUpperCase() converts critical to CRITICAL */}
      {severity.toUpperCase()}
    </span>
  )
}