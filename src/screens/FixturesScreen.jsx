export default function FixturesScreen({ fixtures, onPlayMatch }) {
  return (
    <div style={{ padding: 8, overflow: 'auto', height: '100%' }}>
      <div style={{ marginBottom: 8, fontSize: 11, fontWeight: 'bold', color: '#3a4820' }}>
        Upcoming Fixtures — 2003/04
      </div>
      <table className="cm-table" style={{ width: '100%' }}>
        <thead>
          <tr>
            <th style={{ width: 90 }}>Date</th>
            <th style={{ width: 70 }}>Competition</th>
            <th style={{ width: 60 }}>Round</th>
            <th style={{ width: 140 }}>Home</th>
            <th style={{ width: 30 }}>vs</th>
            <th style={{ width: 140 }}>Away</th>
            <th style={{ width: 80 }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {fixtures.length === 0 && (
            <tr><td colSpan={7} style={{ textAlign: 'center', padding: 20, color: '#888' }}>
              No more fixtures this season.
            </td></tr>
          )}
          {fixtures.map(f => (
            <tr key={f.id}>
              <td style={{ fontSize: 10 }}>{f.date}</td>
              <td style={{ fontSize: 10, color: f.comp.includes('UCL') ? '#00006a' : '#1a1a0a' }}>{f.comp}</td>
              <td style={{ fontSize: 10 }}>{f.round}</td>
              <td style={{ fontWeight: f.home === 'Juventus' ? 'bold' : 'normal', color: f.home === 'Juventus' ? '#1a3a1a' : '#1a1a0a' }}>{f.home}</td>
              <td style={{ textAlign: 'center', color: '#888', fontSize: 10 }}>v</td>
              <td style={{ fontWeight: f.away === 'Juventus' ? 'bold' : 'normal', color: f.away === 'Juventus' ? '#1a3a1a' : '#1a1a0a' }}>{f.away}</td>
              <td>
                <button className="cm-btn sm primary" onClick={() => onPlayMatch(f)}>▶ Play</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
