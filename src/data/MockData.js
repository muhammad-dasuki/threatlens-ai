// ─────────────────────────────────────────────
// STATS
// The 4 numbers shown on the dashboard cards.
// Each object has a label, a value, and a colour.
// ─────────────────────────────────────────────
export const stats = [
  { label: 'Total Alerts',      value: 24, accent: 'var(--red)'    },
  { label: 'Active Threats',    value: 6,  accent: 'var(--yellow)' },
  { label: 'Systems Monitored', value: 12, accent: 'var(--accent)' },
  { label: 'Resolved Today',    value: 18, accent: 'var(--green)'  },
]

// ─────────────────────────────────────────────
// INITIAL LOGS
// These are the first log entries that appear
// in the table when the dashboard first loads.
// Each log has an id, time, ip, event, severity.
// ─────────────────────────────────────────────
export const initialLogs = [
  { id: 1, time: '14:32:01', ip: '192.168.1.105', event: 'FAILED_LOGIN',    severity: 'critical' },
  { id: 2, time: '14:31:47', ip: '10.0.0.88',     event: 'SQL_INJECTION',   severity: 'high'     },
  { id: 3, time: '14:29:12', ip: '172.16.0.22',   event: 'PORT_SCAN',       severity: 'medium'   },
  { id: 4, time: '14:27:55', ip: '203.0.113.77',  event: 'FIREWALL_BLOCK',  severity: 'low'      },
  { id: 5, time: '14:25:03', ip: '192.168.2.14',  event: 'FAILED_LOGIN',    severity: 'critical' },
  { id: 6, time: '14:22:18', ip: '10.10.0.5',     event: 'DNS_ANOMALY',     severity: 'medium'   },
  { id: 7, time: '14:20:44', ip: '172.16.1.8',    event: 'FAILED_LOGIN',    severity: 'high'     },
]

// ─────────────────────────────────────────────
// AI EXPLANATIONS
// This is the brain of the AI feature.
// It is an object where each KEY is an event
// type and each VALUE is the explanation.
// When a log row is clicked, we look up the
// event type here and show the matching text.
// ─────────────────────────────────────────────
export const aiExplanations = {
  FAILED_LOGIN: {
    title: 'Brute Force Attack Detected',
    what: 'Multiple failed login attempts from the same IP address in a short window. This is a classic brute-force pattern where an attacker is trying many password combinations automatically to gain access.',
    risk: 'If successful, the attacker gains full access to the targeted account and everything inside it.',
    action: 'Block the source IP immediately and enforce an account lockout after 5 failed attempts.',
  },
  SQL_INJECTION: {
    title: 'SQL Injection Attempt',
    what: 'Malicious SQL code was detected inside a web request. The attacker is trying to manipulate your database by injecting commands through an input field on your website.',
    risk: 'Could expose, modify, or completely delete your database if the attack succeeds.',
    action: 'Sanitise all user inputs on the backend and use parameterised queries in your database code.',
  },
  PORT_SCAN: {
    title: 'Port Scan Detected',
    what: 'An external IP is probing your system by testing multiple ports in sequence. Attackers do this to discover which services are running before launching a more targeted attack.',
    risk: 'Reveals your system blueprint to the attacker, making more precise future attacks easier.',
    action: 'Block the scanning IP at the firewall and close any ports that are not strictly necessary.',
  },
  FIREWALL_BLOCK: {
    title: 'Blocked Connection Attempt',
    what: 'Your firewall blocked an unauthorised inbound connection. The source IP attempted to connect on a restricted port that should not be publicly accessible.',
    risk: 'Low risk on its own, but repeated attempts from the same IP may indicate a persistent attacker.',
    action: 'Monitor the IP for further attempts and add it to your watchlist if it appears again.',
  },
  DNS_ANOMALY: {
    title: 'Suspicious DNS Query',
    what: 'An unusual DNS request was detected that does not match normal traffic patterns on this network. This can indicate malware on a device trying to reach a command-and-control server.',
    risk: 'Could mean a device on your network is already compromised and communicating with an attacker.',
    action: 'Isolate the source device from the network immediately and run a full malware scan.',
  },
}

// ─────────────────────────────────────────────
// CHART DATA
// The numbers and labels for the bar chart.
// labels = days of the week (X axis)
// values = number of alerts each day (Y axis)
// ─────────────────────────────────────────────
export const chartData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  values: [5, 12, 8, 19, 14, 6, 24],
}

// ─────────────────────────────────────────────
// LOG GENERATOR
// This function creates a random fake log entry.
// It is called every 5 seconds by the Dashboard
// to simulate live incoming security events.
// ─────────────────────────────────────────────

// The pool of possible events and their matching severities.
// The index must match — FAILED_LOGIN at index 0 = critical at index 0.
const EVENTS     = ['FAILED_LOGIN', 'SQL_INJECTION', 'PORT_SCAN', 'DNS_ANOMALY', 'FIREWALL_BLOCK']
const SEVERITIES = ['critical',     'high',          'medium',    'medium',      'low'           ]

// Some fake IP address prefixes to randomise from
const IP_PREFIXES = ['192.168.1.', '10.0.0.', '172.16.0.', '203.0.113.']

// A counter so every generated log has a unique id
let counter = 100

export function generateLog() {
  // Pick a random index from 0 to 4
  const idx = Math.floor(Math.random() * EVENTS.length)

  counter++

  return {
    id:       counter,
    time:     new Date().toLocaleTimeString('en-GB', { hour12: false }),
    ip:       IP_PREFIXES[Math.floor(Math.random() * IP_PREFIXES.length)] + Math.floor(Math.random() * 255),
    event:    EVENTS[idx],
    severity: SEVERITIES[idx],
  }
}