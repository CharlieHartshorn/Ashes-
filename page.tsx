
'use client'
import {useState} from 'react'
import {data} from '../data/players'

export default function Page(){
 const years=[2005,2019,2023]
 const [team,setTeam]=useState('')
 const [year,setYear]=useState<number|null>(null)
 const [xi,setXi]=useState<string[]>([])
 const [result,setResult]=useState('')

 const spin=()=>{
  const y=years[Math.floor(Math.random()*years.length)]
  setYear(y); setXi([]); setResult('')
 }

 const simulate=()=>{
   let wins=0, losses=0
   for(let i=0;i<5;i++){
     Math.random()>0.5 ? wins++ : losses++
   }
   setResult(`${team} ${wins}-${losses} ${team==='England'?'Australia':'England'}`)
 }

 if(!team){
  return <div><h1>Ashes Legends Draft</h1><button onClick={()=>setTeam('England')}>England</button> <button onClick={()=>setTeam('Australia')}>Australia</button></div>
 }

 return <div>
  <h1>Ashes Legends Draft</h1>
  <p>Team: {team}</p>
  <button onClick={spin}>Spin Wheel</button>
  {year && <>
   <h2>{year} Ashes</h2>
   <div style={{display:'flex',gap:40}}>
    <div>
      <h3>Players</h3>
      {data[year][team].map((p:string)=>
        <div key={p}>
         <button disabled={xi.includes(p)||xi.length>=11} onClick={()=>setXi([...xi,p])}>{p}</button>
        </div>
      )}
    </div>
    <div>
      <h3>Your XI ({xi.length}/11)</h3>
      {xi.map(p=><div key={p}>{p}</div>)}
    </div>
   </div>
   {xi.length===11 && <button onClick={simulate}>Simulate Series</button>}
   {result && <h2>🏆 {result}</h2>}
  </>}
 </div>
}
