import React from 'react'

// We import only the Chart.js pieces we actually need
// This keeps the bundle size small
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
} from 'chart.js'

// The React wrapper component for Chart.js
import { Bar } from 'react-chartjs-2'

// Import our chart data from the data layer
import { chartData } from '../data/mockData.js'

// Register the Chart.js components we imported above
// Chart.js requires this step before rendering any chart
ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip)

// Build the data object Chart.js expects
const data = {
  labels: chartData.labels,   // ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  datasets: [
    {
      label: 'Alerts',
      data: chartData.values,  // [5, 12, 8, 19, 14, 6, 24]

      // Bar appearance
      backgroundColor: 'rgba(56, 189, 248, 0.5)', // semi-transparent cyan fill
      borderColor:     '#38bdf8',                  // solid cyan border
      borderWidth:     1,
      borderRadius:    4,   // rounded corners on each bar
    },
  ],
}

// Build the options object that controls how the chart looks
const options = {
  responsive:          true,   // resizes when the window resizes
  maintainAspectRatio: false,  // lets us control height with a wrapper div

  plugins: {
    // Hide the legend (we don't need it for one dataset)
    legend: { display: false },

    // Style the tooltip that appears on hover
    tooltip: {
      backgroundColor: '#111827',
      titleColor:      '#38bdf8',
      bodyColor:       '#e2e8f0',
      borderColor:     '#1f2e45',
      borderWidth:     1,
    },
  },

  scales: {
    // X axis styling
    x: {
      ticks: {
        color: '#64748b',
        font: { family: 'Share Tech Mono', size: 11 },
      },
      grid: { color: 'rgba(31, 46, 69, 0.8)' },
    },
    // Y axis styling
    y: {
      ticks: {
        color: '#64748b',
        font: { family: 'Share Tech Mono', size: 11 },
      },
      grid: { color: 'rgba(31, 46, 69, 0.8)' },
    },
  },
}

export default function ThreatChart() {
  return (
    // The wrapper div controls the height of the chart
    // Without this, Chart.js would make it too tall
    <div style={{ height: 180 }}>
      <Bar data={data} options={options} />
    </div>
  )
}