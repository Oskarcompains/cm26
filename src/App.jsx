import { useState, useEffect } from 'react'
import {
  INITIAL_PLAYERS, INITIAL_FIXTURES, INITIAL_RESULTS, INITIAL_TABLE,
  TRANSFER_MARKET, INITIAL_INBOX, CLUB, SEASON, INITIAL_DATE, INITIAL_LINEUP,
} from './data/gameData'
import { fmt } from './components/shared'
import OverviewScreen  from './screens/OverviewScreen'
import SquadScreen     from './screens/SquadScreen'
import TacticsScreen   from './screens/TacticsScreen'
import FixturesScreen  from './screens/FixturesScreen'
import ResultsScreen   from './screens/ResultsScreen'
import LeagueScreen    from './screens/LeagueScreen'
import TransfersScreen from './screens/TransfersScreen'
import InboxScreen     from './screens/InboxScreen'
import MatchScreen     from './screens/MatchScreen'

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
const WEEKDAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

function advanceDate(d, days = 7) {
  const date = new Date(d.year, MONTHS.indexOf(d.month), d.day)
  date.setDate(date.getDate() + days)
  return {
    weekday: WEEKDAYS[date.getDay()],
    day: date.getDate(),
    month: MONTHS[date.getMonth()],
    year: date.getFullYear(),
  }
}

function updateTable(table, fixture, juvGoals, oppGoals) {
  const isHome = fixture.home === 'Juventus'
  const juvTeam = 'Juventus'
  const oppTeam = isHome ? fixture.away : fixture.home
  const juvGF = juvGoals, juvGA = oppGoals
  const oppGF = oppGoals, oppGA = juvGoals

  return table.map(row => {
    if (row.team === juvTeam) {
      const w = juvGF > juvGA, d = juvGF === juvGA, l = juvGF < juvGA
      return {
        ...row, p: row.p + 1, w: row.w + (w ? 1 : 0), d: row.d + (d ? 1 : 0), l: row.l + (l ? 1 : 0),
        gf: row.gf + juvGF, ga: row.ga + juvGA, pts: row.pts + (w ? 3 : d ? 1 : 0),
        form: [...row.form.slice(-4), w ? 'W' : d ? 'D' : 'L'],
      }
    }
    if (row.team === oppTeam) {
      const w = oppGF > oppGA, d = oppGF === oppGA, l = oppGF < oppGA
      return {
        ...row, p: row.p + 1, w: row.w + (w ? 1 : 0), d: row.d + (d ? 1 : 0), l: row.l + (l ? 1 : 0),
        gf: row.gf + oppGF, ga: row.ga + oppGA, pts: row.pts + (w ? 3 : d ? 1 : 0),
        form: [...row.form.slice(-4), w ? 'W' : d ? 'D' : 'L'],
      }
    }
    return row
  }).sort((a, b) => b.pts - a.pts || (b.gf - b.ga) - (a.gf - a.ga))
    .map((row, i) => ({ ...row, pos: i + 1 }))
}

const SAVE_KEY = 'cm_save_v1'

function loadSave() {
  try {
    const s = localStorage.getItem(SAVE_KEY)
    return s ? JSON.parse(s) : null
  } catch { return null }
}

const NAV = [
  { section: 'CLUB',        items: [{ id: 'overview', label: 'Overview', icon: '🏠' }, { id: 'inbox', label: 'Inbox', icon: '📨' }] },
  { section: 'PLAYERS',     items: [{ id: 'squad', label: 'Squad', icon: '👥' }, { id: 'transfers', label: 'Transfers', icon: '💰' }] },
  { section: 'TEAM',        items: [{ id: 'tactics', label: 'Tactics', icon: '⚙' }] },
  { section: 'COMPETITION', items: [{ id: 'fixtures', label: 'Fixtures', icon: '📅' }, { id: 'results', label: 'Results', icon: '📋' }, { id: 'league', label: 'League', icon: '🏆' }] },
]

const PAGE_TITLES = {
  overview: 'Club Overview', squad: 'Squad', tactics: 'Tactics & Formation',
  fixtures: 'Fixtures', results: 'Results', league: 'Serie A Table',
  transfers: 'Transfer Market', inbox: 'Inbox', match: 'Match Day',
}

