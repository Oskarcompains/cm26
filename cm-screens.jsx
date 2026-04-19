// Championship Manager — Screen Components
// Exported to window for use by main app

const { useState, useEffect, useRef, useCallback } = React;

// ─── Shared UI Primitives ──────────────────────────────────────────────────

function ca2class(v) {
  if (v >= 180) return "ra ra6";
  if (v >= 160) return "ra ra5";
  if (v >= 140) return "ra ra4";
  if (v >= 120) return "ra ra3";
  if (v >= 100) return "ra ra2";
  if (v >= 75)  return "ra ra1";
  return "ra ra0";
}

function RatingBox({ value }) {
  return <span className={ca2class(value)}>{value}</span>;
}

function StatBar({ value, max=20 }) {
  const pct = Math.round((value / max) * 100);
  const color = pct >= 85 ? "#1a8c1a" : pct >= 65 ? "#6aaa2a" : pct >= 45 ? "#c8a000" : "#cc3300";
  return (
    <div style={{ display:"flex", alignItems:"center", gap:3 }}>
      <div style={{ width:60, height:7, background:"#c8c4b0", borderRadius:2, overflow:"hidden" }}>
        <div style={{ width:`${pct}%`, height:"100%", background:color }} />
      </div>
      <span style={{ fontSize:10, color:"#444", minWidth:14 }}>{value}</span>
    </div>
  );
}

function FormBadge({ r }) {
  const bg = r==="W"?"#1a7a1a":r==="D"?"#777":"#aa1a1a";
  return <span style={{ background:bg, color:"#fff", fontSize:9, padding:"0 3px", marginRight:1, display:"inline-block", minWidth:12, textAlign:"center" }}>{r}</span>;
}

function AvgForm({ form }) {
  if (!form || !form.length) return null;
  const avg = (form.reduce((a,b)=>a+b,0)/form.length).toFixed(1);
  return <span style={{ fontSize:10, color: avg>=7.5?"#1a7a1a":avg>=6.5?"#888":"#aa1a1a", fontWeight:"bold" }}>{avg}</span>;
}

function fmt(n) {
  if (n >= 1000000) return `€${(n/1000000).toFixed(1)}M`;
  if (n >= 1000)    return `€${(n/1000).toFixed(0)}k`;
  return `€${n}`;
}

function moraleColor(m) {
  const map = { "Excellent":"#007700","Very Happy":"#228b22","Happy":"#558b22","Fairly Happy":"#888800","Content":"#888","Unsettled":"#cc6600","Unhappy":"#cc2200" };
  return map[m] || "#444";
}

// ─── Squad Screen ──────────────────────────────────────────────────────────

const SQUAD_COLS = [
  { key:"name",     label:"Name",      w:160, render:(p)=> <span style={{fontWeight:p.inTactics?"bold":"normal"}}>{p.name}</span> },
  { key:"pos",      label:"Pos",       w:34,  render:(p)=> <span style={{color:"#555"}}>{p.pos}</span> },
  { key:"age",      label:"Age",       w:30,  render:(p)=> p.age },
  { key:"nat",      label:"Nat",       w:34,  render:(p)=> p.nat },
  { key:"ca",       label:"Abi",       w:40,  render:(p)=> <RatingBox value={p.ca}/> },
  { key:"pa",       label:"Pot",       w:40,  render:(p)=> <RatingBox value={p.pa}/> },
  { key:"pac",      label:"Pac",       w:60,  render:(p)=> <StatBar value={p.pac}/> },
  { key:"str",      label:"Str",       w:60,  render:(p)=> <StatBar value={p.str}/> },
  { key:"sta",      label:"Sta",       w:60,  render:(p)=> <StatBar value={p.sta}/> },
  { key:"tec",      label:"Tec",       w:60,  render:(p)=> <StatBar value={p.tec}/> },
  { key:"pas",      label:"Pas",       w:60,  render:(p)=> <StatBar value={p.pas}/> },
  { key:"sho",      label:"Sho",       w:60,  render:(p)=> <StatBar value={p.sho}/> },
  { key:"tac",      label:"Def",       w:60,  render:(p)=> <StatBar value={p.tac}/> },
  { key:"wage",     label:"Wage/wk",   w:70,  render:(p)=> <span style={{fontSize:10}}>{fmt(p.wage)}</span> },
  { key:"value",    label:"Value",     w:70,  render:(p)=> <span style={{fontSize:10}}>{fmt(p.value)}</span> },
  { key:"contract", label:"Expires",   w:50,  render:(p)=> <span style={{color:p.contract<=2004?"#cc2200":"#444"}}>{p.contract}</span> },
  { key:"morale",   label:"Morale",    w:90,  render:(p)=> <span style={{color:moraleColor(p.morale),fontSize:10}}>{p.morale}</span> },
  { key:"form",     label:"Form",      w:90,  render:(p)=> <AvgForm form={p.form}/> },
];

