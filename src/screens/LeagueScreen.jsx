import { FormBadge } from '../components/shared'

export default function LeagueScreen({ table }) {
  return (
    <div style={{ padding: 8, overflow: 'auto', height: '100%' }}>
      <div style={{ marginBottom: 8, fontSize: 11, fontWeight: 'bold', color: '#3a4820' }}>
        Serie A Table — 2003/04
      </div>
      <table className="cm-table" style={{ width: '100%' }}>
        <thead>
          <tr>
            <th style={{ width: 30 }}>Pos</th>
            <th>Team</th>
            <th style={{ width: 30, textAlign: 'center' }}>P</th>
            <th style={{ width: 30, textAlign: 'center' }}>W</th>
            <th style={{ width: 30, textAlign: 'center' }}>D</th>
            <th style={{ width: 30, textAlign: 'center' }}>L</th>
            <th style={{ width: 35, textAlign: 'center' }}>GF</th>
            <th style={{ width: 35, textAlign: 'center' }}>GA</th>
            <th style={{ width: 40, textAlign: 'center' }}>GD</th>
            <th style={{ width: 40, textAlign: 'center' }}>Pts</th>
            <th style={{ width: 90 }}>Form</th>
          </tr>
        </thead>
        <tbody>
          {table.map(row => (
            <tr key={row.pos} style={{ background: row.isUser ? '#d8edc8' : undefined, fontWeight: row.isUser ? 'bold' : 'normal' }}>
              <td style={{ textAlign: 'center', fontWeight: 'bold',
                color: row.pos <= 4 ? '#00006a' : row.pos >= 17 ? '#aa0000' : '#1a1a0a' }}>{row.pos}</td>
              <td style={{ color: row.isUser ? '#1a4a1a' : '#1a1a0a' }}>{row.team}</td>
              <td style={{ textAlign: 'center' }}>{row.p}</td>
              <td style={{ textAlign: 'center', color: '#1a7a1a' }}>{row.w}</td>
              <td style={{ textAlign: 'center', color: '#777' }}>{row.d}</td>
              <td style={{ textAlign: 'center', color: '#aa1a1a' }}>{row.l}</td>
              <td style={{ textAlign: 'center' }}>{row.gf}</td>
              <td style={{ textAlign: 'center' }}>{row.ga}</td>
              <td style={{ textAlign: 'center', color: (row.gf - row.ga) > 0 ? '#1a7a1a' : (row.gf - row.ga) < 0 ? '#aa1a1a' : '#777' }}>
                {row.gf - row.ga > 0 ? '+' : ''}{row.gf - row.ga}
              </td>
              <td style={{ textAlign: 'center', fontWeight: 'bold' }}>{row.pts}</td>
              <td>{row.form.map((r, i) => <FormBadge key={i} r={r} />)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ marginTop: 4, fontSize: 9, color: '#666', paddingLeft: 4 }}>
        Positions 1–4: UCL qualification · Positions 17–18: Relegation
      </div>
    </div>
  )
}
