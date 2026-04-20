import { useState, useEffect, useRef } from 'react'
import { RatingBox } from '../components/shared'

const AWAY_NAMES = {
  'Inter Milan': ['Vieri','Zanetti','Materazzi','Cordoba','Favalli','Emre','Stankovic','Cambiasso','Recoba','Martins','Crespo'],
  'Lazio':       ['Peruzzi','Oddo','Mihajlovic','Nesta','Pancaro','Fiore','Albertini','Dabo','Cesar','Inzaghi','Corradi'],
  'Deportivo':   ['Molina','Scaloni','Romero','Andrade','Cesar','Fran','Mauro','Valeron','Luque','Albert','Pandiani'],
  'Udinese':     ['Turci','Zenoni','Bertotto','Candela','Vanoli','Pizarro','Semioli','Vidigal','Di Michele','Iaquinta','Pinzi'],
  'Bologna':     ['Pagliuca','Paramatti','Castellini','Falcone','Raggi','Fresi','Aimo','Dabo','Nervo','Signori','Tare'],
}

const POOLS = {
  kickoff:   ['The referee blows the whistle — the match is underway!','Both teams are ready. Kick-off!','And we\'re off here at the Stadio delle Alpi!'],
  shot_home: ['{p} gets a shot away but {gk} is equal to it.','A powerful drive from {p}, straight at the keeper.','Curling effort from {p}, {gk} tips it wide. Corner.'],
  shot_away: ['The visitors threaten through {p} but {gk} is alert.','Long-range attempt from {p} — over the bar.'],
  miss_home: ['{p} blazes over from a good position!','Oh no! {p} had the goal at his mercy but skied it!'],
  miss_away: ['The away side go close through {p}, thankfully off target.','A let-off for Juve — {p}\'s header just wide.'],
  goal_home: ['GOAL! {p} fires into the bottom corner! {score}','GOAL! Brilliant finish from {p}! {score}','IT\'S A GOAL! {p} puts Juventus ahead! {score}','WHAT A STRIKE FROM {p}! {score}'],
  goal_away: ['GOAL! The visitors score through {p}! {score}','A blow for Juventus — {p} equalises for {team}! {score}'],
  booking:   ['The referee shows {p} a yellow card.','Booking! {p} is cautioned for that foul.'],
  foul:      ['Foul by {p}. Free kick awarded to {team}.','Down goes {p2} — foul given against {p}.'],
  halftime:  ['HALF TIME. The referee ends the first half.','The whistle blows for half time. Time to reassess.'],
  fulltime:  ['FULL TIME! The final whistle has blown.','It\'s all over! The referee brings proceedings to a close.'],
  play:      ['Juventus dominate possession in the middle of the park.','The away side sit deep and look to hit on the counter.','A tactical battle developing here.','Play continues at a steady tempo.','Good interplay on the right flank. Corner won.','The ball is played back to {gk}, who takes his time.'],
}

function pick(arr, vars = {}) {
  let s = arr[Math.floor(Math.random() * arr.length)]
  Object.entries(vars).forEach(([k, v]) => { s = s.replace(new RegExp(`{${k}}`, 'g'), v) })
  return s
}

