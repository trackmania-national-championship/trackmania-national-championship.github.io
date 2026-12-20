// Annual format. A league's two runner-ups play only if they're different clubs.
function tournament(year,results={}) {
  year=Number(year)
  const edition=editions[year],games=[]
  const titleDay=new Date(Date.UTC(year,11,25))
  const wildcard=['west','east'].some(k=>edition[k].length===3)
  // First Saturday after Christmas. If a Friday is needed it must also fall after Christmas.
  titleDay.setUTCDate(25+(6-titleDay.getUTCDay()||7))
  if(wildcard&&titleDay.getUTCDate()===26)titleDay.setUTCDate(33)
  const date=offset=>new Date(titleDay.getTime()+offset*86400000).toISOString().slice(0,10)
  function add(stage,side,teams,bestOf,day){
    const id=year+'-'+(side||'final')+(stage==='wildcard'?'-wildcard':'')
    const result=results[id]||null
    const points=result?[0,0]:null
    if(result)for(const m of result.maps)points[Number(m.scores[1]>m.scores[0])]++
    const winner=result?teams[Number(points[1]>points[0])]:null
    const game={id,year,teams,stage,side,bestOf,date:date(day),result,points,winner}
    games.push(game)
    return game
  }
  function finalist(side){
    const clubs=edition[side]
    if(year===2022)return clubs[0]
    const other=clubs.length===3?add('wildcard',side,clubs.slice(1),5,-1).winner:clubs[1]
    return add('semi',side,[clubs[0],other],7,0).winner
  }
  const final=add('final',null,[finalist('west'),finalist('east')],9,year===2022?0:1)
  games.sort((a,b)=>a.date.localeCompare(b.date))
  return {year,...edition,games,final,clubs:[...edition.west,...edition.east],champion:final.winner}
}
// Seed the completed events once. Each map lists the winning side and losing score.
function initialResults(){
  const scores={}
  const put=(year,stage,sequence,order,lineups)=>{
    const game=tournament(year,scores).games.find(g=>g.id===year+'-'+stage)
    const drivers=game.teams.map((team,i)=>lineups[i].map(index=>team.players[index].id))
    const maps=sequence.map((value,i)=>({name:editions[year].maps[order[i]],scores:value>0?[10,value]:[-value,10]}))
    scores[game.id]={drivers,maps}
  }
  put(2022,'final',[7,-5,-9,8,6,-8,9,-6,-9],[2,5,0,6,3,1,9,7,10],[[0,2],[1,2]])
  put(2023,'west',[-7,9,-8,-9,6,-8],[1,6,4,9,3,7],[[0,1],[0,2]])
  put(2023,'east',[8,-6,7,-7,-8,9,-9],[0,5,8,3,1,7,2],[[1,2],[0,3]])
  put(2023,'final',[6,-8,9,4,-6,-9,7,8],[2,9,1,8,6,5,0,10],[[0,2],[0,3]])
  put(2024,'west',[7,-8,-9,5,-7,-9],[4,3,9,5,0,10],[[0,3],[0,1]])
  put(2024,'east',[-6,5,-8,7,9,-6,-8],[8,4,0,6,2,1,7],[[0,2],[0,1]])
  put(2024,'final',[-6,-8,8,-7,9,6,-9,-7],[7,2,8,6,3,4,1,10],[[0,2],[1,2]])
  put(2025,'west',[-7,8,-7,-9,-5],[5,1,3,6,0],[[1,3],[0,1]])
  put(2025,'east',[9,5,-8,7,-7,6],[0,6,7,1,4,9],[[0,3],[0,2]])
  put(2025,'final',[-7,8,6,-9,-5,8,6,-8,9],[2,7,4,0,9,8,6,1,10],[[0,2],[1,3]])
  return scores
}

// Career credit goes to all four members of the championship squad.
// Return only stable league identifiers. Admin identity never goes into this feed.
function nationalHonors(results){
  const years=Object.keys(editions).map(Number)
  const champions=years.flatMap(year=>{
    const {champion}=tournament(year,results)
    return champion?[{year,side:champion.side,team:champion.id,drivers:champion.players.map(p=>p.source)}]:[]
  })
  return {years,champions}
}