function SquadScreen({ players, onPlayerClick, selectedPlayer }) {
  const [sortKey, setSortKey] = useState("ca");
  const [sortDir, setSortDir] = useState(-1);
  const [posFilter, setPosFilter] = useState("ALL");

  const sorted = [...players]
    .filter(p => posFilter==="ALL" || p.pos===posFilter)
    .sort((a,b) => (a[sortKey] > b[sortKey] ? 1 : -1) * sortDir);

  function toggleSort(k) {
    if (sortKey===k) setSortDir(d=>-d);
    else { setSortKey(k); setSortDir(-1); }
  }

  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100%", overflow:"hidden" }}>
      <div style={{ padding:"4px 8px", background:"#bab7a4", borderBottom:"1px solid #9a9784", display:"flex", gap:6, alignItems:"center" }}>
        <span style={{ fontSize:11, fontWeight:"bold", marginRight:4 }}>View:</span>
        {["ALL","GK","DEF","MID","FWD"].map(f=>(
          <button key={f} onClick={()=>setPosFilter(f)}
            className={`cm-btn sm ${posFilter===f?"active":""}`}>{f}</button>
        ))}
        <span style={{ marginLeft:"auto", fontSize:10, color:"#666" }}>
          {players.filter(p=>p.inTactics).length} in first XI · {players.length} total
        </span>
      </div>
      <div style={{ flex:1, overflow:"auto" }}>
        <table className="cm-table" style={{ minWidth:900 }}>
          <thead>
            <tr>
              {SQUAD_COLS.map(c=>(
                <th key={c.key} style={{ width:c.w, cursor:"pointer", userSelect:"none" }}
                  onClick={()=>toggleSort(c.key)}>
                  {c.label}{sortKey===c.key?(sortDir===1?"▲":"▼"):""}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((p,i)=>(
              <tr key={p.id} className={selectedPlayer?.id===p.id?"sel":""}
                  style={{ cursor:"pointer" }}
                  onClick={()=>onPlayerClick(p)}>
                <td style={{ fontWeight:p.inTactics?"bold":"normal", color:p.inTactics?"#1a3a1a":"#1a1a0a" }}>{p.name}</td>
                <td style={{ color:"#555" }}>{p.pos}</td>
                <td>{p.age}</td>
                <td style={{ fontSize:10 }}>{p.nat}</td>
                <td><RatingBox value={p.ca}/></td>
                <td><RatingBox value={p.pa}/></td>
                <td><StatBar value={p.pac}/></td>
                <td><StatBar value={p.str}/></td>
                <td><StatBar value={p.sta}/></td>
                <td><StatBar value={p.tec}/></td>
                <td><StatBar value={p.pas}/></td>
                <td><StatBar value={p.sho}/></td>
                <td><StatBar value={p.tac}/></td>
                <td style={{ fontSize:10 }}>{fmt(p.wage)}</td>
                <td style={{ fontSize:10 }}>{fmt(p.value)}</td>
                <td style={{ color:p.contract<=2004?"#cc2200":"#444" }}>{p.contract}</td>
                <td style={{ color:moraleColor(p.morale), fontSize:10 }}>{p.morale}</td>
                <td><AvgForm form={p.form}/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Tactics Screen ─────────────────────────────────────────────────────────

function PitchSVG() {
  const s = "rgba(255,255,255,0.55)";
  return (
    <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none"
      style={{ position:"absolute", top:0, left:0, pointerEvents:"none" }}>
      <rect x="1.5" y="1" width="97" height="98" fill="none" stroke={s} strokeWidth="0.6"/>
      <line x1="1.5" y1="50" x2="98.5" y2="50" stroke={s} strokeWidth="0.5"/>
      <circle cx="50" cy="50" r="10" fill="none" stroke={s} strokeWidth="0.5"/>
      <circle cx="50" cy="50" r="0.9" fill={s}/>
      {/* Top penalty area */}
      <rect x="22" y="1" width="56" height="19" fill="none" stroke={s} strokeWidth="0.5"/>
      <rect x="35" y="1" width="30" height="8.5" fill="none" stroke={s} strokeWidth="0.5"/>
      <circle cx="50" cy="12" r="0.7" fill={s}/>
      {/* Bottom penalty area */}
      <rect x="22" y="80" width="56" height="19" fill="none" stroke={s} strokeWidth="0.5"/>
      <rect x="35" y="90.5" width="30" height="8.5" fill="none" stroke={s} strokeWidth="0.5"/>
      <circle cx="50" cy="88" r="0.7" fill={s}/>
      {/* Goals */}
      <rect x="40.5" y="0" width="19" height="1.5" fill="none" stroke={s} strokeWidth="0.5"/>
      <rect x="40.5" y="98.5" width="19" height="1.5" fill="none" stroke={s} strokeWidth="0.5"/>
      {/* Corner arcs */}
      <path d="M1.5,3.5 Q3.5,1 5.5,3.5" fill="none" stroke={s} strokeWidth="0.4"/>
      <path d="M94.5,3.5 Q96.5,1 98.5,3.5" fill="none" stroke={s} strokeWidth="0.4"/>
      <path d="M1.5,96.5 Q3.5,99 5.5,96.5" fill="none" stroke={s} strokeWidth="0.4"/>
      <path d="M94.5,96.5 Q96.5,99 98.5,96.5" fill="none" stroke={s} strokeWidth="0.4"/>
      {/* Stripes */}
      {[10,20,30,40,60,70,80,90].map(y=>(
        <rect key={y} x="1.5" y={y} width="97" height="10" fill="rgba(0,0,0,0.04)"/>
      ))}
    </svg>
  );
}

function TacticsScreen({ players, lineup, setLineup, formation, setFormation }) {
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const slots = CM.formations[formation];

  function assignPlayer(pid) {
    if (selectedSlot === null) return;
    const newLineup = [...lineup];
    // swap if already in lineup
    const existingSlot = newLineup.indexOf(pid);
    if (existingSlot !== -1) {
      newLineup[existingSlot] = newLineup[selectedSlot];
    }
    newLineup[selectedSlot] = pid;
    setLineup(newLineup);
    setSelectedSlot(null);
    setSelectedPlayer(null);
  }

  function getPlayerAt(slot) {
    const pid = lineup[slot];
    return players.find(p => p.id === pid);
  }

  const sc = "#1a1a6a";

  return (
    <div style={{ display:"flex", height:"100%", overflow:"hidden" }}>
      {/* Player list */}
      <div style={{ width:200, borderRight:"1px solid #9a9784", overflow:"auto", flexShrink:0 }}>
        <div style={{ padding:"4px 6px", background:"#bab7a4", borderBottom:"1px solid #9a9784", fontSize:10, fontWeight:"bold" }}>
          SQUAD — click to assign to selected slot
        </div>
        {["GK","DEF","MID","FWD"].map(pos=>(
          <div key={pos}>
            <div style={{ padding:"3px 6px", background:"#7a8b5a", color:"#fff", fontSize:10 }}>{pos}</div>
            {players.filter(p=>p.pos===pos).map(p=>{
              const inLineup = lineup.includes(p.id);
              const isSelected = selectedPlayer?.id === p.id;
              return (
                <div key={p.id}
                  onClick={()=>{ setSelectedPlayer(p); if(selectedSlot!==null) assignPlayer(p.id); }}
                  style={{ padding:"3px 6px", cursor:"pointer", fontSize:11,
                    background: isSelected?"#b0c890":inLineup?"#e0edcc":"#f5f2e8",
                    borderBottom:"1px solid #ddd",
                    color: inLineup?"#1a3a1a":"#1a1a0a" }}>
                  <span style={{ fontWeight:inLineup?"bold":"normal" }}>{p.sn}</span>
                  <span style={{ float:"right" }}><RatingBox value={p.ca}/></span>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Pitch */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
        <div style={{ padding:"4px 8px", background:"#bab7a4", borderBottom:"1px solid #9a9784", display:"flex", gap:8, alignItems:"center" }}>
          <span style={{ fontSize:11, fontWeight:"bold" }}>Formation:</span>
          {Object.keys(CM.formations).map(f=>(
            <button key={f} onClick={()=>{ setFormation(f); setSelectedSlot(null); }}
              className={`cm-btn sm ${formation===f?"active":""}`}>{f}</button>
          ))}
          {selectedSlot!==null && (
            <span style={{ marginLeft:8, color:"#aa3300", fontSize:11, fontWeight:"bold" }}>
              ← Select a player for slot {slots[selectedSlot]?.role}
            </span>
          )}
        </div>
        <div style={{ flex:1, padding:"12px 20px", overflow:"hidden", display:"flex", alignItems:"center", justifyContent:"center" }}>
          <div style={{ position:"relative", width:"min(420px, 100%)", aspectRatio:"0.65",
            background:"linear-gradient(180deg, #2d7d32 0%, #388e3c 50%, #2d7d32 100%)",
            border:"2px solid #1b5e20", borderRadius:2 }}>
            <PitchSVG/>
            {slots.map((slot, i) => {
              const p = getPlayerAt(i);
              const isSel = selectedSlot === i;
              return (
                <div key={i}
                  onClick={()=>{ setSelectedSlot(isSel?null:i); setSelectedPlayer(p||null); }}
                  style={{ position:"absolute",
                    left:`${slot.x}%`, top:`${slot.y}%`,
                    transform:"translate(-50%,-50%)",
                    cursor:"pointer", zIndex:10,
                    display:"flex", flexDirection:"column", alignItems:"center" }}>
                  <div style={{
                    width:26, height:26, borderRadius:"50%",
                    background: isSel?"#f5c500":sc,
                    border:`2px solid ${isSel?"#f5c500":"rgba(255,255,255,0.8)"}`,
                    display:"flex", alignItems:"center", justifyContent:"center",
                    color:"#fff", fontSize:9, fontWeight:"bold",
                    boxShadow: isSel?"0 0 8px #f5c500":"0 1px 4px rgba(0,0,0,0.6)",
                    transition:"all 0.15s"
                  }}>
                    {p ? p.id : "?"}
                  </div>
                  <div style={{ fontSize:9, color:"#fff", textShadow:"1px 1px 2px #000,-1px -1px 2px #000",
                    marginTop:1, whiteSpace:"nowrap", maxWidth:56, textAlign:"center", lineHeight:1.2,
                    fontWeight: p?"bold":"normal" }}>
                    {p ? p.sn : <span style={{color:"#ffdd99"}}>{slot.role}</span>}
                  </div>
                  {p && <div style={{ fontSize:8, color:"#cfffcf", textShadow:"1px 1px 1px #000" }}>
                    {slot.role}
                  </div>}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right panel: selected player detail */}
      <div style={{ width:180, borderLeft:"1px solid #9a9784", flexShrink:0, overflow:"auto" }}>
        <div style={{ padding:"4px 6px", background:"#bab7a4", borderBottom:"1px solid #9a9784", fontSize:10, fontWeight:"bold" }}>
          PLAYER DETAILS
        </div>
        {selectedPlayer ? (
          <div style={{ padding:"8px 8px", fontSize:11 }}>
            <div style={{ fontWeight:"bold", marginBottom:4 }}>{selectedPlayer.name}</div>
            <div style={{ marginBottom:2, color:"#555" }}>{selectedPlayer.pos} · {selectedPlayer.nat} · {selectedPlayer.age}yrs</div>
            <div style={{ marginBottom:8 }}>CA: <RatingBox value={selectedPlayer.ca}/> &nbsp; PA: <RatingBox value={selectedPlayer.pa}/></div>
            {[["Pace","pac"],["Strength","str"],["Stamina","sta"],["Technical","tec"],["Passing","pas"],["Shooting","sho"],["Defending","tac"]].map(([label,k])=>(
              <div key={k} style={{ marginBottom:4 }}>
                <div style={{ fontSize:10, color:"#666", marginBottom:1 }}>{label}</div>
                <StatBar value={selectedPlayer[k]}/>
              </div>
            ))}
            <div style={{ marginTop:8, borderTop:"1px solid #ccc", paddingTop:6 }}>
              <div style={{ fontSize:10, color:"#666" }}>Value: {fmt(selectedPlayer.value)}</div>
              <div style={{ fontSize:10, color:"#666" }}>Wage: {fmt(selectedPlayer.wage)}/wk</div>
              <div style={{ fontSize:10, color:moraleColor(selectedPlayer.morale) }}>{selectedPlayer.morale}</div>
            </div>
          </div>
        ) : (
          <div style={{ padding:8, color:"#888", fontSize:10 }}>
            Click a shirt on the pitch to select a position, then pick a player from the list.
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Fixtures Screen ─────────────────────────────────────────────────────────

function FixturesScreen({ fixtures, onPlayMatch }) {
  return (
    <div style={{ padding:8, overflow:"auto", height:"100%" }}>
      <div style={{ marginBottom:8, fontSize:11, fontWeight:"bold", color:"#3a4820" }}>
        Upcoming Fixtures — 2003/04
      </div>
      <table className="cm-table" style={{ width:"100%" }}>
        <thead>
          <tr>
            <th style={{width:90}}>Date</th>
            <th style={{width:70}}>Competition</th>
            <th style={{width:60}}>Round</th>
            <th style={{width:140}}>Home</th>
            <th style={{width:30}}>vs</th>
            <th style={{width:140}}>Away</th>
            <th style={{width:80}}>Action</th>
          </tr>
        </thead>
        <tbody>
          {fixtures.map((f,i)=>(
            <tr key={f.id}>
              <td style={{fontSize:10}}>{f.date}</td>
              <td style={{fontSize:10,color:f.comp.includes("UCL")?"#00006a":"#1a1a0a"}}>{f.comp}</td>
              <td style={{fontSize:10}}>{f.round}</td>
              <td style={{fontWeight:f.home==="Juventus"?"bold":"normal",color:f.home==="Juventus"?"#1a3a1a":"#1a1a0a"}}>{f.home}</td>
              <td style={{textAlign:"center",color:"#888",fontSize:10}}>v</td>
              <td style={{fontWeight:f.away==="Juventus"?"bold":"normal",color:f.away==="Juventus"?"#1a3a1a":"#1a1a0a"}}>{f.away}</td>
              <td>
                <button className="cm-btn sm primary" onClick={()=>onPlayMatch(f)}>&#9654; Play</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Results Screen ──────────────────────────────────────────────────────────

function ResultsScreen({ results }) {
  const [expanded, setExpanded] = useState(null);
  return (
    <div style={{ padding:8, overflow:"auto", height:"100%" }}>
      <div style={{ marginBottom:8, fontSize:11, fontWeight:"bold", color:"#3a4820" }}>Recent Results</div>
      <table className="cm-table" style={{ width:"100%" }}>
        <thead>
          <tr>
            <th style={{width:90}}>Date</th>
            <th style={{width:70}}>Competition</th>
            <th style={{width:140}}>Home</th>
            <th style={{width:60,textAlign:"center"}}>Score</th>
            <th style={{width:140}}>Away</th>
            <th style={{width:40}}>Detail</th>
          </tr>
        </thead>
        <tbody>
          {results.map(r=>{
            const juvHome = r.home==="Juventus";
            const juvScore = juvHome ? r.hG : r.aG;
            const oppScore = juvHome ? r.aG : r.hG;
            const res = juvScore>oppScore?"W":juvScore===oppScore?"D":"L";
            const resColor = res==="W"?"#007700":res==="D"?"#888":"#aa0000";
            return (
              <React.Fragment key={r.id}>
                <tr style={{cursor:"pointer"}} onClick={()=>setExpanded(expanded===r.id?null:r.id)}>
                  <td style={{fontSize:10}}>{r.date}</td>
                  <td style={{fontSize:10}}>{r.comp}</td>
                  <td style={{fontWeight:r.home==="Juventus"?"bold":"normal"}}>{r.home}</td>
                  <td style={{textAlign:"center",fontWeight:"bold",fontSize:13,letterSpacing:2}}>
                    <span style={{color:juvHome&&r.hG>r.aG?"#007700":!juvHome&&r.aG>r.hG?"#007700":"#1a1a0a"}}>{r.hG}</span>
                    <span style={{color:"#888",margin:"0 2px"}}>-</span>
                    <span style={{color:!juvHome&&r.aG>r.hG?"#007700":juvHome&&r.hG>r.aG?"#007700":"#1a1a0a"}}>{r.aG}</span>
                    &nbsp;<span style={{fontSize:10,fontWeight:"bold",color:resColor,border:`1px solid ${resColor}`,padding:"0 2px"}}>{res}</span>
                  </td>
                  <td style={{fontWeight:r.away==="Juventus"?"bold":"normal"}}>{r.away}</td>
                  <td style={{color:"#555",fontSize:10}}>&#9660;</td>
                </tr>
                {expanded===r.id && (
                  <tr>
                    <td colSpan={6} style={{background:"#eae7d6",padding:"6px 16px"}}>
                      {r.events.map((ev,i)=>(
                        <div key={i} style={{fontSize:10,padding:"2px 0",borderBottom:"1px solid #ddd",
                          color:ev.team==="home"?(r.home==="Juventus"?"#007700":"#aa0000"):
                                ev.team==="away"?(r.away==="Juventus"?"#007700":"#aa0000"):"#444"}}>
                          <span style={{fontWeight:"bold",marginRight:6}}>{ev.min}'</span>{ev.text}
                        </div>
                      ))}
                    </td>
                  </tr>
                )}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// ─── League Table ──────────────────────────────────────────────────────────

function LeagueScreen({ table }) {
  return (
    <div style={{ padding:8, overflow:"auto", height:"100%" }}>
      <div style={{ marginBottom:8, fontSize:11, fontWeight:"bold", color:"#3a4820" }}>
        Serie A Table — 2003/04
      </div>
      <table className="cm-table" style={{ width:"100%" }}>
        <thead>
          <tr>
            <th style={{width:30}}>Pos</th>
            <th>Team</th>
            <th style={{width:30,textAlign:"center"}}>P</th>
            <th style={{width:30,textAlign:"center"}}>W</th>
            <th style={{width:30,textAlign:"center"}}>D</th>
            <th style={{width:30,textAlign:"center"}}>L</th>
            <th style={{width:35,textAlign:"center"}}>GF</th>
            <th style={{width:35,textAlign:"center"}}>GA</th>
            <th style={{width:40,textAlign:"center"}}>GD</th>
            <th style={{width:40,textAlign:"center"}}>Pts</th>
            <th style={{width:90}}>Form</th>
          </tr>
        </thead>
        <tbody>
          {table.map(row=>(
            <tr key={row.pos} style={{ background: row.isUser?"#d8edc8":undefined, fontWeight:row.isUser?"bold":"normal" }}>
              <td style={{textAlign:"center",color:row.pos<=4?"#00006a":row.pos>=17?"#aa0000":"#1a1a0a",fontWeight:"bold"}}>{row.pos}</td>
              <td style={{color:row.isUser?"#1a4a1a":"#1a1a0a"}}>{row.team}</td>
              <td style={{textAlign:"center"}}>{row.p}</td>
              <td style={{textAlign:"center",color:"#1a7a1a"}}>{row.w}</td>
              <td style={{textAlign:"center",color:"#777"}}>{row.d}</td>
              <td style={{textAlign:"center",color:"#aa1a1a"}}>{row.l}</td>
              <td style={{textAlign:"center"}}>{row.gf}</td>
              <td style={{textAlign:"center"}}>{row.ga}</td>
              <td style={{textAlign:"center",color:(row.gf-row.ga)>0?"#1a7a1a":(row.gf-row.ga)<0?"#aa1a1a":"#777"}}>
                {row.gf-row.ga>0?"+":""}{row.gf-row.ga}
              </td>
              <td style={{textAlign:"center",fontWeight:"bold"}}>{row.pts}</td>
              <td>{row.form.map((r,i)=><FormBadge key={i} r={r}/>)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{marginTop:4,fontSize:9,color:"#666",paddingLeft:4}}>
        Positions 1-4: UCL · Positions 17-18: Relegation
      </div>
    </div>
  );
}

// ─── Transfer Market ─────────────────────────────────────────────────────────

function TransfersScreen({ market, balance, onBid, notifications }) {
  const [search, setSearch] = useState("");
  const [posFilter, setPosFilter] = useState("ALL");
  const [maxVal, setMaxVal] = useState(40);

  const filtered = market.filter(p =>
    (posFilter==="ALL" || p.pos===posFilter) &&
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    p.value <= maxVal * 1000000
  );

  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100%", overflow:"hidden" }}>
      {/* Search bar */}
      <div style={{ padding:"5px 8px", background:"#bab7a4", borderBottom:"1px solid #9a9784", display:"flex", gap:8, alignItems:"center", flexWrap:"wrap" }}>
        <input value={search} onChange={e=>setSearch(e.target.value)}
          placeholder="Search player..."
          style={{ padding:"2px 6px", fontSize:11, border:"1px solid #9a9784", width:160, fontFamily:"Tahoma,sans-serif" }}/>
        {["ALL","GK","DEF","MID","FWD"].map(f=>(
          <button key={f} onClick={()=>setPosFilter(f)} className={`cm-btn sm ${posFilter===f?"active":""}`}>{f}</button>
        ))}
        <label style={{ fontSize:10, color:"#555", marginLeft:8 }}>
          Max value: €{maxVal}M
          <input type="range" min={5} max={40} value={maxVal} onChange={e=>setMaxVal(+e.target.value)}
            style={{ marginLeft:6, width:80, verticalAlign:"middle" }}/>
        </label>
        <span style={{ marginLeft:"auto", fontSize:10, color:"#1a4a1a", fontWeight:"bold" }}>
          Budget: {fmt(balance)}
        </span>
      </div>

      {notifications.length>0 && (
        <div style={{ padding:"4px 10px", background:"#fffbe6", borderBottom:"1px solid #c8b000", fontSize:10, color:"#665500" }}>
          {notifications[notifications.length-1]}
        </div>
      )}

      <div style={{ flex:1, overflow:"auto" }}>
        <table className="cm-table" style={{ width:"100%" }}>
          <thead>
            <tr>
              <th>Name</th>
              <th style={{width:40}}>Pos</th>
              <th style={{width:30}}>Age</th>
              <th style={{width:40}}>Nat</th>
              <th style={{width:40}}>CA</th>
              <th style={{width:150}}>Club</th>
              <th style={{width:80}}>Value</th>
              <th style={{width:80}}>Wage/wk</th>
              <th style={{width:80}}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p=>(
              <tr key={p.id}>
                <td style={{fontWeight:"bold"}}>{p.name}</td>
                <td>{p.pos}</td>
                <td>{p.age}</td>
                <td style={{fontSize:10}}>{p.nat}</td>
                <td><RatingBox value={p.ca}/></td>
                <td style={{fontSize:10,color:"#555"}}>{p.club}</td>
                <td style={{fontSize:10}}>{fmt(p.value)}</td>
                <td style={{fontSize:10}}>{fmt(p.wage)}</td>
                <td>
                  <button className="cm-btn sm primary"
                    disabled={p.value > balance}
                    style={{ opacity:p.value>balance?0.5:1 }}
                    onClick={()=>onBid(p)}>
                    Make Bid
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length===0 && (
              <tr><td colSpan={9} style={{textAlign:"center",padding:20,color:"#888",fontSize:11}}>
                No players found matching your criteria.
              </td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Inbox ──────────────────────────────────────────────────────────────────

function InboxScreen({ inbox }) {
  const [selected, setSelected] = useState(null);
  return (
    <div style={{ display:"flex", height:"100%", overflow:"hidden" }}>
      <div style={{ width:260, borderRight:"1px solid #9a9784", overflow:"auto" }}>
        <div style={{ padding:"4px 6px", background:"#bab7a4", borderBottom:"1px solid #9a9784", fontSize:10, fontWeight:"bold" }}>
          INBOX ({inbox.filter(m=>!m.read).length} unread)
        </div>
        {inbox.map(msg=>(
          <div key={msg.id} onClick={()=>setSelected(msg)}
            style={{ padding:"6px 8px", borderBottom:"1px solid #ddd", cursor:"pointer",
              background:selected?.id===msg.id?"#b0c890":msg.read?"#f5f2e8":"#fffcf0",
              fontWeight:msg.read?"normal":"bold" }}>
            <div style={{ fontSize:11, color:"#1a1a0a" }}>{msg.from}</div>
            <div style={{ fontSize:10, color:"#555" }}>{msg.subject}</div>
            <div style={{ fontSize:9, color:"#888" }}>{msg.date}</div>
          </div>
        ))}
      </div>
      <div style={{ flex:1, padding:16, overflow:"auto" }}>
        {selected ? (
          <>
            <div style={{ fontWeight:"bold", fontSize:13, marginBottom:4 }}>{selected.subject}</div>
            <div style={{ fontSize:10, color:"#555", marginBottom:12 }}>From: {selected.from} · {selected.date}</div>
            <div style={{ fontSize:11, lineHeight:1.7, color:"#1a1a0a" }}>{selected.body}</div>
          </>
        ) : (
          <div style={{ color:"#888", fontSize:11, marginTop:20 }}>Select a message to read.</div>
        )}
      </div>
    </div>
  );
}

// Export everything
Object.assign(window, {
  RatingBox, StatBar, FormBadge, AvgForm, fmt, moraleColor,
  SquadScreen, TacticsScreen, FixturesScreen, ResultsScreen,
  LeagueScreen, TransfersScreen, InboxScreen
});
