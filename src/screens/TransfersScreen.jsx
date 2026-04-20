import { useState } from 'react'
import { RatingBox, fmt } from '../components/shared'

export default function TransfersScreen({ market, balance, onBid, notifications }) {
  const [search, setSearch] = useState('')
  const [posFilter, setPosFilter] = useState('ALL')
  const [maxVal, setMaxVal] = useState(40)

  const filtered = market.filter(p =>
    (posFilter === 'ALL' || p.pos === posFilter) &&
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    p.value <= maxVal * 1000000
  )

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      <div style={{ padding: '5px 8px', background: '#bab7a4', borderBottom: '1px solid #9a9784',
        display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search player..."
          style={{ padding: '2px 6px', fontSize: 11, border: '1px solid #9a9784', width: 160, fontFamily: 'Tahoma,sans-serif' }} />
        {['ALL', 'GK', 'DEF', 'MID', 'FWD'].map(f => (
          <button key={f} onClick={() => setPosFilter(f)} className={`cm-btn sm ${posFilter === f ? 'active' : ''}`}>{f}</button>
        ))}
        <label style={{ fontSize: 10, color: '#555', marginLeft: 8 }}>
          Max: €{maxVal}M
          <input type="range" min={5} max={40} value={maxVal} onChange={e => setMaxVal(+e.target.value)}
            style={{ marginLeft: 6, width: 80, verticalAlign: 'middle' }} />
        </label>
        <span style={{ marginLeft: 'auto', fontSize: 10, color: '#1a4a1a', fontWeight: 'bold' }}>
          Budget: {fmt(balance)}
        </span>
      </div>

      {notifications.length > 0 && (
        <div style={{ padding: '4px 10px', background: '#fffbe6', borderBottom: '1px solid #c8b000', fontSize: 10, color: '#665500' }}>
          {notifications[notifications.length - 1]}
        </div>
      )}

      <div style={{ flex: 1, overflow: 'auto' }}>
        <table className="cm-table" style={{ width: '100%' }}>
          <thead>
            <tr>
              <th>Name</th>
              <th style={{ width: 40 }}>Pos</th>
              <th style={{ width: 30 }}>Age</th>
              <th style={{ width: 40 }}>Nat</th>
              <th style={{ width: 40 }}>CA</th>
              <th style={{ width: 150 }}>Club</th>
              <th style={{ width: 80 }}>Value</th>
              <th style={{ width: 80 }}>Wage/wk</th>
              <th style={{ width: 80 }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id}>
                <td style={{ fontWeight: 'bold' }}>{p.name}</td>
                <td>{p.pos}</td>
                <td>{p.age}</td>
                <td style={{ fontSize: 10 }}>{p.nat}</td>
                <td><RatingBox value={p.ca} /></td>
                <td style={{ fontSize: 10, color: '#555' }}>{p.club}</td>
                <td style={{ fontSize: 10 }}>{fmt(p.value)}</td>
                <td style={{ fontSize: 10 }}>{fmt(p.wage)}</td>
                <td>
                  <button className="cm-btn sm primary"
                    disabled={p.value > balance}
                    onClick={() => onBid(p)}>
                    Make Bid
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={9} style={{ textAlign: 'center', padding: 20, color: '#888', fontSize: 11 }}>
                No players found.
              </td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
