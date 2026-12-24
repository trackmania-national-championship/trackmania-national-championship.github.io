'use strict'
const $=s=>document.querySelector(s), main=$('#main'),modal=$('#modal')
const years=Object.keys(editions).map(Number).reverse(), newest=years[0]
const admin=false
const sides=['west','east'],leagueName={west:'Pacific',east:'Eastern'},abbr={west:'PTL',east:'ETL'}
const origins={west:'https://pacific-trackmania-league.github.io',east:'https://eastern-trackmania-league.github.io'}
const pages={overview:'Overview',matches:'Matches',teams:'Teams',drivers:'Drivers',maps:'Maps',records:'Records',format:'Format'}
const symbols={
 year:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18"/>',
 down:'<path d="m6 9 6 6 6-6"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
 cup:'<path d="M6 3h12v5c0 10-12 10-12 0zM6 5H2c0 5 2 6 5 6m11-6h4c0 5-2 6-5 6m-5 4v5m-5 1h10"/>',
 close:'<path d="m5 5 14 14M19 5 5 19"/>',search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
 pending:'<path d="M6 3h12v5c0 10-12 10-12 0zM6 5H2c0 5 2 6 5 6m11-6h4c0 5-2 6-5 6m-5 4v5m-5 1h10"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/>',
 map:'<path d="m2 6 7-3 6 3 7-3v15l-7 3-6-3-7 3zm7-3v15m6-12v15"/>',
 bracket:'<path d="M2 5h5v14H2M7 12h10m5-7h-5v14h5"/>'
}
const ico=k=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${symbols[k]}</svg>`
const mark=t=>t?`<span class="badge"><svg viewBox="0 0 40 40" aria-hidden="true">${teamMarks[t.id]}</svg></span>`:`<span class="badge pending">${ico('pending')}</span>`
const month=(iso,full=false)=>new Date(iso+'T12:00:00').toLocaleDateString('en-US',{month:full?'long':'short',day:'numeric',...(!full?{weekday:'short'}:{})})
const range=e=>{
 const first=e.games[0].date,last=e.final.date
 return (first===last?'':month(first,true)+(first.slice(0,7)===last.slice(0,7)?'–':' – '))+(first!==last&&first.slice(0,7)===last.slice(0,7)?Number(last.slice(-2)):month(last,true))+', '+last.slice(0,4)
}
const gameName=g=>g.side?leagueName[g.side]+(g.stage==='semi'?' semifinal':' wildcard'):'National final'
const slotName=(g,i)=>g.teams[i]?.name||(g.stage==='final'?leagueName[sides[i]]+' winner':'Wildcard winner')
let state,year,page,detail,current,all,historyGames
const link=(path,y=year)=>`/#/${y}/${path}`
const clubLink=(c,y=year)=>`<a class="team" href="${link('teams/'+c.id,y)}">${mark(c)}<span>${c.name}</span></a>`
const driverLink=(p,y=year)=>`<a class="driver" href="${link('drivers/'+p.id,y)}">${p.nickname}${p.captain?'<span class="captain" title="Captain">C</span>':''}<small>${p.handle}</small></a>`
const yearPick=()=>`<label class="pick">${ico('year')}<select aria-label="Championship year" id="year">${years.map(y=>`<option ${y===year?'selected':''}>${y}</option>`).join('')}</select>${ico('down')}</label>`
const flexHead=(text,extra='')=>`<div class="section"><h2>${text}</h2>${extra}</div>`
const head=(text,extra='')=>`<div class="title"><div><div class="eyebrow">${year} Championship</div><h1>${text}</h1></div>${extra}</div>`
const tbl=(labels,rows,cls='')=>`<div class="surface scroll"><table class="${cls}"><thead><tr>${labels.map(l=>`<th>${l}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`
const submenu=(path,name)=>`<a href="${link(path)}">${name}</a> <span class="slash">/</span> `
const empty=s=>`<p class="empty surface">${s}</p>`
const leagueLink=(side,y=year,path='playoffs',season='fall')=>`${origins[side]}/#/${season}-${y}/${path}`
const leagueLogo=side=>`<img class="regional" src="/${abbr[side].toLowerCase()}.svg" alt="${abbr[side]}">`
function hero(){
 const finalists=current.final.teams
 const scene=finalists.every(Boolean)?year+'-'+finalists.map(t=>t.id).join('-'):'neutral'
 const coast=s=>`<a class="coast ${s}" target="_blank" rel="noopener" href="${leagueLink(s)}">${leagueLogo(s)}<span>${leagueName[s]} Amateur Trackmania League</span></a>`
 return `<section class="hero" style="--art:url('/final-${scene}.svg')">
 <div class="hero-inner"><h1><span>${year}</span> Trackmania Amateur National Championship</h1>
 <div class="days">${range(current)}</div>
 <div class="stage">${coast('west')}<div class="trophy"><img src="/cup.svg" alt="Gold TNC championship trophy"></div>${coast('east')}</div></div></section>`
}
function gameCard(g){
 const row=(t,i)=>`<div class="entrant ${t?'':'awaiting'} ${g.winner&&t===g.winner?'won':''}">${mark(t)}<span>${slotName(g,i)}</span><b>${g.points?g.points[i]:'–'}</b></div>`
 return `<button class="game ${g.side||'gold'}" data-game="${g.id}">
 <div class="card-top"><strong>${g.side?leagueLogo(g.side):ico('cup')}${gameName(g)}</strong><span>BO${g.bestOf}</span></div>
 <div class="pairs">${g.teams.map(row).join('')}</div>
 <div class="card-bottom"><span>${month(g.date)}</span><b>${g.result?'Match details':'Match preview'}</b></div></button>`
}
function bracket(){
 const wilds=current.games.filter(g=>g.stage==='wildcard')
 const contenders=current.games.filter(g=>g.stage==='semi')
 const single=current.games.length===1
 return `<div class="draw${single?' single':''}">
 ${wilds.length?flexHead('Wildcard round')+`<div class="wilds">${wilds.map(gameCard).join('')}</div>`:''}
 ${flexHead(single?'Inaugural championship':'Championship bracket',`<a class="text-link" href="${link('format')}">${ico('info')} Tournament format</a>`)}
 <div class="tree">${single?'':gameCard(contenders[0])}${gameCard(current.final)}${single?'':gameCard(contenders[1])}</div>
 ${current.champion?`<div class="champ">${ico('cup')} ${year} National champion ${clubLink(current.champion)}</div>`:''}</div>`
}
function archive(){
 const wins=s=>all.filter(e=>e.champion?.side===s).length
 const records=all.filter(e=>e.champion)
 const side=s=>`<div class="coaststat ${s}">${leagueLogo(s)}<span>${leagueName[s]}</span><b>${wins(s)}</b></div>`
 return `<div class="archive"><section>${flexHead('Championship history')}
 ${records.length?tbl(['Year','Champion','Final','Runner-up'],records.map(e=>`<tr><td><a href="${link('overview',e.year)}">${e.year}</a></td><td>${clubLink(e.champion,e.year)}</td><td><button class="score" data-game="${e.final.id}">${e.final.points.slice().sort((a,b)=>b-a).join(' – ')}</button></td><td>${clubLink(e.final.teams.find(t=>t!==e.champion),e.year)}</td></tr>`),'history'):empty('No completed championships.')}</section>
 <section>${flexHead('Titles by league')}<div class="surface tally">${sides.map(side).join('')}<a class="text-link" href="${link('records')}">View all records</a></div></section></div>`
}
function gameRows(list){
 return `<div class="surface">${list.map(g=>`<button class="fixture" data-game="${g.id}"><span>${gameName(g)}<small>${month(g.date)}, ${g.year}</small></span>
 <span class="duel">${g.teams.map((t,i)=>(i?`<b>${g.points?g.points.join(' – '):'vs'}</b>`:'')+`<span class="${g.winner&&t===g.winner?'winner':''}">${mark(t)}${slotName(g,i)}</span>`).join('')}</span>
 <span class="action">${g.result?'Match details':'Match preview'}</span></button>`).join('')}</div>`
}
function matches(){
 return head('Matches',`<a class="text-link" href="${link('maps')}">${ico('map')} Championship map pack</a>`)+[...new Set(current.games.map(g=>g.date))].map(d=>flexHead(month(d))+gameRows(current.games.filter(g=>g.date===d))).join('')
}
// Submitted pairs belong to one draw. Recorded starts always take priority.
function startingPair(g,i,lineups){
 const team=g.teams[i],entry=lineups?.[g.id]?.[i]
 if(g.result)return g.result.drivers[i]
 const ids=entry?.starters
 if(!team||entry?.stale||!Array.isArray(ids)||ids.length!==2||ids[0]===ids[1])return []
 return ids.every(id=>team.players.some(p=>p.id===id))?ids:[]
}
function gameDetail(g,lineups=state.lineups){
 const t=g.teams
 const roster=(c,i)=>{
   if(!c){
     const qualifier=current.games.find(m=>g.stage==='final'?m.stage==='semi'&&m.side===sides[i]:m.stage==='wildcard'&&m.side===g.side)
     return `<div>${slotName(g,i)}<small>${qualifier?.teams.map(team=>team?.name||'Wildcard winner').join(' or ')||'To be determined'}</small></div>`
   }
   const pair=startingPair(g,i,lineups)
   const drivers=starts=>c.players.filter(p=>pair.includes(p.id)===starts).map(p=>driverLink(p,g.year)).join('')
   const club=clubLink(c,g.year)
   if(g.result)return `<div>${club}${drivers(true)}</div>`
   const pending=t.every(Boolean)?'Awaiting lineup':'Awaiting opponent'
   return `<div class="match-squad ${c.side}">${club}
      ${pair.length?'<div class="pair-title">Starting pair</div>'+drivers(true):'<div class="pair-title pending-pair">'+pending+'</div>'}
      <div class="pair-rest">${pair.length?'Reserves':'Full roster'}</div>${drivers(false)}</div>`
 }
 const pack=editions[g.year].maps
 return `<div class="eyebrow">${month(g.date)}, ${g.year} · Best of ${g.bestOf}</div><h2 id="dialogtitle">${gameName(g)}</h2>
 <div class="result"><div>${mark(t[0])}${slotName(g,0)}</div><b>${g.points?g.points.join(' – '):'vs'}</b><div>${mark(t[1])}${slotName(g,1)}</div></div>
 ${g.result?tbl(['Map',...t.map(c=>c.name)],g.result.maps.map(m=>`<tr><td><a href="${link('maps/'+pack.indexOf(m.name),g.year)}">${m.name}</a></td>${m.scores.map(v=>`<td class="${v===10?'winner':''}">${v}</td>`).join('')}</tr>`),'map-scores'):`<p>First to ${(g.bestOf+1)/2} maps. Each map goes to 10 points.</p><a class="text-link" href="${link('maps',g.year)}">View the ${g.year} map pack</a>`}
 <h3>${g.result?'Starting drivers':'Match lineups'}</h3><div class="split">${t.map(roster).join('')}</div>`
}
const cap=s=>s[0].toUpperCase()+s.slice(1)
const qualification=c=>c.via.map(v=>cap(v.season)+(v.place===1?' champion':' runner-up')).join(' · ')
const squad=(c,y=year)=>`<div class="squad surface ${c.side}"><a class="squad-head" href="${link('teams/'+c.id,y)}">${mark(c)}<div><strong>${c.name}</strong><small>${c.city}</small></div></a>
<div class="route">${qualification(c)}</div>
<div class="players">${c.players.map(p=>driverLink(p,y)).join('')}</div>
<div class="staff">${[c.coach,c.assistant].map((k,i)=>k?`<div><small>${i?'Assistant':'Head coach'}</small><b>${k.nickname}</b>${k.nickname!==k.handle?` <span>· ${k.handle}</span>`:''}</div>`:'').join('')}</div></div>`
function teams(){
  const c=current.clubs.find(c=>c.id===detail)
  if(c){
    const games=current.games.filter(g=>g.teams.includes(c))
    const titleCount=all.filter(e=>e.champion?.id===c.id).length
    return head(submenu('teams','Teams')+c.name,`<a class="text-link" target="_blank" rel="noopener" href="${leagueLink(c.side,year,'teams/'+c.id)}">${abbr[c.side]} team page</a>`)+`<div class="profile">${squad(c)}
    <div>${flexHead('Road to nationals')}${c.via.map(v=>`<a class="qualifier surface" href="${leagueLink(c.side,year,'playoffs',v.season)}" target="_blank" rel="noopener"><span>${cap(v.season)} ${abbr[c.side]} final<small>${c.name} vs ${v.opponent}</small></span><b>${v.score.join(' – ')}</b></a>`).join('')}
    ${flexHead('Championship appearances',`<span class="title-count">${ico('cup')} ${titleCount} national ${titleCount===1?'title':'titles'}</span>`)}<div class="years">${all.filter(e=>e.clubs.some(t=>t.id===c.id)).map(e=>`<a class="chip ${e.year===year?'active':''}" href="${link('teams/'+c.id,e.year)}">${e.champion?.id===c.id?ico('cup'):''}${e.year}</a>`).join('')}</div></div></div>`+flexHead('Matches')+gameRows(games)
  }
  return head('Qualified teams',`<a class="text-link" href="${link('format')}">How teams qualify</a>`)+sides.map(s=>flexHead(leagueName[s]+' Amateur Trackmania League',leagueLogo(s))+`<div class="grid">${current[s].map(c=>squad(c)).join('')}</div>`).join('')
}
const people=e=>e.clubs.flatMap(c=>c.players.map(p=>({p,c})))
const started=(g,id)=>g.result?.drivers.some(pair=>pair.includes(id))
function drivers(){
  const list=people(current),selected=list.find(({p})=>p.id===detail)
  if(selected){
    const {p,c}=selected
    const turns=all.flatMap(e=>people(e).filter(o=>o.p.id===p.id).map(o=>({...o,e})))
    const starts=historyGames.filter(g=>started(g,p.id))
    const wins=starts.filter(g=>g.winner.players.some(k=>k.id===p.id)).length
    return head(submenu('drivers','Drivers')+p.handle,`<a class="text-link" href="${leagueLink(c.side,year,'drivers/'+encodeURIComponent(p.source))}" target="_blank" rel="noopener">${abbr[c.side]} profile</a>`)+
    `<div class="surface summary">${clubLink(c)}<div>${p.nickname}<small>${p.captain?'Team captain':'Driver'}</small></div><div>${turns.length}<small>Appearances</small></div><div>${wins} – ${starts.length-wins}<small>Match record</small></div><div>${turns.filter(o=>o.e.champion===o.c).length}<small>National championships</small></div></div>`+
    flexHead('Championship career')+tbl(['Year','Team','Starts','Team finish'],turns.map(({c,e})=>`<tr><td><a href="${link('drivers/'+p.id,e.year)}">${e.year}</a></td><td>${clubLink(c,e.year)}</td><td>${e.games.filter(g=>started(g,p.id)).length}</td><td>${finish(c,e)}</td></tr>`))+flexHead('Matches started')+(starts.length?gameRows(starts):empty('No recorded starts yet.'))
  }
  return head('Drivers')+`<div class="filters"><label class="search">${ico('search')}<input type="search" id="find" aria-label="Find a driver" placeholder="Search name or gamertag"></label><select aria-label="Filter by team" id="filter"><option value="">All teams</option>${current.clubs.map(c=>`<option value="${c.id}">${c.name}</option>`).join('')}</select></div>`+
  tbl(['Driver','Team','League','Role','Starts'],list.map(({p,c})=>`<tr data-club="${c.id}" data-name="${(p.nickname+' '+p.handle).toLowerCase()}"><td>${driverLink(p)}</td><td>${clubLink(c)}</td><td class="${c.side} colored">${abbr[c.side]}</td><td>${p.captain?'Captain':'Driver'}</td><td>${current.games.filter(g=>started(g,p.id)).length}</td></tr>`),'drivers')+`<p hidden id="none" class="empty">No drivers match this search.</p>`
}
function finish(c,e){
  if(e.champion===c)return 'Champion'
  if(e.final.teams.includes(c))return e.champion?'Runner-up':'Finalist'
  const last=e.games.filter(g=>g.teams.includes(c)).at(-1)
  return last?.winner?last.stage==='semi'?'Semifinalist':'Wildcard exit':'Qualified'
}
function maps(){
  const played=name=>current.games.filter(g=>g.result?.maps.some(m=>m.name===name))
  const name=current.maps[detail]
  if(name&&String(Number(detail))===detail){
    const games=played(name)
    return head(submenu('maps','Maps')+name,`<span class="tag">${current.styles[detail]}</span>`)+flexHead('Map results')+(games.length?tbl(['Match','Team','Map score','Team','Series'],games.map(g=>{
      const m=g.result.maps.find(m=>m.name===name)
      return `<tr><td><button class="text-link" data-game="${g.id}">${gameName(g)}</button></td><td>${clubLink(g.teams[0])}</td><td><b>${m.scores.join(' – ')}</b></td><td>${clubLink(g.teams[1])}</td><td><button class="score" data-game="${g.id}">${g.points.join(' – ')}</button></td></tr>`
    })):empty('This map hasn’t been played at the '+year+' championship.'))+flexHead('More from this pack')+`<div class="years">${current.maps.map((m,i)=>m===name?'':`<a class="chip" href="${link('maps/'+i)}">${m}</a>`).join('')}</div>`
  }
  return head('Championship map pack',`<span class="tag">${current.maps.length} maps</span>`)+tbl(['No.','Map','Style','Times played',''],current.maps.map((m,i)=>`<tr><td class="dim">${String(i+1).padStart(2,'0')}</td><td><a href="${link('maps/'+i)}"><b>${m}</b></a></td><td>${current.styles[i]}</td><td>${played(m).length}</td><td><a class="text-link" href="${link('maps/'+i)}">Map results</a></td></tr>`))
}
function records(){
  const entries=[...new Set(all.flatMap(e=>e.clubs.map(t=>t.id)))].map(id=>{
    const years=all.filter(e=>e.clubs.some(t=>t.id===id))
    const c=years[0].clubs.find(t=>t.id===id)
    const games=historyGames.filter(g=>g.teams.some(t=>t.id===id))
    const w=games.filter(g=>g.winner.id===id).length
    return {c,y:years[0].year,n:years.length,titles:years.filter(e=>e.champion?.id===id).length,finals:games.filter(g=>g.stage==='final').length,w,l:games.length-w}
  }).sort((a,b)=>b.titles-a.titles||b.finals-a.finals||b.w-a.w||a.l-b.l||a.c.name.localeCompare(b.c.name))
  return `<div class="title"><div><div class="eyebrow">All years · ${years.at(-1)}–${newest}</div><h1>Championship records</h1></div></div>`+archive()+flexHead('All-time team records')+tbl(['Team','League','Entries','Finals played','Wins','Losses','Titles'],entries.map(o=>`<tr><td>${clubLink(o.c,o.y)}</td><td class="${o.c.side} colored">${abbr[o.c.side]}</td><td>${o.n}</td><td>${o.finals}</td><td>${o.w}</td><td>${o.l}</td><td><b>${o.titles}</b></td></tr>`))
}
function format(){
  return head('Tournament format')+`<div class="guide"><section class="surface"><h2>One title for both coasts</h2>
  <p>The Trackmania Amateur National Championship brings the Pacific and Eastern leagues together each year on the first race weekend after Christmas.</p>
  <h3>The inaugural match</h3><p>On <a href="${link('overview',2022)}">December 31, 2022</a>, the Fall champions met in a single best-of-nine match. Portland’s Summit represented the Pacific and Richmond’s Royals represented the East.</p>
  <h3>Qualification since 2023</h3><p>Starting in <a href="${link('overview',2023)}">2023</a>, each league sends its Spring and Fall champions to a Saturday semifinal. The Pacific and Eastern winners meet in Sunday’s national final. If one team wins both seasons, it earns a direct semifinal spot. The two runners-up race for the other spot on Friday. If the same team finished second twice, it advances automatically.</p>
  <h3>Teams and scoring</h3><p>Each club brings its four-driver Fall roster and fields two drivers per match. A map goes to the first team to reach 10 points. All four drivers on the winning roster earn the national title. Each match draws its maps once each from the <a href="${link('maps')}">${year} TNC map pack</a>.</p></section>
  <section class="surface"><h2>${year} weekend</h2>${current.games.map(g=>`<button class="weekend" data-game="${g.id}"><small>${month(g.date)} · Best of ${g.bestOf}</small>${gameName(g)}</button>`).join('')}
  <a class="text-link" href="${link('overview')}">View championship bracket</a></section></div>`
}
const adminLink=y=>`https://trackmania-national-championship.bluishbud128.chatgpt.site/admin#/${y}/admin`
function manage(){
  if(!state.owner)return head('Results editor')+`<section class="surface sign"><h2>Owner access</h2><p>${state.signedIn?'Only the championship owner can edit results.':'Sign in with your championship owner account to manage results.'}</p>${state.signedIn?'':'<a class="primary" href="/signin-with-chatgpt?return_to=%2Fadmin" target="_top">Sign in with ChatGPT</a>'}</section>`
  return head('Results editor',`<a class="text-link" href="${link('overview')}">Back to bracket</a>`)+`<div class="surface">${current.games.map(g=>`<div class="manage"><div><strong>${gameName(g)}</strong><small>${month(g.date)} · Best of ${g.bestOf}</small></div><div>${g.teams.map((t,i)=>slotName(g,i)).join(g.points?'  '+g.points.join(' – ')+'  ':' vs ')}</div><button class="primary" data-edit="${g.id}" ${g.teams.every(Boolean)?'':'disabled'}>${g.result?'Edit result':g.teams.every(Boolean)?'Add result':'Awaiting winners'}</button></div>`).join('')}</div><p class="hint">Saving a result updates the bracket, map results and records. Clear the final before changing a semifinal winner.</p>`
}
function editor(g){
  const old=g.result
  const team=(c,i)=>{
    const pair=startingPair(g,i,state.lineups)
    return `<fieldset><legend>${c.name}</legend>${!old&&pair.length?'<small>Coach lineup preselected</small>':''}${c.players.map(p=>`<label><input type="checkbox" name="d${i}" value="${p.id}" ${pair.includes(p.id)?'checked':''}>${p.handle}</label>`).join('')}</fieldset>`
  }
  const entry=i=>{
    const m=old?.maps[i]
    return `<div class="entry"><select aria-label="Map ${i+1}"><option value="">Map ${i+1}</option>${current.maps.map(n=>`<option ${m?.name===n?'selected':''}>${n}</option>`).join('')}</select>${g.teams.map((c,j)=>`<input aria-label="${c.name} map ${i+1}" type="number" min="0" max="10" inputmode="numeric" value="${m?.scores[j]??''}">`).join('')}</div>`
  }
  return `<div class="eyebrow">${year} · Best of ${g.bestOf}</div><h2 id="dialogtitle">${gameName(g)}</h2><form id="update">
  <p>Select two drivers per team.</p><div class="split">${g.teams.map(team).join('')}</div><p>Enter scores in order. The winner of each map needs 10 points. First to ${Math.ceil(g.bestOf/2)} map wins takes the match.</p>
  <div class="entry headings"><strong>Map</strong>${g.teams.map(c=>`<b>${c.name}</b>`).join('')}</div>${Array.from({length:old?.maps.length||Math.ceil(g.bestOf/2)},(_,i)=>entry(i)).join('')}
  <div class="savebar"><output id="running"></output>${old?'<button type="button" id="clear">Clear result</button>':''}<button class="primary">Save result</button></div><p class="error" role="alert"></p></form>`
}
function openDialog(html){
  modal.innerHTML=`<button class="close" aria-label="Close">${ico('close')}</button>${html}`
  modal.querySelector('.close').onclick=()=>modal.close()
  modal.showModal()
  modal.scrollTop=0
}
function edit(g){
  openDialog(editor(g))
  const f=$('#update'),err=f.querySelector('.error')
  const collect=()=>({drivers:[0,1].map(i=>new FormData(f).getAll('d'+i)),maps:[...f.querySelectorAll('.entry:not(.headings)')].map(el=>({name:el.querySelector('select').value,scores:[...el.querySelectorAll('input')].map(input=>input.value===''?null:input.valueAsNumber)})).filter(m=>m.name||m.scores.some(s=>s!==null))})
  f.oninput=()=>{
    f.refreshMaps()
    err.textContent=f.mapError
  }
  const updateRemoval=enableMapRemoval(f,".entry:not(.headings)",Math.ceil(g.bestOf/2),$('#running'))
  f.oninput()
  async function save(result){
    if(result&&f.mapError){err.textContent=f.mapError;return}
    if(result&&result.drivers.some(d=>d.length!==2)){err.textContent='Choose two drivers on each team.';return}
    if(result&&result.maps.some(m=>!m.name||m.scores.includes(null))){err.textContent='Fill in each played map and both scores.';return}
    if(!confirm(`${result?'Save':'Clear'} the ${g.year} ${gameName(g)} result?`))return
    const buttons=[...f.querySelectorAll('button')]
    buttons.forEach(b=>b.disabled=true)
    try{
      const r=await fetch('/api/result',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:g.id,result,rev:state.rev})})
      const data=await r.json()
      if(!r.ok){err.textContent=data.error||'Could not save.';return}
      state=data
      modal.close()
      render()
      const note=$('#notice')
      note.textContent=result?'Result saved':'Result cleared'
      note.hidden=false
      setTimeout(()=>note.hidden=true,3000)
    }catch{err.textContent='Could not verify the change. Reload to check the saved result.'}
    finally{buttons.forEach(b=>b.disabled=false);updateRemoval()}
  }
  f.onsubmit=e=>{e.preventDefault();save(collect())}
  if($('#clear'))$('#clear').onclick=()=>save(null)
}
function render(){
  if(modal.open)modal.close()
  const [y,p,d]=location.hash.slice(2).split('/')
  year=years.includes(+y)?+y:newest
  page=admin?'admin':Object.hasOwn(pages,p)?p:'overview'
  detail=d||''
  all=years.map(y=>tournament(y,state.results))
  current=all.find(e=>e.year===year)
  historyGames=all.flatMap(e=>e.games).filter(g=>g.result)
  document.title=`${year} ${pages[page]||'Admin'} · Trackmania Amateur National Championship`
  $('#nav').innerHTML=Object.entries(pages).map(([key,label])=>`<a href="${link(key)}" ${page===key?'aria-current="page"':''}>${label}</a>`).join('')
  $('#tools').innerHTML='<div class="league-switch">'+sides.map(s=>`<a class="${s}" title="${leagueName[s]} Amateur Trackmania League" href="${origins[s]}/">${leagueLogo(s)}</a>`).join('')+'</div>'+yearPick()+`<a class="admin" href="${adminLink(year)}">${ico('lock')}Admin</a>`
  $('#footlinks').innerHTML=sides.map(s=>`<a target="_blank" rel="noopener" href="${leagueLink(s)}">${abbr[s]}</a>`).join('')+`<a href="${link('format')}">Tournament format</a>`
  $('#year').onchange=e=>{
    const next=+e.target.value,ed=all.find(a=>a.year===next)
    const preserve=page==='teams'?ed.clubs.some(t=>t.id===detail):page==='drivers'&&people(ed).some(o=>o.p.id===detail)
    location.href=admin?adminLink(next):link(page+(preserve?'/'+detail:''),next)
  }
  const draw={matches,teams,drivers,maps,records,format,admin:manage}
  main.innerHTML=page==='overview'?hero()+`<div class="wrap">${bracket()+archive()}</div>`:`<div class="wrap inner">${draw[page]()}</div>`
  if($('#find')){
    const filter=()=>{
      const q=$('#find').value.toLowerCase().trim(),c=$('#filter').value
      const rows=[...main.querySelectorAll('tr[data-club]')]
      rows.forEach(row=>row.hidden=!(row.dataset.name.includes(q)&&(!c||row.dataset.club===c)))
      $('#none').hidden=rows.some(r=>!r.hidden)
    }
    $('#find').oninput=filter
    $('#filter').onchange=filter
  }
  $('#nav [aria-current]')?.scrollIntoView({inline:'nearest',block:'nearest'})
  window.scrollTo(0,0)
  const match=page==='matches'&&current.games.find(g=>g.id===detail)
  if(match)previewMatch(match)
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-game],[data-edit]')
  if(b){
    const g=all.flatMap(o=>o.games).find(g=>g.id===(b.dataset.game||b.dataset.edit))
    if(!g)return
    if(b.dataset.game)previewMatch(g)
    else if(state.owner&&admin)openEditor(g,b)
  }
  if(modal.open&&e.target.closest('a'))modal.close()
})
modal.onclick=e=>{
  if(e.target!==modal)return
  const r=modal.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()
}
modal.onclose=()=>{
  if(!modal.open)clearInterval(matchRefresh)
  if(!modal.open&&page==='matches'&&detail&&location.hash==='#/'+year+'/matches/'+detail){
    history.replaceState(history.state,'','#/'+year+'/matches')
    detail=''
  }
}
// Keep an open match current, skip hidden tabs, share
// overlapping requests, and never replace an open score form.
let pendingRead,matchRefresh,checkedAt=0
async function readChampionship(){
  const r=await fetch('https://trackmania-national-championship.bluishbud128.chatgpt.site/api/public-results',{credentials:'omit',cache:'no-store'})
  if(!r.ok)throw Error('Failed to load results')
  return r.json()
}
function refreshData(){
  if(!pendingRead)pendingRead=readChampionship().finally(()=>{pendingRead=null})
  return pendingRead
}
function previewMatch(g){
  const html=gameDetail(g)
  openDialog(`<div data-fixture="${g.id}">${html}</div>`)
  modal.querySelector('[data-fixture]')._shown=html
  clearInterval(matchRefresh)
  if(!g.result&&g.year===newest){
    if(Date.now()-checkedAt>1500)refreshPreview()
    matchRefresh=setInterval(refreshPreview,30000)
  }
}
async function refreshPreview(){
  const box=modal.open&&modal.querySelector('[data-fixture]')
  if(!box||document.hidden||year!==newest)return
  const id=box.dataset.fixture
  try{
    const data=await refreshData()
    if(!modal.open||!box.isConnected)return
    const draw=tournament(year,data.results)
    if(JSON.stringify(data.results)===JSON.stringify(state.results)){
      state.lineups=data.lineups
      checkedAt=Date.now()
    }
    const match=draw.games.find(g=>g.id===id)
    if(!match)return
    if(match.result)clearInterval(matchRefresh)
    const next=gameDetail(match,data.lineups||{})
    if(next!==box._shown){
      box.innerHTML=next
      box._shown=next
    }
  }catch{
    // Keep the previous preview available when offline.
  }
}
async function openEditor(g,button){
  if(g.result||Date.now()-checkedAt<=1500)return edit(g)
  button.disabled=true
  try{
    const data=await refreshData()
    if(!button.isConnected||modal.open)return
    state=data
    checkedAt=Date.now()
    if(!state.owner||state.results[g.id])return render()
    const fresh=tournament(year,state.results).games.find(m=>m.id===g.id)
    if(!fresh?.teams.every(Boolean)||fresh.teams.some((t,i)=>t.id!==g.teams[i].id))return render()
    edit(fresh)
  }catch{
    const note=$('#notice')
    note.textContent='Could not load the latest lineup. Please try again.'
    note.hidden=false
    setTimeout(()=>note.hidden=true,3500)
  }finally{button.disabled=false}
}
async function start(){
  try{
    state=await readChampionship()
    checkedAt=Date.now()
    render()
    window.onhashchange=render
    window.addEventListener('focus',refreshPreview)
    document.addEventListener('visibilitychange',refreshPreview)
  }catch(e){
    console.error(e)
    main.innerHTML='<div class="wrap wait">Couldn’t load the championship. <button class="text-link" id="retry">Try again</button></div>'
    $('#retry').onclick=start
  }
}
start()