function generateMatchEvents(fixture, lineup, players) {
  const linedUp = lineup.map(id => players.find(p => p.id === id)).filter(Boolean)
  const avgCA = linedUp.reduce((s, p) => s + p.ca, 0) / linedUp.length
  const isHome = fixture.home === 'Juventus'
  const juvStr = avgCA * (isHome ? 1.08 : 0.95)
  const oppStr = (fixture.oppStr || 145) * (isHome ? 0.95 : 1.05)
  const pHome = juvStr / (juvStr + oppStr)

  const gk = linedUp.find(p => p.pos === 'GK')?.sn || 'Buffon'
  const outfield = linedUp.filter(p => p.pos !== 'GK')
  const fwds = outfield.filter(p => p.pos === 'FWD')
  const mids = outfield.filter(p => p.pos === 'MID')
  const defs = outfield.filter(p => p.pos === 'DEF')
  const opp = isHome ? fixture.away : fixture.home
  const oppNames = AWAY_NAMES[opp] || ['Silva','Perez','Costa','Martinez','Garcia','Lopez','Fernandez','Gomez']

  const juvPick = (weighted = true) => {
    if (!weighted) return outfield[Math.floor(Math.random() * outfield.length)].sn
    const r = Math.random()
    if (r < 0.45 && fwds.length) return fwds[Math.floor(Math.random() * fwds.length)].sn
    if (r < 0.75 && mids.length) return mids[Math.floor(Math.random() * mids.length)].sn
    return (defs.length ? defs : outfield)[Math.floor(Math.random() * (defs.length || outfield.length))].sn
  }
  const oppPick = () => oppNames[Math.floor(Math.random() * oppNames.length)]

  const events = []
  let jG = 0, oG = 0

  const mins = []
  for (let m = 2; m <= 89; m++) if (Math.random() < 0.095) mins.push(m)
  if (Math.random() < 0.5) mins.push(45)
  mins.sort((a, b) => a - b)

  events.push({ min: 0, type: 'kickoff', text: pick(POOLS.kickoff), score: '0-0', isGoal: false })

  for (const min of mins) {
    const juvEvent = Math.random() < pHome
    const r = Math.random()
    if (r < 0.18) {
      if (juvEvent) { jG++; events.push({ min, type: 'goal_home', team: 'juve', text: pick(POOLS.goal_home, { p: juvPick(), score: `${jG}-${oG}` }), score: `${jG}-${oG}`, isGoal: true }) }
      else { oG++; events.push({ min, type: 'goal_away', team: 'opp', text: pick(POOLS.goal_away, { p: oppPick(), team: opp, score: `${jG}-${oG}` }), score: `${jG}-${oG}`, isGoal: true }) }
    } else if (r < 0.38) {
      events.push({ min, type: 'shot', text: juvEvent ? pick(POOLS.shot_home, { p: juvPick(), gk: oppPick() }) : pick(POOLS.shot_away, { p: oppPick(), gk }), score: `${jG}-${oG}`, isGoal: false })
    } else if (r < 0.52) {
      events.push({ min, type: 'miss', text: juvEvent ? pick(POOLS.miss_home, { p: juvPick() }) : pick(POOLS.miss_away, { p: oppPick() }), score: `${jG}-${oG}`, isGoal: false })
    } else if (r < 0.62) {
      events.push({ min, type: 'booking', text: pick(POOLS.booking, { p: juvEvent ? juvPick(false) : oppPick() }), score: `${jG}-${oG}`, isGoal: false })
    } else if (r < 0.72) {
      const p = juvEvent ? juvPick(false) : oppPick()
      const p2 = juvEvent ? oppPick() : juvPick(false)
      events.push({ min, type: 'foul', text: pick(POOLS.foul, { p, p2, team: juvEvent ? opp : 'Juventus' }), score: `${jG}-${oG}`, isGoal: false })
    } else {
      events.push({ min, type: 'play', text: pick(POOLS.play, { gk }), score: `${jG}-${oG}`, isGoal: false })
    }
  }

  events.push({ min: 45, type: 'halftime', text: pick(POOLS.halftime), score: `${jG}-${oG}`, isGoal: false })
  events.push({ min: 90, type: 'fulltime', text: pick(POOLS.fulltime), score: `${jG}-${oG}`, isGoal: false })
  events.sort((a, b) => a.min - b.min)

  const ratings = {}
  linedUp.forEach(p => {
    let base = 5.5 + (p.ca - 130) / 60 + (Math.random() - 0.5) * 1.4
    if (jG > oG) base += 0.3
    if (jG < oG) base -= 0.4
    ratings[p.id] = Math.min(10, Math.max(4, parseFloat(base.toFixed(1))))
  })
  events.filter(e => e.type === 'goal_home').forEach(e => {
    const scorer = linedUp.find(p => e.text.includes(p.sn))
    if (scorer) ratings[scorer.id] = Math.min(10, ratings[scorer.id] + 0.8)
  })

  return { juvGoals: jG, oppGoals: oG, events, ratings, isHome, opp }
}

