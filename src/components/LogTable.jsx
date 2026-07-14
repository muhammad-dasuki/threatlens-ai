import React from 'react'
import SeverityBadge from './SeverityBadge.jsx'

// This component receives 3 props:
// logs     — the array of log objects to display
// selected — the currently selected log (so we can highlight it)
// onSelect — a function to call when a row is clicked
export default function LogTable({ logs, selected, onSelect }) {
  return (
    <div style={{
      background:    'var(--surface)',
      border:        '1px solid var(--border)',
      borderRadius:  8,
      overflow:      'hidden',
    }}>

      {/* ── Table Header Row ────────────────────────── */}
      <div style={{
        display:             'grid',
        gridTemplateColumns: '90px 140px 1fr 90px',
        padding:             '8px 16px',
        borderBottom:        '1px solid var(--border)',
        fontSize:            10,
        letterSpacing:       1.5,
        color:               'var(--muted)',
        fontFamily:          'Share Tech Mono, monospace',
      }}>
        <span>TIME</span>
        <span>IP ADDRESS</span>
        <span>EVENT</span>
        <span>SEVERITY</span>
      </div>

      {/* ── Table Body ──────────────────────────────── */}
      {/* maxHeight + overflowY makes it scrollable when logs fill up */}
      <div style={{ maxHeight: 280, overflowY: 'auto' }}>
        {logs.map(log => (
          <div
            key={log.id}
            onClick={() => onSelect(log)}
            style={{
              display:             'grid',
              gridTemplateColumns: '90px 140px 1fr 90px',
              padding:             '10px 16px',
              borderBottom:        '1px solid rgba(31, 46, 69, 0.5)',
              cursor:              'pointer',
              alignItems:          'center',

              // Highlight the selected row with a cyan left border
              // and a subtle background tint
              background:  selected?.id === log.id
                ? 'rgba(56, 189, 248, 0.06)'
                : 'transparent',
              borderLeft:  selected?.id === log.id
                ? '2px solid var(--accent)'
                : '2px solid transparent',

              transition: 'background 0.15s',
            }}
          >
            {/* Timestamp */}
            <span style={{
              fontFamily: 'Share Tech Mono, monospace',
              fontSize:   11,
              color:      'var(--muted)',
            }}>
              {log.time}
            </span>

            {/* IP Address */}
            <span style={{
              fontFamily: 'Share Tech Mono, monospace',
              fontSize:   11,
              color:      'var(--accent)',
            }}>
              {log.ip}
            </span>

            {/* Event type */}
            <span style={{
              fontFamily: 'Share Tech Mono, monospace',
              fontSize:   11,
              color:      'var(--text)',
            }}>
              {log.event}
            </span>

            {/* Severity badge */}
            <SeverityBadge severity={log.severity} />
          </div>
        ))}
      </div>

      {/* ── Footer ──────────────────────────────────── */}
      <div style={{
        padding:    '8px 16px',
        borderTop:  '1px solid var(--border)',
        fontSize:   10,
        color:      'var(--muted)',
        fontFamily: 'Share Tech Mono, monospace',
        display:    'flex',
        alignItems: 'center',
        gap:        8,
      }}>
        {/* Green pulsing dot to show it is live */}
        <span style={{
          width:      6,
          height:     6,
          borderRadius: '50%',
          background:   'var(--green)',
          display:      'inline-block',
          boxShadow:    '0 0 6px var(--green)',
        }} />
        LIVE · {logs.length} events · new log every 5s · click a row to analyse
      </div>

    </div>
  )
}