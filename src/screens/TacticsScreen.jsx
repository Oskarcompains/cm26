import { useState } from 'react'
import { RatingBox, StatBar, fmt, moraleColor } from '../components/shared'
import { FORMATIONS } from '../data/gameData'

function PitchSVG() {
  const s = 'rgba(255,255,255,0.55)'
  return (
    <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none"
      style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }}>
      <rect x="1.5" y="1" width="97" height="98" fill="none" stroke={s} strokeWidth="0.6" />
      <line x1="1.5" y1="50" x2="98.5" y2="50" stroke={s} strokeWidth="0.5" />
      <circle cx="50" cy="50" r="10" fill="none" stroke={s} strokeWidth="0.5" />
      <circle cx="50" cy="50" r="0.9" fill={s} />
      <rect x="22" y="1" width="56" height="19" fill="none" stroke={s} strokeWidth="0.5" />
      <rect x="35" y="1" width="30" height="8.5" fill="none" stroke={s} strokeWidth="0.5" />
      <circle cx="50" cy="12" r="0.7" fill={s} />
      <rect x="22" y="80" width="56" height="19" fill="none" stroke={s} strokeWidth="0.5" />
      <rect x="35" y="90.5" width="30" height="8.5" fill="none" stroke={s} strokeWidth="0.5" />
      <circle cx="50" cy="88" r="0.7" fill={s} />
      <rect x="40.5" y="0" width="19" height="1.5" fill="none" stroke={s} strokeWidth="0.5" />
      <rect x="40.5" y="98.5" width="19" height="1.5" fill="none" stroke={s} strokeWidth="0.5" />
      <path d="M1.5,3.5 Q3.5,1 5.5,3.5" fill="none" stroke={s} strokeWidth="0.4" />
      <path d="M94.5,3.5 Q96.5,1 98.5,3.5" fill="none" stroke={s} strokeWidth="0.4" />
      <path d="M1.5,96.5 Q3.5,99 5.5,96.5" fill="none" stroke={s} strokeWidth="0.4" />
      <path d="M94.5,96.5 Q96.5,99 98.5,96.5" fill="none" stroke={s} strokeWidth="0.4" />
      {[10, 20, 30, 40, 60, 70, 80, 90].map(y => (
        <rect key={y} x="1.5" y={y} width="97" height="10" fill="rgba(0,0,0,0.04)" />
      ))}
    </svg>
  )
}