export default function MatchScreen({ fixture, lineup, players, onFinish }) {
  const [phase, setPhase] = useState('pre')
  const [cursor, setCursor] = useState(0)
  const [displayed, setDisplayed] = useState([])
  const [speed, setSpeed] = useState(600)
  const matchDataRef = useRef(null)
  const commsRef = useRef(null)

  if (!matchDataRef.current) matchDataRef.current = generateMatchEvents(fixture, lineup, players)
  const md = matchDataRef.current
  const isJuvHome = fixture.home === 'Juventus'
  const homeGoals = isJuvHome ? md.juvGoals : md.oppGoals
  const awayGoals = isJuvHome ? md.oppGoals : md.juvGoals
  const linedUp = lineup.map(id => players.find(p => p.id === id)).filter(Boolean)

  useEffect(() => {
    if (phase !== 'live') return
    if (cursor >= md.events.length) {
      setPhase('post')
      onFinish({ fixture, juvGoals: md.juvGoals, oppGoals: md.oppGoals, isHome: md.isHome, events: md.events })
      return
    }
    const t = setTimeout(() => {
      setDisplayed(prev => [...prev, md.events[cursor]])
      setCursor(c => c + 1)
      if (commsRef.current) commsRef.current.scrollTop = commsRef.current.scrollHeight
    }, speed)
    return () => clearTimeout(t)
  }, [phase, cursor, speed])

  const currentScore = displayed.length ? displayed[displayed.length - 1].score : '0-0'
  const [jScr, oScr] = currentScore.split('-').map(Number)
  const liveHome = isJuvHome ? jScr : oScr
  const liveAway = isJuvHome ? oScr : jScr

  function eventColor(ev) {
    if (ev.type === 'goal_home') return isJuvHome ? '#006600' : '#aa0000'
    if (ev.type === 'goal_away') return isJuvHome ? '#aa0000' : '#006600'
    if (ev.type === 'halftime' || ev.type === 'fulltime') return '#1a1a6a'
    if (ev.type === 'booking') return '#aa7700'
    return '#1a1a0a'
  }

  const juvWon = isJuvHome ? md.juvGoals > md.oppGoals : md.oppGoals > md.juvGoals

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg,#2d3a1a 0%,#3a5020 100%)', padding: '10px 16px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <div style={{ color: '#fff', fontSize: 11, opacity: 0.8 }}>{fixture.comp} · {fixture.round}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ color: '#fff', fontWeight: 'bold', fontSize: 14, textAlign: 'right', minWidth: 120 }}>{fixture.home}</div>
          <div style={{ background: 'rgba(0,0,0,0.4)', borderRadius: 4, padding: '6px 16px',
            fontSize: 24, fontWeight: 'bold', color: '#fff', letterSpacing: 4, fontFamily: 'monospace',
            border: '1px solid rgba(255,255,255,0.2)', minWidth: 100, textAlign: 'center' }}>
            {phase === 'pre' ? 'vs' : `${liveHome} - ${liveAway}`}
          </div>
          <div style={{ color: '#fff', fontWeight: 'bold', fontSize: 14, minWidth: 120 }}>{fixture.away}</div>
        </div>
        <div style={{ color: '#c8e890', fontSize: 11 }}>{fixture.date}</div>
      </div>

      {phase === 'pre' && (
        <div style={{ flex: 1, overflow: 'auto', padding: 16, display: 'flex', gap: 16 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 'bold', fontSize: 12, marginBottom: 8, color: '#3a4820' }}>Starting XI</div>
            <table className="cm-table" style={{ width: '100%' }}>
              <thead><tr><th style={{ width: 30 }}>#</th><th>Player</th><th style={{ width: 40 }}>Pos</th><th style={{ width: 40 }}>CA</th></tr></thead>
              <tbody>
                {linedUp.map((p, i) => (
                  <tr key={p.id}>
                    <td style={{ textAlign: 'center', color: '#888', fontSize: 10 }}>{i + 1}</td>
                    <td style={{ fontWeight: 'bold' }}>{p.name}</td>
                    <td>{p.pos}</td>
                    <td><RatingBox value={p.ca} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ width: 220, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ background: '#e8e5d4', border: '1px solid #9a9784', padding: 12, fontSize: 11 }}>
              <div style={{ fontWeight: 'bold', marginBottom: 8, color: '#3a4820' }}>Match Info</div>
              <div style={{ marginBottom: 4 }}>🏟 Stadio delle Alpi, Turin</div>
              <div style={{ marginBottom: 4 }}>🌤 Weather: Clear, 14°C</div>
              <div style={{ marginBottom: 4 }}>👥 Attendance: {(38000 + Math.floor(Math.random() * 5000)).toLocaleString()}</div>
              <div>🏆 {fixture.comp}</div>
            </div>
            <button className="cm-btn primary" style={{ padding: '10px 0', fontSize: 13, fontWeight: 'bold' }}
              onClick={() => { setPhase('live'); setCursor(0); setDisplayed([]) }}>
              ▶ KICK OFF
            </button>
            <button className="cm-btn" onClick={() => onFinish(null)}>← Back to Fixtures</button>
            <div style={{ background: '#e8e5d4', border: '1px solid #9a9784', padding: 8, fontSize: 10, color: '#555' }}>
              <div style={{ fontWeight: 'bold', marginBottom: 4 }}>Speed</div>
              <input type="range" min={100} max={1200} step={100} value={speed}
                onChange={e => setSpeed(+e.target.value)} style={{ width: '100%' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Fast</span><span>Slow</span></div>
            </div>
          </div>
        </div>
      )}

      {(phase === 'live' || phase === 'post') && (
        <div style={{ flex: 1, overflow: 'hidden', display: 'flex' }}>
          <div ref={commsRef} style={{ flex: 1, overflowY: 'auto', padding: '8px 12px', background: '#f5f2e8', borderRight: '1px solid #9a9784' }}>
            {displayed.map((ev, i) => (
              <div key={i} style={{ display: 'flex', gap: 8, padding: '3px 4px', borderBottom: '1px solid #e8e4d4',
                background: ev.isGoal ? 'rgba(0,100,0,0.06)' : ev.type === 'halftime' || ev.type === 'fulltime' ? 'rgba(0,0,100,0.06)' : 'transparent' }}>
                <span style={{ minWidth: 28, color: '#888', fontSize: 10, flexShrink: 0,
                  fontWeight: ev.isGoal || ev.type === 'halftime' || ev.type === 'fulltime' ? 'bold' : 'normal' }}>
                  {ev.min === 0 ? 'KO' : `${ev.min}'`}
                </span>
                <span style={{ fontSize: 11, color: eventColor(ev),
                  fontWeight: ev.isGoal || ev.type === 'halftime' || ev.type === 'fulltime' ? 'bold' : 'normal' }}>
                  {ev.text}
                </span>
                {ev.isGoal && (
                  <span style={{ marginLeft: 'auto', fontSize: 11, fontWeight: 'bold', flexShrink: 0,
                    color: (isJuvHome && ev.type === 'goal_home') || (!isJuvHome && ev.type === 'goal_away') ? '#006600' : '#aa0000' }}>
                    {ev.score}
                  </span>
                )}
              </div>
            ))}
            {phase === 'live' && <div style={{ padding: '6px 4px', color: '#888', fontSize: 10, fontStyle: 'italic' }}>● Live...</div>}
          </div>

          <div style={{ width: 200, flexShrink: 0, overflow: 'auto', padding: 8, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {phase === 'live' && (
              <>
                <div style={{ background: '#e8e5d4', border: '1px solid #9a9784', padding: 8 }}>
                  <div style={{ fontWeight: 'bold', marginBottom: 6, color: '#3a4820', fontSize: 11 }}>Live Score</div>
                  <div style={{ fontSize: 20, fontWeight: 'bold', textAlign: 'center', fontFamily: 'monospace', letterSpacing: 4, color: '#1a1a6a' }}>
                    {liveHome} – {liveAway}
                  </div>
                </div>
                <input type="range" min={100} max={1200} step={100} value={speed} onChange={e => setSpeed(+e.target.value)} style={{ width: '100%' }} />
                <button className="cm-btn sm" onClick={() => setSpeed(50)}>⚡ Skip to End</button>
              </>
            )}
            {phase === 'post' && (
              <>
                <div style={{ background: '#e8e5d4', border: '1px solid #9a9784', padding: 10 }}>
                  <div style={{ fontWeight: 'bold', fontSize: 12, marginBottom: 6, color: '#3a4820', textAlign: 'center' }}>FULL TIME</div>
                  <div style={{ fontSize: 22, fontWeight: 'bold', textAlign: 'center', fontFamily: 'monospace', color: '#1a1a6a', letterSpacing: 4 }}>
                    {homeGoals} – {awayGoals}
                  </div>
                  <div style={{ textAlign: 'center', fontSize: 10, marginTop: 4, fontWeight: 'bold',
                    color: juvWon ? '#007700' : md.juvGoals === md.oppGoals ? '#888' : '#aa0000' }}>
                    {juvWon ? 'Victory!' : md.juvGoals === md.oppGoals ? 'Draw' : 'Defeat'}
                  </div>
                </div>
                <div style={{ background: '#e8e5d4', border: '1px solid #9a9784', padding: 8 }}>
                  <div style={{ fontWeight: 'bold', fontSize: 10, marginBottom: 6, color: '#3a4820' }}>Player Ratings</div>
                  {linedUp.map(p => {
                    const r = md.ratings[p.id] || 6.0
                    return (
                      <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '2px 0', borderBottom: '1px solid #ddd', fontSize: 10 }}>
                        <span>{p.sn}</span>
                        <span style={{ fontWeight: 'bold', color: r >= 8 ? '#007700' : r >= 7 ? '#228b22' : r >= 6 ? '#888800' : r >= 5 ? '#cc6600' : '#aa0000' }}>
                          {r.toFixed(1)}
                        </span>
                      </div>
                    )
                  })}
                </div>
                <button className="cm-btn primary" onClick={() => onFinish(null)}>← Continue</button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
