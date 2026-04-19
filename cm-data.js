// Championship Manager 03/04 — Game Data
const CM = (function () {
  const players = [
    { id:1,  name:"Gianluigi Buffon",    sn:"Buffon",      pos:"GK",  age:25, nat:"ITA", ca:182, pa:194, wage:65000,  value:28000000, contract:2007, morale:"Excellent",    form:[7.2,7.8,6.9,7.5,8.1], pac:10,str:13,sta:14,tec:17,pas:13,sho:4,  tac:6,  inTactics:true  },
    { id:2,  name:"Antonio Chimenti",    sn:"Chimenti",    pos:"GK",  age:34, nat:"ITA", ca:118, pa:118, wage:12000,  value:850000,   contract:2005, morale:"Good",         form:[6.5,6.2,6.8,6.4,6.6], pac:9, str:12,sta:12,tec:13,pas:11,sho:3,  tac:5,  inTactics:false },
    { id:3,  name:"Lilian Thuram",       sn:"Thuram",      pos:"DEF", age:31, nat:"FRA", ca:168, pa:168, wage:48000,  value:14000000, contract:2006, morale:"Very Happy",   form:[7.1,7.4,7.0,7.3,7.2], pac:16,str:17,sta:17,tec:14,pas:13,sho:6,  tac:18, inTactics:true  },
    { id:4,  name:"Igor Tudor",          sn:"Tudor",       pos:"DEF", age:25, nat:"CRO", ca:148, pa:155, wage:28000,  value:7500000,  contract:2006, morale:"Good",         form:[6.8,7.0,6.9,6.7,7.1], pac:12,str:18,sta:16,tec:13,pas:12,sho:7,  tac:17, inTactics:true  },
    { id:5,  name:"Ciro Ferrara",        sn:"Ferrara",     pos:"DEF", age:36, nat:"ITA", ca:132, pa:132, wage:22000,  value:2000000,  contract:2004, morale:"Fairly Happy", form:[6.5,6.8,6.4,6.7,6.6], pac:11,str:15,sta:13,tec:14,pas:12,sho:5,  tac:16, inTactics:true  },
    { id:6,  name:"Gianluca Zambrotta",  sn:"Zambrotta",   pos:"DEF", age:26, nat:"ITA", ca:162, pa:172, wage:40000,  value:16000000, contract:2007, morale:"Very Happy",   form:[7.2,7.0,7.3,6.9,7.4], pac:17,str:14,sta:17,tec:15,pas:14,sho:11, tac:16, inTactics:true  },
    { id:7,  name:"Nicola Legrottaglie", sn:"Legrottaglie",pos:"DEF", age:27, nat:"ITA", ca:138, pa:148, wage:18000,  value:5500000,  contract:2006, morale:"Good",         form:[6.7,6.5,6.8,6.6,6.9], pac:13,str:16,sta:15,tec:13,pas:11,sho:6,  tac:16, inTactics:false },
    { id:8,  name:"Marco Birindelli",    sn:"Birindelli",  pos:"DEF", age:30, nat:"ITA", ca:122, pa:122, wage:14000,  value:2200000,  contract:2005, morale:"Good",         form:[6.4,6.3,6.5,6.4,6.6], pac:15,str:13,sta:15,tec:12,pas:12,sho:9,  tac:14, inTactics:false },
    { id:9,  name:"Pavel Nedved",        sn:"Nedved",      pos:"MID", age:31, nat:"CZE", ca:176, pa:178, wage:72000,  value:24000000, contract:2007, morale:"Excellent",    form:[7.8,8.2,7.6,8.0,7.9], pac:16,str:14,sta:18,tec:17,pas:18,sho:17, tac:14, inTactics:true  },
    { id:10, name:"Edgar Davids",        sn:"Davids",      pos:"MID", age:30, nat:"HOL", ca:164, pa:164, wage:52000,  value:14000000, contract:2005, morale:"Very Happy",   form:[7.3,7.0,7.4,7.2,7.1], pac:16,str:16,sta:19,tec:15,pas:16,sho:13, tac:18, inTactics:true  },
    { id:11, name:"Emerson",             sn:"Emerson",     pos:"MID", age:27, nat:"BRA", ca:156, pa:168, wage:36000,  value:14000000, contract:2008, morale:"Good",         form:[7.0,7.2,6.9,7.1,7.3], pac:14,str:16,sta:17,tec:15,pas:17,sho:12, tac:17, inTactics:true  },
    { id:12, name:"Mauro Camoranesi",    sn:"Camoranesi",  pos:"MID", age:26, nat:"ITA", ca:158, pa:168, wage:38000,  value:13000000, contract:2008, morale:"Very Happy",   form:[7.1,7.3,7.0,7.4,7.2], pac:15,str:14,sta:16,tec:16,pas:15,sho:14, tac:14, inTactics:true  },
    { id:13, name:"Alessio Tacchinardi", sn:"Tacchinardi", pos:"MID", age:28, nat:"ITA", ca:128, pa:128, wage:18000,  value:3500000,  contract:2006, morale:"Good",         form:[6.5,6.7,6.4,6.6,6.8], pac:12,str:16,sta:16,tec:13,pas:14,sho:11, tac:16, inTactics:false },
    { id:14, name:"Zlatan Ibrahimovic",  sn:"Ibrahimovic", pos:"MID", age:22, nat:"SWE", ca:152, pa:185, wage:28000,  value:18000000, contract:2006, morale:"Good",         form:[6.9,7.1,6.8,7.0,7.2], pac:15,str:17,sta:14,tec:16,pas:14,sho:16, tac:10, inTactics:false },
    { id:15, name:"Alessandro Del Piero",sn:"Del Piero",   pos:"FWD", age:29, nat:"ITA", ca:172, pa:174, wage:85000,  value:22000000, contract:2008, morale:"Very Happy",   form:[7.6,7.4,7.8,7.5,7.7], pac:14,str:13,sta:15,tec:18,pas:17,sho:18, tac:8,  inTactics:true  },
    { id:16, name:"David Trezeguet",     sn:"Trezeguet",   pos:"FWD", age:26, nat:"FRA", ca:170, pa:172, wage:78000,  value:20000000, contract:2007, morale:"Very Happy",   form:[7.5,7.7,7.3,7.6,7.8], pac:15,str:16,sta:14,tec:15,pas:13,sho:19, tac:6,  inTactics:true  },
    { id:17, name:"Marcelo Salas",       sn:"Salas",       pos:"FWD", age:30, nat:"CHI", ca:124, pa:124, wage:16000,  value:2500000,  contract:2004, morale:"Fairly Happy", form:[6.4,6.6,6.3,6.5,6.7], pac:14,str:14,sta:13,tec:14,pas:12,sho:16, tac:6,  inTactics:false },
    { id:18, name:"Nicola Amoruso",      sn:"Amoruso",     pos:"FWD", age:29, nat:"ITA", ca:118, pa:118, wage:12000,  value:1800000,  contract:2005, morale:"Good",         form:[6.2,6.4,6.1,6.3,6.5], pac:13,str:14,sta:13,tec:13,pas:11,sho:15, tac:5,  inTactics:false },
  ];

  // Slot index -> player ID  (4-4-2 default)
  const lineup = [1, 6, 3, 4, 5, 12, 11, 10, 9, 16, 15];

  // Formation templates: each entry = pitch position (% from left, % from top)
  const formations = {
    "4-4-2": [
      {role:"GK",  x:50, y:88},
      {role:"RB",  x:82, y:70},{role:"CB",  x:60, y:72},{role:"CB",  x:40, y:72},{role:"LB",  x:18, y:70},
      {role:"RM",  x:80, y:46},{role:"CM",  x:58, y:49},{role:"CM",  x:42, y:49},{role:"LM",  x:20, y:46},
      {role:"ST",  x:62, y:20},{role:"ST",  x:38, y:20}
    ],
    "4-3-3": [
      {role:"GK",  x:50, y:88},
      {role:"RB",  x:82, y:70},{role:"CB",  x:62, y:72},{role:"CB",  x:38, y:72},{role:"LB",  x:18, y:70},
      {role:"CM",  x:68, y:48},{role:"CM",  x:50, y:51},{role:"CM",  x:32, y:48},
      {role:"RW",  x:76, y:20},{role:"ST",  x:50, y:16},{role:"LW",  x:24, y:20}
    ],
    "3-5-2": [
      {role:"GK",  x:50, y:88},
      {role:"CB",  x:65, y:72},{role:"CB",  x:50, y:74},{role:"CB",  x:35, y:72},
      {role:"RWB", x:85, y:46},{role:"CM",  x:65, y:49},{role:"CM",  x:50, y:52},{role:"CM",  x:35, y:49},{role:"LWB",x:15, y:46},
      {role:"ST",  x:62, y:20},{role:"ST",  x:38, y:20}
    ],
    "4-5-1": [
      {role:"GK",  x:50, y:88},
      {role:"RB",  x:82, y:70},{role:"CB",  x:60, y:72},{role:"CB",  x:40, y:72},{role:"LB",  x:18, y:70},
      {role:"RM",  x:82, y:46},{role:"CM",  x:64, y:48},{role:"CM",  x:50, y:51},{role:"CM",  x:36, y:48},{role:"LM",  x:18, y:46},
      {role:"ST",  x:50, y:18}
    ],
    "5-3-2": [
      {role:"GK",  x:50, y:88},
      {role:"RWB", x:86, y:68},{role:"CB",  x:68, y:72},{role:"CB",  x:50, y:74},{role:"CB",  x:32, y:72},{role:"LWB",x:14, y:68},
      {role:"CM",  x:65, y:48},{role:"CM",  x:50, y:51},{role:"CM",  x:35, y:48},
      {role:"ST",  x:62, y:20},{role:"ST",  x:38, y:20}
    ],
  };

  const fixtures = [
    {id:1, home:"Juventus",  away:"Inter Milan", hS:"JUV", aS:"INT", date:"Sun 21 Mar", comp:"Serie A",  round:"Rd 29", oppStr:158},
    {id:2, home:"Lazio",     away:"Juventus",    hS:"LAZ", aS:"JUV", date:"Wed 24 Mar", comp:"Serie A",  round:"Rd 30", oppStr:148},
    {id:3, home:"Deportivo", away:"Juventus",    hS:"DEP", aS:"JUV", date:"Tue 6 Apr",  comp:"UCL QF",   round:"QF 1L", oppStr:155},
    {id:4, home:"Juventus",  away:"Udinese",     hS:"JUV", aS:"UDI", date:"Sun 11 Apr", comp:"Serie A",  round:"Rd 31", oppStr:135},
    {id:5, home:"Bologna",   away:"Juventus",    hS:"BOL", aS:"JUV", date:"Sun 18 Apr", comp:"Serie A",  round:"Rd 32", oppStr:128},
  ];

  const results = [
    {id:101, home:"Juventus",   away:"Chievo",     date:"Sun 14 Mar", comp:"Serie A", hG:2, aG:0, events:[{min:23,type:"goal",team:"home",text:"GOAL! Del Piero fires past the keeper! 1-0"},{min:67,type:"goal",team:"home",text:"GOAL! Trezeguet heads home from a corner! 2-0"}]},
    {id:102, home:"Sampdoria",  away:"Juventus",   date:"Wed 10 Mar", comp:"Serie A", hG:0, aG:3, events:[{min:12,type:"goal",team:"away",text:"GOAL! Nedved rockets one in from 25 yards! 0-1"},{min:45,type:"goal",team:"away",text:"GOAL! Del Piero slots home just before the break! 0-2"},{min:78,type:"goal",team:"away",text:"GOAL! Trezeguet! His 20th of the season! 0-3"}]},
    {id:103, home:"Juventus",   away:"Real Madrid",date:"Wed 3 Mar",  comp:"UCL R16", hG:2, aG:1, events:[{min:34,type:"goal",team:"home",text:"GOAL! Trezeguet puts Juve ahead! 1-0"},{min:58,type:"goal",team:"away",text:"GOAL! Raul equalises for Real Madrid! 1-1"},{min:71,type:"goal",team:"home",text:"GOAL! Del Piero wins it! Stunning strike! 2-1"}]},
    {id:104, home:"Parma",      away:"Juventus",   date:"Sun 29 Feb", comp:"Serie A", hG:0, aG:1, events:[{min:55,type:"goal",team:"away",text:"GOAL! Zambrotta arriving late at the far post! 0-1"}]},
    {id:105, home:"Juventus",   away:"Inter Milan",date:"Sun 22 Feb", comp:"Serie A", hG:2, aG:2, events:[{min:18,type:"goal",team:"home",text:"GOAL! Nedved opens the scoring! 1-0"},{min:52,type:"goal",team:"away",text:"GOAL! The visitors equalise through Vieri! 1-1"},{min:74,type:"goal",team:"away",text:"GOAL! Inter take the lead! 1-2"},{min:90,type:"goal",team:"home",text:"GOAL! Trezeguet in injury time!! 2-2"}]},
  ];

  const table = [
    {pos:1,  team:"AC Milan",    p:28, w:20, d:5,  l:3,  gf:60, ga:22, pts:65, form:["W","W","W","D","W"], isUser:false},
    {pos:2,  team:"Juventus",    p:28, w:18, d:4,  l:6,  gf:52, ga:28, pts:58, form:["W","W","W","W","D"], isUser:true},
    {pos:3,  team:"Inter Milan", p:28, w:17, d:5,  l:6,  gf:48, ga:30, pts:56, form:["W","D","W","L","W"], isUser:false},
    {pos:4,  team:"Roma",        p:28, w:15, d:7,  l:6,  gf:44, ga:32, pts:52, form:["D","W","W","L","W"], isUser:false},
    {pos:5,  team:"Lazio",       p:28, w:14, d:6,  l:8,  gf:42, ga:36, pts:48, form:["L","W","D","W","W"], isUser:false},
    {pos:6,  team:"Parma",       p:28, w:13, d:5,  l:10, gf:38, ga:38, pts:44, form:["W","L","W","D","L"], isUser:false},
    {pos:7,  team:"Sampdoria",   p:28, w:12, d:6,  l:10, gf:36, ga:40, pts:42, form:["L","W","L","W","D"], isUser:false},
    {pos:8,  team:"Udinese",     p:28, w:11, d:7,  l:10, gf:34, ga:38, pts:40, form:["D","W","D","L","W"], isUser:false},
    {pos:9,  team:"Chievo",      p:28, w:11, d:5,  l:12, gf:32, ga:42, pts:38, form:["L","L","W","W","D"], isUser:false},
    {pos:10, team:"Bologna",     p:28, w:10, d:6,  l:12, gf:30, ga:44, pts:36, form:["W","D","L","W","L"], isUser:false},
    {pos:11, team:"Fiorentina",  p:28, w:9,  d:8,  l:11, gf:32, ga:42, pts:35, form:["D","D","W","L","W"], isUser:false},
    {pos:12, team:"Brescia",     p:28, w:9,  d:5,  l:14, gf:28, ga:46, pts:32, form:["L","W","L","D","W"], isUser:false},
    {pos:13, team:"Empoli",      p:28, w:8,  d:7,  l:13, gf:26, ga:44, pts:31, form:["D","L","W","D","L"], isUser:false},
    {pos:14, team:"Lecce",       p:28, w:7,  d:8,  l:13, gf:24, ga:46, pts:29, form:["W","D","L","L","D"], isUser:false},
    {pos:15, team:"Modena",      p:28, w:7,  d:6,  l:15, gf:22, ga:50, pts:27, form:["L","L","D","W","L"], isUser:false},
    {pos:16, team:"Perugia",     p:28, w:6,  d:7,  l:15, gf:20, ga:52, pts:25, form:["D","L","L","W","L"], isUser:false},
    {pos:17, team:"Reggina",     p:28, w:6,  d:6,  l:16, gf:18, ga:54, pts:24, form:["L","L","W","L","D"], isUser:false},
    {pos:18, team:"Torino",      p:28, w:5,  d:6,  l:17, gf:16, ga:58, pts:21, form:["L","D","L","L","W"], isUser:false},
  ];

  const transferMarket = [
    {id:201, name:"Thierry Henry",       pos:"FWD", age:26, nat:"FRA", club:"Arsenal",        ca:184, value:32000000, wage:85000},
    {id:202, name:"Patrick Vieira",      pos:"MID", age:27, nat:"FRA", club:"Arsenal",        ca:174, value:26000000, wage:72000},
    {id:203, name:"Andriy Shevchenko",   pos:"FWD", age:27, nat:"UKR", club:"AC Milan",       ca:180, value:35000000, wage:90000},
    {id:204, name:"Ronaldinho",          pos:"MID", age:23, nat:"BRA", club:"Barcelona",      ca:182, value:30000000, wage:80000},
    {id:205, name:"Roberto Carlos",      pos:"DEF", age:30, nat:"BRA", club:"Real Madrid",    ca:168, value:14000000, wage:58000},
    {id:206, name:"Raul",                pos:"FWD", age:26, nat:"ESP", club:"Real Madrid",    ca:176, value:28000000, wage:78000},
    {id:207, name:"Juan Veron",          pos:"MID", age:28, nat:"ARG", club:"Chelsea",        ca:158, value:14000000, wage:48000},
    {id:208, name:"Michael Ballack",     pos:"MID", age:27, nat:"GER", club:"Bayern Munich",  ca:172, value:22000000, wage:62000},
    {id:209, name:"Didier Drogba",       pos:"FWD", age:26, nat:"CIV", club:"Marseille",      ca:148, value:10000000, wage:32000},
    {id:210, name:"Arjen Robben",        pos:"MID", age:20, nat:"HOL", club:"PSV",            ca:146, value:9000000,  wage:24000},
    {id:211, name:"Wayne Rooney",        pos:"FWD", age:18, nat:"ENG", club:"Everton",        ca:148, value:15000000, wage:18000},
    {id:212, name:"Xabi Alonso",         pos:"MID", age:22, nat:"ESP", club:"Real Sociedad",  ca:154, value:11000000, wage:22000},
    {id:213, name:"Deco",                pos:"MID", age:26, nat:"POR", club:"Porto",           ca:166, value:16000000, wage:38000},
    {id:214, name:"Fernando Torres",     pos:"FWD", age:19, nat:"ESP", club:"Atletico Madrid", ca:144, value:9000000,  wage:16000},
  ];

  const inbox = [
    {id:1, from:"Board of Directors", subject:"Season objectives", date:"Mon 1 Mar", read:false, body:"The board expects you to finish in the top 3 in Serie A and progress to the UCL semi-finals. Player budget: €24.5M."},
    {id:2, from:"Agent: Ballack", subject:"Michael Ballack interested", date:"Fri 5 Mar", read:false, body:"My client Michael Ballack is keen on a move to Juventus. He would cost around €22M. Please let me know if you wish to proceed."},
    {id:3, from:"Scouting dept.", subject:"Report: Arjen Robben (PSV)", date:"Wed 10 Mar", read:true,  body:"Robben is outstanding for his age. CA 146, PA potentially 185+. Recommend purchase at ~€9M before he attracts bigger clubs."},
    {id:4, from:"Physio dept.", subject:"Injury update", date:"Sat 13 Mar", read:true,  body:"Ferrara is carrying a minor knock. Consider resting him for the next match. Expected return: 7 days."},
  ];

  return {
    season: "2003/04",
    date: { weekday:"Mon", day:15, month:"Mar", year:2004 },
    club: { name:"Juventus", balance:24500000, wages:854000, reputation:186 },
    league: { name:"Serie A", pos:2, played:28, won:18, drawn:4, lost:6, gf:52, ga:28, pts:58 },
    players, lineup, formations, formation:"4-4-2",
    fixtures, results, table, transferMarket, inbox
  };
})();