function enableMapRemoval(form,selector,target,output){
const rows=()=>[...form.querySelectorAll(selector)]
const initial=rows(),template=initial[0].cloneNode(true)
const add=document.createElement('button')
add.type='button'
add.className='add-map'
add.textContent='+ Add map'
initial.at(-1).after(add)
function changed(focus){
  form.dispatchEvent(new Event('input',{bubbles:true}))
  focus.focus({preventScroll:true})
}
function attach(row){
  const button=document.createElement('button')
  button.type='button'
  button.className='remove-map'
  button.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/></svg>'
  row.append(button)
  button.onclick=e=>{
    e.stopPropagation()
    const next=row.nextElementSibling
    row.remove()
    changed(next.querySelector('input,select')||add)
  }
}
initial.forEach(attach)
add.onclick=e=>{
  e.stopPropagation()
  const row=template.cloneNode(true)
  row.querySelectorAll('input,select').forEach(el=>el.value='')
  attach(row)
  add.before(row)
  changed(row.querySelector('input,select'))
}
function refresh(){
  const wins=[0,0],list=rows()
  let decided=0,extra=0
  list.forEach((row,i)=>{
    const [name,a,b]=row.querySelectorAll('input,select')
    const label='Map '+(i+1)
    if(name.options)name.options[0].textContent=label
    else name.placeholder=label
    name.setAttribute('aria-label',label+(name.options?'':' name'))
    for(const field of [a,b])field.setAttribute('aria-label',field.getAttribute('aria-label').replace(/map \d+$/i,label.toLowerCase()))
    const button=row.querySelector('.remove-map')
    button.title='Remove map '+(i+1)
    button.setAttribute('aria-label',button.title)
    if(decided){
      if(!extra&&(name.value.trim()||a.value||b.value))extra=i+1
      return
    }
    const scores=[a.valueAsNumber,b.valueAsNumber]
    if(scores.every(n=>Number.isInteger(n)&&n>=0&&n<=10)&&scores.includes(10)&&scores[0]!==scores[1]){
      if(++wins[scores.indexOf(10)]===target)decided=i+1
    }
  })
  output.innerHTML=wins.map(n=>n===target?`<span class="map-win">${n}</span>`:n).join(' – ')
  add.disabled=!!decided||list.length>=2*target-1
  form.mapError=extra?`Match decided on map ${decided}. Remove map ${extra} or correct the scores.`:''
  return wins
}
form.refreshMaps=refresh
return refresh
}
