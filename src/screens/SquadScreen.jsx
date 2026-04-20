import { useState } from 'react'
import { RatingBox, StatBar, AvgForm, fmt, moraleColor } from '../components/shared'

export default function SquadScreen({ players, selectedPlayer, onPlayerClick }) {
  const [sortKey, setSortKey] = useState('ca')
  const [sortDir, setSortDir] = useState(-1)
  const [posFilter, setPosFilter] = useState('ALL')

  const sorted = [...players]
    .filter(p => posFilter === 'ALL' || p.pos === posFilter)
    .sort((a, b) => (a[sortKey] > b[sortKey] ? 1 : -1) * sortDir)

  function toggleSort(k) {
    if (sortKey === k) setSortDir(d => -d)
    else { setSortKey(k); setSortDir(-1) }
  }

  const cols = [
    { key: 'name',     label: 'Name',     w: 160 },
    { key: 'pos',      label: 'Pos',      w: 34  },
    { key: 'age',      label: 'Age',      w: 30  },
    { key: 'nat',      label: 'Nat',      w: 34  },
    { key: 'ca',       label: 'Abi',      w: 40  },
    { key: 'pa',       label: 'Pot',      w: 40  },
    { key: 'pac',      label: 'Pac',      w: 60  },
    { key: 'str',      label: 'Str',      w: 60  },
    { key: 'sta',      label: 'Sta',      w: 60  },
    { key: 'tec',      label: 'Tec',      w: 60  },
    { key: 'pas',      label: 'Pas',      w: 60  },
    { key: 'sho',      label: 'Sho',      w: 60  },
    { key: 'tac',      label: 'Def',      w: 60  },
    { key: 'wage',     label: 'Wage/wk',  w: 70  },
    { key: 'value',    label: 'Value',    w: 70  },
    { key: 'contract', label: 'Expires',  w: 50  },
    { key: 'morale',   label: 'Morale',   w: 90  },
    { key: 'form',     label: 'Form',     w: 90  },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      <div style={{ padding: '4px 8px', background: '#bab7a4', borderBottom: '1px solid #9a9784',
        display: 'flex', gap: 6, alignItems: 'center' }}>
        <span style={{ fontSize: 11, fontWeight: 'bold', marginRight: 4 }}>View:</span>
        {['ALL', 'GK', 'DEF', 'MID', 'FWD'].map(f => (
          <button key={f} onClick={() => setPosFilter(f)}
            className={`cm-btn sm ${posFilter === f ? 'active' : ''}`}>{f}</button>
        ))}
        <span style={{ marginLeft: 'auto', fontSize: 10, color: '#666' }}>
          {players.filter(p => p.inTactics).length} in first XI · {players.length} total
        </span>
      </div>
      <div style={{ flex: 1, overflow: 'auto' }}>
        <table className="cm-table" style={{ minWidth: 900 }}>
          <thead>
            <tr>
              {cols.map(c => (
                <th key={c.key} style={{ width: c.w, cursor: 'pointer', userSelect: 'none' }}
                  onClick={() => toggleSort(c.key)}>
                  {c.label}{sortKey === c.key ? (sortDir === 1 ? '▲' : '▼') : ''}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map(p => (
              <tr key={p.id} className={selectedPlayer?.id === p.id ? 'sel' : ''}
                style={{ cursor: 'pointer' }} onClick={() => onPlayerClick(p)}>
                <td style={{ fontWeight: p.inTactics ? 'bold' : 'normal', color: p.inTactics ? '#1a3a1a' : '#1a1a0a' }}>{p.name}</td>
                <td style={{ color: '#555' }}>{p.pos}</td>
                <td>{p.age}</td>
                <td style={{ fontSize: 10 }}>{p.nat}</td>
                <td><RatingBox value={p.ca} /></td>
                <td><RatingBox value={p.pa} /></td>
                <td><StatBar value={p.pac} /></td>
                <td><StatBar value={p.str} /></td>
                <td><StatBar value={p.sta} /></td>
                <td><StatBar value={p.tec} /></td>
                <td><StatBar value={p.pas} /></td>
                <td><StatBar value={p.sho} /></td>
                <td><StatBar value={p.tac} /></td>
                <td style={{ fontSize: 10 }}>{fmt(p.wage)}</td>
                <td style={{ fontSize: 10 }}>{fmt(p.value)}</td>
                <td style={{ color: p.contract <= 2004 ? '#cc2200' : '#444' }}>{p.contract}</td>
                <td style={{ color: moraleColor(p.morale), fontSize: 10 }}>{p.morale}</td>
                <td><AvgForm form={p.form} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
