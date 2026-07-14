import React, { useState } from 'react'

// Example prompts the user can click to auto-fill the input
const EXAMPLES = [
  '47 failed SSH login attempts from 192.168.1.105 in 60 seconds',
  'Outbound DNS request to unknown domain xf7k2.ru from internal device',
  'SQL query containing UNION SELECT detected in web form input',
  'Port scan detected — 1024 ports probed from 203.0.113.77',
]

export default function ThreatAnalyser() {
  const [input,    setInput]    = useState('')
  const [loading,  setLoading]  = useState(false)
  const [response, setResponse] = useState('')
  const [error,    setError]    = useState('')

  async function analyse() {
    // Do nothing if input is empty
    if (!input.trim()) return

    setLoading(true)
    setResponse('')
    setError('')

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `You are a cybersecurity analyst assistant helping non-technical users understand security threats. Analyse this security event and respond in exactly this format with no extra text:

THREAT TYPE: [name of the attack in simple terms]
SEVERITY: [Critical / High / Medium / Low]

WHAT HAPPENED:
[2-3 sentences explaining what this event means in plain English that anyone can understand]

RISK:
[1-2 sentences explaining what damage this could cause to the organisation]

RECOMMENDED ACTION:
[3 specific numbered steps the person should take right now]

Security event to analyse:
${input}`,
              }],
            }],
          }),
        }
      )

      const data = await res.json()

      // Check for API errors
      if (data.error) {
        setError(data.error.message)
        setLoading(false)
        return
      }

      // Extract the text from Gemini's response structure
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text
      if (text) {
        setResponse(text)
      } else {
        setError('No response received from AI. Please try again.')
      }

    } catch (err) {
      setError('Failed to connect. Check your API key and internet connection.')
    }

    setLoading(false)
  }

  return (
    <div style={{
      background:   'var(--surface)',
      border:       '1px solid var(--border)',
      borderRadius: 8,
      padding:      20,
    }}>

      {/* ── Header ────────────────────────────────── */}
      <div style={{
        display:      'flex',
        alignItems:   'center',
        gap:          10,
        marginBottom: 6,
      }}>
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
          ● THREAT ANALYSER
        </span>
        <span style={{
          fontSize:   11,
          color:      'var(--muted)',
          fontFamily: 'Share Tech Mono, monospace',
        }}>
          Powered by Google Gemini
        </span>
      </div>

      <p style={{
        fontSize:     12,
        color:        'var(--muted)',
        marginBottom: 14,
        lineHeight:   1.6,
      }}>
        Describe any suspicious activity or paste a log entry.
        Real AI will explain what it means and what to do.
      </p>

      {/* ── Example prompts ───────────────────────── */}
      <div style={{
        display:      'flex',
        flexWrap:     'wrap',
        gap:          8,
        marginBottom: 14,
      }}>
        {EXAMPLES.map(ex => (
          <button
            key={ex}
            onClick={() => setInput(ex)}
            style={{
              background:  'rgba(56, 189, 248, 0.06)',
              border:      '1px solid rgba(56, 189, 248, 0.15)',
              color:       'var(--accent)',
              padding:     '4px 10px',
              borderRadius: 4,
              fontSize:    11,
              fontFamily:  'Share Tech Mono, monospace',
              cursor:      'pointer',
            }}
          >
            {ex.length > 42 ? ex.slice(0, 42) + '...' : ex}
          </button>
        ))}
      </div>

      {/* ── Text input ────────────────────────────── */}
      <textarea
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="e.g. 47 failed login attempts from 192.168.1.105 in 60 seconds..."
        rows={3}
        style={{
          width:        '100%',
          background:   'var(--bg)',
          border:       '1px solid var(--border)',
          borderRadius: 6,
          padding:      '10px 14px',
          color:        'var(--text)',
          fontFamily:   'Share Tech Mono, monospace',
          fontSize:     12,
          resize:       'vertical',
          outline:      'none',
          marginBottom: 12,
          lineHeight:   1.6,
        }}
      />

      {/* ── Analyse button ────────────────────────── */}
      <button
        onClick={analyse}
        disabled={loading || !input.trim()}
        style={{
          background:    loading
            ? 'rgba(56, 189, 248, 0.2)'
            : 'rgba(56, 189, 248, 0.15)',
          border:        '1px solid rgba(56, 189, 248, 0.4)',
          color:         'var(--accent)',
          padding:       '10px 24px',
          borderRadius:  6,
          fontSize:      12,
          fontFamily:    'Share Tech Mono, monospace',
          letterSpacing: 1,
          cursor:        loading ? 'not-allowed' : 'pointer',
          marginBottom:  16,
          opacity:       !input.trim() ? 0.5 : 1,
        }}
      >
        {loading ? '⟳  ANALYSING...' : '⚡  ANALYSE THREAT'}
      </button>

      {/* ── Error ─────────────────────────────────── */}
      {error && (
        <div style={{
          background:   'rgba(244, 63, 94, 0.1)',
          border:       '1px solid rgba(244, 63, 94, 0.3)',
          borderRadius: 6,
          padding:      '10px 14px',
          color:        'var(--red)',
          fontSize:     12,
          fontFamily:   'Share Tech Mono, monospace',
          marginBottom: 12,
        }}>
          ✕ {error}
        </div>
      )}

      {/* ── AI Response ───────────────────────────── */}
      {response && (
        <div style={{
          background:   'rgba(56, 189, 248, 0.04)',
          border:       '1px solid rgba(56, 189, 248, 0.15)',
          borderLeft:   '3px solid var(--accent)',
          borderRadius: 6,
          padding:      16,
        }}>
          <div style={{
            fontSize:      9,
            letterSpacing: 2,
            color:         'var(--accent)',
            fontFamily:    'Share Tech Mono, monospace',
            marginBottom:  12,
          }}>
            ● GEMINI AI RESPONSE
          </div>

          {/* Render each line — style section headers differently */}
          {response.split('\n').map((line, i) => {
            const isHeader = line.endsWith(':') || (line.includes(':') && line === line.toUpperCase())
            return (
              <p key={i} style={{
                fontSize:     12,
                lineHeight:   1.8,
                fontFamily:   'Share Tech Mono, monospace',
                color:        isHeader ? 'var(--accent)' : 'var(--text)',
                fontWeight:   isHeader ? 600 : 400,
                marginBottom: line === '' ? 8 : 2,
              }}>
                {line}
              </p>
            )
          })}
        </div>
      )}
    </div>
  )
}