export default function TacticsScreen({ players, lineup, setLineup, formation, setFormation }) {
  const [selectedSlot, setSelectedSlot] = useState(null)
  const [selectedPlayer, setSelectedPlayer] = useState(null)
  const slots = FORMATIONS[formation]

  function assignPlayer(pid) {
    if (selectedSlot === null) return
    const newLineup = [...lineup]
    const existingSlot = newLineup.indexOf(pid)
    if (existingSlot !== -1) newLineup[existingSlot] = newLineup[selectedSlot]
    newLineup[selectedSlot] = pid
    setLineup(newLineup)
    setSelectedSlot(null)
    setSelectedPlayer(null)
  }

  function getPlayerAt(slot) {
    return players.find(p => p.id === lineup[slot])
  }

  return (
    <div style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>
      {/* Player list */}
      <div style={{ width: 200, borderRight: '1px solid #9a9784', overflow: 'auto', flexShrink: 0 }}>
        <div style={{ padding: '4px 6px', background: '#bab7a4', borderBottom: '1px solid #9a9784', fontSize: 10, fontWeight: 'bold' }}>
          SQUAD — click to assign
        </div>
        {['GK', 'DEF', 'MID', 'FWD'].map(pos => (
          <div key={pos}>
            <div style={{ padding: '3px 6px', background: '#7a8b5a', color: '#fff', fontSize: 10 }}>{pos}</div>
            {players.filter(p => p.pos === pos).map(p => {
              const inLineup = lineup.includes(p.id)
              const isSel = selectedPlayer?.id === p.id
              return (
                <div key={p.id}
                  onClick={() => { setSelectedPlayer(p); if (selectedSlot !== null) assignPlayer(p.id) }}
                  style={{ padding: '3px 6px', cursor: 'pointer', fontSize: 11,
                    background: isSel ? '#b0c890' : inLineup ? '#e0edcc' : '#f5f2e8',
                    borderBottom: '1px solid #ddd', color: inLineup ? '#1a3a1a' : '#1a1a0a' }}>
                  <span style={{ fontWeight: inLineup ? 'bold' : 'normal' }}>{p.sn}</span>
                  <span style={{ float: 'right' }}><RatingBox value={p.ca} /></span>
                </div>
              )
            })}
          </div>
        ))}
      </div>

      {/* Pitch */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ padding: '4px 8px', background: '#bab7a4', borderBottom: '1px solid #9a9784',
          display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 11, fontWeight: 'bold' }}>Formation:</span>
          {Object.keys(FORMATIONS).map(f => (
            <button key={f} onClick={() => { setFormation(f); setSelectedSlot(null) }}
              className={`cm-btn sm ${formation === f ? 'active' : ''}`}>{f}</button>
          ))}
          {selectedSlot !== null && (
            <span style={{ marginLeft: 8, color: '#aa3300', fontSize: 11, fontWeight: 'bold' }}>
              ← Select a player for {slots[selectedSlot]?.role}
            </span>
          )}
        </div>
        <div style={{ flex: 1, padding: '12px 20px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'relative', width: 'min(420px, 100%)', aspectRatio: '0.65',
            background: 'linear-gradient(180deg,#2d7d32 0%,#388e3c 50%,#2d7d32 100%)',
            border: '2px solid #1b5e20', borderRadius: 2 }}>
            <PitchSVG />
            {slots.map((slot, i) => {
              const p = getPlayerAt(i)
              const isSel = selectedSlot === i
              return (
                <div key={i}
                  onClick={() => { setSelectedSlot(isSel ? null : i); setSelectedPlayer(p || null) }}
                  style={{ position: 'absolute', left: `${slot.x}%`, top: `${slot.y}%`,
                    transform: 'translate(-50%,-50%)', cursor: 'pointer', zIndex: 10,
                    display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ width: 26, height: 26, borderRadius: '50%',
                    background: isSel ? '#f5c500' : '#1a1a6a',
                    border: `2px solid ${isSel ? '#f5c500' : 'rgba(255,255,255,0.8)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#fff', fontSize: 9, fontWeight: 'bold',
                    boxShadow: isSel ? '0 0 8px #f5c500' : '0 1px 4px rgba(0,0,0,0.6)',
                    transition: 'all 0.15s' }}>
                    {p ? p.id : '?'}
                  </div>
                  <div style={{ fontSize: 9, color: '#fff', textShadow: '1px 1px 2px #000,-1px -1px 2px #000',
                    marginTop: 1, whiteSpace: 'nowrap', maxWidth: 56, textAlign: 'center', lineHeight: 1.2,
                    fontWeight: p ? 'bold' : 'normal' }}>
                    {p ? p.sn : <span style={{ color: '#ffdd99' }}>{slot.role}</span>}
                  </div>
                  {p && <div style={{ fontSize: 8, color: '#cfffcf', textShadow: '1px 1px 1px #000' }}>{slot.role}</div>}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Player detail */}
      <div style={{ width: 180, borderLeft: '1px solid #9a9784', flexShrink: 0, overflow: 'auto' }}>
        <div style={{ padding: '4px 6px', background: '#bab7a4', borderBottom: '1px solid #9a9784', fontSize: 10, fontWeight: 'bold' }}>
          PLAYER DETAILS
        </div>
        {selectedPlayer ? (
          <div style={{ padding: '8px 8px', fontSize: 11 }}>
            <div style={{ fontWeight: 'bold', marginBottom: 4 }}>{selectedPlayer.name}</div>
            <div style={{ marginBottom: 2, color: '#555' }}>{selectedPlayer.pos} · {selectedPlayer.nat} · {selectedPlayer.age}yrs</div>
            <div style={{ marginBottom: 8 }}>CA: <RatingBox value={selectedPlayer.ca} /> &nbsp; PA: <RatingBox value={selectedPlayer.pa} /></div>
            {[['Pace','pac'],['Strength','str'],['Stamina','sta'],['Technical','tec'],['Passing','pas'],['Shooting','sho'],['Defending','tac']].map(([label, k]) => (
              <div key={k} style={{ marginBottom: 4 }}>
                <div style={{ fontSize: 10, color: '#666', marginBottom: 1 }}>{label}</div>
                <StatBar value={selectedPlayer[k]} />
              </div>
            ))}
            <div style={{ marginTop: 8, borderTop: '1px solid #ccc', paddingTop: 6 }}>
              <div style={{ fontSize: 10, color: '#666' }}>Value: {fmt(selectedPlayer.value)}</div>
              <div style={{ fontSize: 10, color: '#666' }}>Wage: {fmt(selectedPlayer.wage)}/wk</div>
              <div style={{ fontSize: 10, color: moraleColor(selectedPlayer.morale) }}>{selectedPlayer.morale}</div>
            </div>
          </div>
        ) : (
          <div style={{ padding: 8, color: '#888', fontSize: 10 }}>
            Click a shirt on the pitch to select a position, then pick a player from the list.
          </div>
        )}
      </div>
    </div>
  )
}
