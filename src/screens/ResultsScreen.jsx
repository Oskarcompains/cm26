import { useState } from 'react'

export default function ResultsScreen({ results }) {
  const [expanded, setExpanded] = useState(null)

  return (
    <div style={{ padding: 8, overflow: 'auto', height: '100%' }}>
      <div style={{ marginBottom: 8, fontSize: 11, fontWeight: 'bold', color: '#3a4820' }}>Recent Results</div>
      <table className="cm-table" style={{ width: '100%' }}>
        <thead>
          <tr>
            <th style={{ width: 90 }}>Date</th>
            <th style={{ width: 70 }}>Competition</th>
            <th style={{ width: 140 }}>Home</th>
            <th style={{ width: 60, textAlign: 'center' }}>Score</th>
            <th style={{ width: 140 }}>Away</th>
            <th style={{ width: 40 }}>Detail</th>
          </tr>
        </thead>
        <tbody>
          {results.map(r => {
            const juvHome = r.home === 'Juventus'
            const juvScore = juvHome ? r.hG : r.aG
            const oppScore = juvHome ? r.aG : r.hG
            const res = juvScore > oppScore ? 'W' : juvScore === oppScore ? 'D' : 'L'
            const resColor = res === 'W' ? '#007700' : res === 'D' ? '#888' : '#aa0000'

            return (
              <tr key={r.id} style={{ cursor: 'pointer' }} onClick={() => setExpanded(expanded === r.id ? null : r.id)}>
                <td style={{ fontSize: 10 }}>{r.date}</td>
                <td style={{ fontSize: 10 }}>{r.comp}</td>
                <td style={{ fontWeight: r.home === 'Juventus' ? 'bold' : 'normal' }}>{r.home}</td>
                <td style={{ textAlign: 'center', fontWeight: 'bold', fontSize: 13, letterSpacing: 2 }}>
                  <span style={{ color: juvHome && r.hG > r.aG ? '#007700' : '#1a1a0a' }}>{r.hG}</span>
                  <span style={{ color: '#888', margin: '0 2px' }}>-</span>
                  <span style={{ color: !juvHome && r.aG > r.hG ? '#007700' : '#1a1a0a' }}>{r.aG}</span>
                  &nbsp;
                  <span style={{ fontSize: 10, fontWeight: 'bold', color: resColor,
                    border: `1px solid ${resColor}`, padding: '0 2px' }}>{res}</span>
                </td>
                <td style={{ fontWeight: r.away === 'Juventus' ? 'bold' : 'normal' }}>{r.away}</td>
                <td style={{ color: '#555', fontSize: 10 }}>{expanded === r.id ? '▲' : '▼'}</td>
              </tr>
            )
          })}
        </tbody>
      </table>

      {/* Expanded events */}
      {expanded && (() => {
        const r = results.find(x => x.id === expanded)
        if (!r) return null
        return (
          <div style={{ background: '#eae7d6', border: '1px solid #c8c4b0', padding: '6px 16px', marginTop: 4 }}>
            {r.events.map((ev, i) => (
              <div key={i} style={{ fontSize: 10, padding: '2px 0', borderBottom: '1px solid #ddd',
                color: ev.team === 'home' ? (r.home === 'Juventus' ? '#007700' : '#aa0000')
                     : ev.team === 'away' ? (r.away === 'Juventus' ? '#007700' : '#aa0000') : '#444' }}>
                <span style={{ fontWeight: 'bold', marginRight: 6 }}>{ev.min}&apos;</span>{ev.text}
              </div>
            ))}
          </div>
        )
      })()}
    </div>
  )
}
