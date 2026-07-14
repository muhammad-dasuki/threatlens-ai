import React from 'react'
import { aiExplanations } from '../data/mockData.js'

// This component receives one prop — log
// log is either null (nothing selected) or a log object
export default function AIAnalysis({ log }) {

  // ── Empty state ──────────────────────────────────
  // If no log is selected yet, show a prompt
  if (!log) {
    return (
      <div style={{
        background:     'var(--surface)',
        border:         '1px solid var(--border)',
        borderRadius:   8,
        padding:        24,
        height:         '100%',
        display:        'flex',
        flexDirection:  'column',
        alignItems:     'center',
        justifyContent: 'center',
        gap:            12,
        textAlign:      'center',
      }}>
        <div style={{ fontSize: 32 }}>🔍</div>
        <div style={{
          fontFamily: 'Share Tech Mono, monospace',
          fontSize:   12,
          color:      'var(--muted)',
          lineHeight: 1.6,
        }}>
          Click any log row on the left<br />
          to analyse the threat with AI
        </div>
      </div>
    )
  }

  // ── Look up the AI explanation ───────────────────
  // Use the event type as a key to find the matching explanation
  // If the event type is not in our list, show a fallback message
  const info = aiExplanations[log.event] || {
    title:  'Unknown Event Type',
    what:   'No analysis is available for this event type yet.',
    risk:   'Unknown — review manually.',
    action: 'Investigate the source IP and check system logs.',
  }

  return (
    <div style={{
      background:   'var(--surface)',
      border:       '1px solid var(--border)',
      borderLeft:   '3px solid var(--accent)',
      borderRadius: 8,
      padding:      20,
    }}>

      {/* ── Header ────────────────────────────────── */}
      <div style={{
        display:      'flex',
        alignItems:   'center',
        gap:          10,
        marginBottom: 16,
        flexWrap:     'wrap',
      }}>
        {/* AI badge */}
        <span style={{
          background:    'rgba(56, 189, 248, 0.1)',
          border:        '1px solid rgba(56, 189, 248, 0.25)',
          color:         'var(--accent)',
          fontSize:      9,
          fontFamily:    'Share Tech Mono, monospace',
          letterSpacing: 2,
          padding:       '3px 8px',
          borderRadius:  3,
        }}>
          ● AI ANALYSIS
        </span>

        {/* Source IP and time */}
        <span style={{
          fontSize:   11,
          color:      'var(--muted)',
          fontFamily: 'Share Tech Mono, monospace',
        }}>
          {log.ip} · {log.time}
        </span>
      </div>

      {/* ── Threat title ──────────────────────────── */}
      <h3 style={{
        fontSize:     15,
        fontWeight:   600,
        color:        'var(--text)',
        marginBottom: 20,
        lineHeight:   1.4,
      }}>
        {info.title}
      </h3>

      {/* ── Three sections ────────────────────────── */}
      <Section icon="📋" label="WHAT HAPPENED" color="var(--accent)">
        {info.what}
      </Section>

      <Section icon="⚠️" label="RISK" color="var(--yellow)">
        {info.risk}
      </Section>

      <Section icon="✅" label="RECOMMENDED ACTION" color="var(--green)">
        {info.action}
      </Section>

    </div>
  )
}

// ── Section helper component ─────────────────────────
// A small internal component used only inside AIAnalysis
// We define it in the same file since it is not used anywhere else
function Section({ icon, label, color, children }) {
  return (
    <div style={{ marginBottom: 16 }}>

      {/* Section label */}
      <div style={{
        display:       'flex',
        alignItems:    'center',
        gap:           6,
        fontSize:      10,
        letterSpacing: 1.5,
        color:         color,
        fontFamily:    'Share Tech Mono, monospace',
        marginBottom:  6,
      }}>
        {icon} {label}
      </div>

      {/* Section content */}
      <p style={{
        fontSize:    13,
        color:       'var(--text)',
        lineHeight:  1.7,
        paddingLeft: 22,
      }}>
        {children}
      </p>

    </div>
  )
}