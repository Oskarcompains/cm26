import { fmt, AvgForm } from '../components/shared'

export default function OverviewScreen({ players, fixtures, inbox, balance, wages, onNavigate }) {
  const formPlayers = [...players]
    .sort((a, b) => {
      const avg = p => p.form.reduce((s, v) => s + v, 0) / p.form.length
      return avg(b) - avg(a)
    })
    .slice(0, 5)

  return (
    <div className="overview-grid">
      <div className="ov-card">
        <h3>📰 Club News</h3>
        {inbox.map(m => (
          <div key={m.id}
            onClick={() => onNavigate('inbox')}
            style={{ padding: '4px 0', borderBottom: '1px solid #e0ddd0', fontSize: 10,
              fontWeight: m.read ? 'normal' : 'bold', color: m.read ? '#555' : '#1a1a0a', cursor: 'pointer' }}>
            <span style={{ color: '#3a4820' }}>{m.from}</span>
            <span style={{ color: '#888', margin: '0 4px' }}>·</span>
            {m.subject}
          </div>
        ))}
      </div>

      <div className="ov-card">
        <h3>📊 Season Summary</h3>
        {[
          ['League Position', '2nd / 18'],
          ['Points', '58 (18W 4D 6L)'],
          ['Goals For / Against', '52 / 28'],
          ['Top Scorer', 'Del Piero (14)'],
          ['UCL Progress', 'Quarter-Final'],
          ['Balance', fmt(balance)],
          ['Weekly Wages', fmt(wages)],
        ].map(([k, v]) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between',
            padding: '3px 0', borderBottom: '1px solid #e8e4d4', fontSize: 10 }}>
            <span style={{ color: '#555' }}>{k}</span>
            <span style={{ fontWeight: 'bold' }}>{v}</span>
          </div>
        ))}
      </div>

      <div className="ov-card">
        <h3>⭐ Best in Form</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 10 }}>
          <tbody>
            {formPlayers.map(p => (
              <tr key={p.id}>
                <td style={{ padding: '2px 4px', borderBottom: '1px solid #e0ddd0' }}>{p.name}</td>
                <td style={{ padding: '2px 4px', borderBottom: '1px solid #e0ddd0', color: '#555' }}>{p.pos}</td>
                <td style={{ padding: '2px 4px', borderBottom: '1px solid #e0ddd0' }}>
                  <AvgForm form={p.form} />
                </td>
                <td style={{ padding: '2px 4px', borderBottom: '1px solid #e0ddd0' }}>
                  {p.form.slice(-5).map((r, i) => (
                    <span key={i} style={{ fontSize: 9, padding: '0 1px',
                      color: r >= 7.5 ? '#007700' : r >= 6.5 ? '#888' : '#aa0000' }}>
                      {r.toFixed(1)}
                    </span>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="ov-card">
        <h3>📅 Next Fixtures</h3>
        {fixtures.slice(0, 4).map(f => {
          const isHome = f.home === 'Juventus'
          return (
            <div key={f.id} style={{ padding: '3px 0', borderBottom: '1px solid #e0ddd0', fontSize: 10,
              display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: '#555', fontSize: 9 }}>{f.date}</span>
              <span style={{ fontWeight: 'bold' }}>{isHome ? `vs ${f.away}` : `@ ${f.home}`}</span>
              <span style={{ fontSize: 9, color: f.comp.includes('UCL') ? '#00006a' : '#555' }}>{f.comp}</span>
            </div>
          )
        })}
        <button className="cm-btn sm" style={{ marginTop: 6 }} onClick={() => onNavigate('fixtures')}>
          View All Fixtures
        </button>
      </div>
    </div>
  )
}