export default function App() {
  const saved = loadSave()

  const [screen,         setScreen]         = useState('overview')
  const [players,        setPlayers]        = useState(saved?.players        ?? INITIAL_PLAYERS)
  const [lineup,         setLineup]         = useState(saved?.lineup         ?? INITIAL_LINEUP)
  const [formation,      setFormation]      = useState(saved?.formation      ?? '4-4-2')
  const [balance,        setBalance]        = useState(saved?.balance        ?? CLUB.balance)
  const [fixtures,       setFixtures]       = useState(saved?.fixtures       ?? INITIAL_FIXTURES)
  const [results,        setResults]        = useState(saved?.results        ?? INITIAL_RESULTS)
  const [table,          setTable]          = useState(saved?.table          ?? INITIAL_TABLE)
  const [inbox,          setInbox]          = useState(saved?.inbox          ?? INITIAL_INBOX)
  const [market,         setMarket]         = useState(saved?.market         ?? TRANSFER_MARKET)
  const [gameDate,       setGameDate]       = useState(saved?.gameDate       ?? INITIAL_DATE)
  const [activeFixture,  setActiveFixture]  = useState(null)
  const [notifications,  setNotifications]  = useState([])
  const [selectedPlayer, setSelectedPlayer] = useState(null)

  // Persist game state
  useEffect(() => {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ players, lineup, formation, balance, fixtures, results, table, inbox, market, gameDate }))
  }, [players, lineup, formation, balance, fixtures, results, table, inbox, market, gameDate])

  function navigate(s) { setActiveFixture(null); setScreen(s) }

  function handlePlayMatch(fixture) { setActiveFixture(fixture); setScreen('match') }

  function handleMatchFinish(matchResult) {
    if (!matchResult) { setScreen('fixtures'); setActiveFixture(null); return }

    const { fixture, juvGoals, oppGoals, isHome, events } = matchResult
    const isJuvHome = fixture.home === 'Juventus'
    const hG = isJuvHome ? juvGoals : oppGoals
    const aG = isJuvHome ? oppGoals : juvGoals

    const newResult = {
      id: Date.now(), home: fixture.home, away: fixture.away,
      date: fixture.date, comp: fixture.comp, hG, aG,
      events: events.filter(e => e.isGoal || e.type === 'halftime' || e.type === 'fulltime')
        .map(e => ({ min: e.min, type: 'goal', team: e.type === 'goal_home' ? 'home' : e.type === 'goal_away' ? 'away' : 'neutral', text: e.text })),
    }

    setResults(prev => [newResult, ...prev.slice(0, 9)])
    setFixtures(prev => prev.filter(f => f.id !== fixture.id))

    if (fixture.comp.includes('Serie A')) {
      setTable(prev => updateTable(prev, fixture, juvGoals, oppGoals))
    }

    setGameDate(prev => advanceDate(prev, 7))
    setScreen('results')
    setActiveFixture(null)
  }

  function handleBid(player) {
    if (player.value > balance) return
    setBalance(b => b - player.value)
    setMarket(m => m.filter(p => p.id !== player.id))
    setPlayers(prev => [...prev, { ...player, inTactics: false, form: [6.5, 6.8, 7.0, 6.7, 6.9], morale: 'Good', contract: 2007 }])
    setNotifications(n => [...n, `✓ Bid accepted for ${player.name} — ${fmt(player.value)}`])
    addInboxMessage(`Transfer: ${player.name} signed`, `${player.name} (${player.pos}, ${player.nat}) has joined Juventus from ${player.club} for ${fmt(player.value)}. His contract runs until 2007.`)
  }

  function addInboxMessage(subject, body) {
    setInbox(prev => [{ id: Date.now(), from: 'Club Secretary', subject, date: `${gameDate.weekday} ${gameDate.day} ${gameDate.month}`, read: false, body }, ...prev])
  }

  function handleMarkRead(id) {
    setInbox(prev => prev.map(m => m.id === id ? { ...m, read: true } : m))
  }

  function handleReset() {
    if (!confirm('Reset all progress and start a new game?')) return
    localStorage.removeItem(SAVE_KEY)
    location.reload()
  }

  const unread = inbox.filter(m => !m.read).length
  const nextF = fixtures[0]
  const leagueRow = table.find(r => r.isUser)

  return (
    <>
      {/* Header */}
      <div className="cm-header">
        <div className="cm-header-club">
          <div className="crest">JUV</div>
          <span className="name">Juventus</span>
        </div>
        <div className="cm-header-info">
          {[
            ['Season',     SEASON],
            ['Date',       `${gameDate.weekday} ${gameDate.day} ${gameDate.month} ${gameDate.year}`],
            ['League',     leagueRow ? `${leagueRow.pos}${['st','nd','rd'][leagueRow.pos-1]||'th'} — ${leagueRow.pts}pts` : '—'],
            ['Balance',    fmt(balance)],
            ['Next Match', nextF ? `${nextF.home} v ${nextF.away}` : 'No fixtures'],
          ].map(([lbl, val]) => (
            <div key={lbl} className="hi">
              <span className="lbl">{lbl}</span>
              <span className="val" style={lbl === 'Balance' && balance < 5000000 ? { color: '#ffaaaa' } : {}}>{val}</span>
            </div>
          ))}
        </div>
        <div className="cm-header-right">
          <span style={{ color: '#c8e890' }}>Serie A 2003/04</span>
          <button className="cm-btn sm" style={{ marginLeft: 8, fontSize: 9, padding: '1px 6px', opacity: 0.7 }} onClick={handleReset}>New Game</button>
        </div>
      </div>

      {/* Body */}
      <div className="cm-layout">
        {/* Sidebar */}
        <div className="cm-sidebar">
          {NAV.map(section => (
            <div className="nav-section" key={section.section}>
              <div className="nav-label">{section.section}</div>
              {section.items.map(item => (
                <div key={item.id}
                  className={`nav-item${screen === item.id ? ' active' : ''}`}
                  onClick={() => navigate(item.id)}>
                  <span style={{ fontSize: 10 }}>{item.icon}</span>
                  <span>{item.label}</span>
                  {item.id === 'inbox' && unread > 0 && (
                    <span style={{ marginLeft: 'auto', background: '#cc2200', color: '#fff',
                      borderRadius: '50%', width: 14, height: 14, display: 'flex', alignItems: 'center',
                      justifyContent: 'center', fontSize: 8, fontWeight: 'bold' }}>{unread}</span>
                  )}
                </div>
              ))}
            </div>
          ))}

          {nextF && (
            <div className="next-match">
              <div className="nm-title">Next Match</div>
              <div className="nm-teams">{nextF.home}<br />vs {nextF.away}</div>
              <div className="nm-meta">{nextF.date} · {nextF.comp}</div>
              <button className="cm-btn sm primary" style={{ marginTop: 6, width: '100%' }}
                onClick={() => handlePlayMatch(nextF)}>▶ Play</button>
            </div>
          )}

          <div style={{ flex: 1 }} />
          <div style={{ padding: '6px 8px', fontSize: 9, color: '#6a8a4a', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            Championship Manager<br />03/04 · Unofficial Prototype
          </div>
        </div>

        {/* Main area */}
        <div className="cm-main">
          <div className="cm-content-header">
            <div className="cm-page-title">{PAGE_TITLES[screen] || screen}</div>
            {screen === 'squad' && (
              <div className="cm-tabs">
                <div className="cm-tab active">Squad</div>
                <div className="cm-tab" onClick={() => navigate('tactics')}>Tactics</div>
              </div>
            )}
            {screen === 'tactics' && (
              <div className="cm-tabs">
                <div className="cm-tab" onClick={() => navigate('squad')}>Squad</div>
                <div className="cm-tab active">Formation</div>
              </div>
            )}
            {['fixtures', 'results', 'league'].includes(screen) && (
              <div className="cm-tabs">
                {['fixtures', 'results', 'league'].map(s => (
                  <div key={s} className={`cm-tab${screen === s ? ' active' : ''}`}
                    onClick={() => navigate(s)} style={{ textTransform: 'capitalize' }}>{s}</div>
                ))}
              </div>
            )}
          </div>
          <div className="cm-content-body">
            {screen === 'overview'  && <OverviewScreen players={players} fixtures={fixtures} inbox={inbox} balance={balance} wages={CLUB.wages} onNavigate={navigate} />}
            {screen === 'squad'     && <SquadScreen players={players} selectedPlayer={selectedPlayer} onPlayerClick={setSelectedPlayer} />}
            {screen === 'tactics'   && <TacticsScreen players={players} lineup={lineup} setLineup={setLineup} formation={formation} setFormation={setFormation} />}
            {screen === 'fixtures'  && <FixturesScreen fixtures={fixtures} onPlayMatch={handlePlayMatch} />}
            {screen === 'results'   && <ResultsScreen results={results} />}
            {screen === 'league'    && <LeagueScreen table={table} />}
            {screen === 'transfers' && <TransfersScreen market={market} balance={balance} onBid={handleBid} notifications={notifications} />}
            {screen === 'inbox'     && <InboxScreen inbox={inbox} onMarkRead={handleMarkRead} />}
            {screen === 'match' && activeFixture && (
              <MatchScreen fixture={activeFixture} lineup={lineup} players={players} onFinish={handleMatchFinish} />
            )}
          </div>
        </div>
      </div>

      {/* Status bar */}
      <div className="cm-statusbar">
        <span>Juventus FC · Manager Mode · {SEASON}</span>
        <span style={{ color: '#fff', opacity: 0.6 }}>
          {players.filter(p => p.inTactics).length} in XI · {players.length} squad · Wages: {fmt(CLUB.wages)}/wk
        </span>
        <span>Serie A: {leagueRow?.pos ?? '?'}{['st','nd','rd'][leagueRow?.pos-1]||'th'} · UCL: QF</span>
      </div>
    </>
  )
}
