import React, { useState, useEffect, useRef } from 'react'
import ThreatAnalyser from '../components/ThreatAnalyser.jsx'
import ThreatMap from '../components/ThreatMap.jsx'
import StatCard from '../components/StatCard.jsx'
import ThreatChart from '../components/ThreatChart.jsx'
import LogTable from '../components/LogTable.jsx'
import AIAnalysis from '../components/AIAnalysis.jsx'
import { stats, initialLogs, generateLog } from '../data/mockData.js'

export default function Dashboard() {

  // ── State ────────────────────────────────────────
  // logs holds the full list of log entries in the table
  const [logs, setLogs] = useState(initialLogs)

  // selected holds whichever log the analyst clicked
  // null means nothing is selected yet
  const [selected, setSelected] = useState(null)

  // time holds the current time string shown in the topbar
  const [time, setTime] = useState(
    new Date().toLocaleTimeString('en-GB', { hour12: true })
  )

  // useRef keeps a counter that never causes a re-render
  // We use it to give every generated log a unique id
  const counter = useRef(200)

  // ── Live clock ───────────────────────────────────
  // Runs every 1 second and updates the time display
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString('en-GB', { hour12: false }))
    }, 1000)

    // Cleanup — stops the timer when the component unmounts
    return () => clearInterval(timer)
  }, [])

  // ── Live log stream ──────────────────────────────
  // Runs every 5 seconds and adds a new fake log to the top of the list
  useEffect(() => {
    const timer = setInterval(() => {
      counter.current++
      const newLog = generateLog(counter.current)

      setLogs(prev => {
        // Add the new log to the top of the array
        // slice(0, 20) keeps a maximum of 20 logs so the list does not grow forever
        return [newLog, ...prev].slice(0, 20)
      })
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  // ── Render ───────────────────────────────────────
  return (
    <div style={{
      minHeight:  '100vh',
      padding:    24,
      maxWidth:   1100,
      margin:     '0 auto',   // centres the dashboard on wide screens
    }}>

      {/* ── Topbar ──────────────────────────────── */}
      <div style={{
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'space-between',
        marginBottom:   24,
        paddingBottom:  16,
        borderBottom:   '1px solid var(--border)',
      }}>
        {/* Left — project name */}
        <div>
          <h1 style={{
            fontSize:      22,
            fontWeight:    700,
            color:         'var(--text)',
            letterSpacing: 0.5,
          }}>
            ThreatLens <span style={{ color: 'var(--accent)' }}>AI</span>
          </h1>
          <p style={{
            fontSize:   11,
            color:      'var(--muted)',
            marginTop:  2,
            fontFamily: 'Share Tech Mono, monospace',
          }}>
            SOC Monitoring Dashboard
          </p>
        </div>

        {/* Right — live clock */}
        <div style={{
          fontFamily: 'Share Tech Mono, monospace',
          fontSize:   12,
          color:      'var(--muted)',
          display:    'flex',
          alignItems: 'center',
          gap:        8,
        }}>
          {/* Green pulsing dot */}
          <span style={{
            width:        7,
            height:       7,
            borderRadius: '50%',
            background:   'var(--green)',
            display:      'inline-block',
            boxShadow:    '0 0 6px var(--green)',
          }} />
          LIVE · {time} UTC
        </div>
      </div>

      {/* ── Stat cards ──────────────────────────── */}
      <div style={{
        display:             'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap:                 12,
        marginBottom:        24,
      }}>
        {stats.map(s => (
          <StatCard
            key={s.label}
            label={s.label}
            value={s.value}
            accent={s.accent}
          />
        ))}
      </div>

      {/* ── Chart ───────────────────────────────── */}
      <div style={{
        background:   'var(--surface)',
        border:       '1px solid var(--border)',
        borderRadius: 8,
        padding:      16,
        marginBottom: 24,
      }}>
        <div style={{
          fontSize:     12,
          fontWeight:   600,
          color:        'var(--text)',
          marginBottom: 12,
        }}>
          Alerts This Week
        </div>
        <ThreatChart />
      </div>

     {/* ── Log table + AI panel side by side ───── */}
      <div style={{
        display:             'grid',
        gridTemplateColumns: '1fr 1fr',
        gap:                 16,
        marginBottom:        24,
      }}>
        <div>
          <div style={{
            fontSize:     14,
            fontWeight:   600,
            color:        'var(--text)',
            marginBottom: 8,
          }}>
            Live Event Logs
          </div>
          <LogTable
            logs={logs}
            selected={selected}
            onSelect={setSelected}
          />
        </div>

        <div>
          <div style={{
            fontSize:     14,
            fontWeight:   600,
            color:        'var(--text)',
            marginBottom: 8,
          }}>
            AI Threat Analysis
          </div>
          <AIAnalysis log={selected} />
        </div>
      </div>

      {/* ── Threat Analyser + Global Map side by side ── */}
      <div style={{
        display:             'grid',
        gridTemplateColumns: '1fr 1fr',
        gap:                 16,
      }}>
        <div>
          <div style={{
            fontSize:     14,
            fontWeight:   600,
            color:        'var(--text)',
            marginBottom: 8,
          }}>
            AI Threat Analyser
          </div>
          <ThreatAnalyser />
        </div>

        <div>
          <div style={{
            fontSize:     14,
            fontWeight:   600,
            color:        'var(--text)',
            marginBottom: 8,
            marginTop: 8,
          }}>
            Global Threat Map
          </div>
          <ThreatMap />
        </div>
      </div>

    </div>
  )
}