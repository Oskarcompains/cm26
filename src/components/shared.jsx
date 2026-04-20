export function fmt(n) {
  if (n >= 1000000) return `€${(n / 1000000).toFixed(1)}M`
  if (n >= 1000) return `€${(n / 1000).toFixed(0)}k`
  return `€${n}`
}

export function moraleColor(m) {
  const map = {
    Excellent: '#007700', 'Very Happy': '#228b22', Happy: '#558b22',
    'Fairly Happy': '#888800', Content: '#888', Unsettled: '#cc6600', Unhappy: '#cc2200',
  }
  return map[m] || '#444'
}

function ca2class(v) {
  if (v >= 180) return 'ra ra6'
  if (v >= 160) return 'ra ra5'
  if (v >= 140) return 'ra ra4'
  if (v >= 120) return 'ra ra3'
  if (v >= 100) return 'ra ra2'
  if (v >= 75) return 'ra ra1'
  return 'ra ra0'
}

export function RatingBox({ value }) {
  return <span className={ca2class(value)}>{value}</span>
}

export function StatBar({ value, max = 20 }) {
  const pct = Math.round((value / max) * 100)
  const color = pct >= 85 ? '#1a8c1a' : pct >= 65 ? '#6aaa2a' : pct >= 45 ? '#c8a000' : '#cc3300'
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
      <div style={{ width: 60, height: 7, background: '#c8c4b0', borderRadius: 2, overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: color }} />
      </div>
      <span style={{ fontSize: 10, color: '#444', minWidth: 14 }}>{value}</span>
    </div>
  )
}

export function FormBadge({ r }) {
  const bg = r === 'W' ? '#1a7a1a' : r === 'D' ? '#777' : '#aa1a1a'
  return (
    <span style={{ background: bg, color: '#fff', fontSize: 9, padding: '0 3px', marginRight: 1,
      display: 'inline-block', minWidth: 12, textAlign: 'center' }}>
      {r}
    </span>
  )
}

export function AvgForm({ form }) {
  if (!form || !form.length) return null
  const avg = (form.reduce((a, b) => a + b, 0) / form.length).toFixed(1)
  return (
    <span style={{ fontSize: 10, fontWeight: 'bold',
      color: avg >= 7.5 ? '#1a7a1a' : avg >= 6.5 ? '#888' : '#aa1a1a' }}>
      {avg}
    </span>
  )
}
