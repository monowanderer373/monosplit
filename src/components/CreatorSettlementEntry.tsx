import {useEffect,useState}from'react'
import {useStore}from'../store/useStore'
import {ct}from'../lib/creatorTexts'
import {creatorError,readCreatorContext,readCreator,readCreatorAttempt,readCreatorLookup,type CreatorContext,type CreatorRecord}from'../lib/creatorSettlement'
import './trip-creator-settlement.css'
export function CreatorSettlementEntry({identity,actor,trip,history=false,onOpen,label}:{identity:string;actor:string;trip:string;history?:boolean;label?:string;onOpen:(id?:string)=>void}){
 const lang=useStore(s=>s.lang),scope=identity+':'+actor,key=scope+':'+trip
 const[state,setState]=useState<{key:string;context:CreatorContext|null;rows:CreatorRecord[];installed:boolean;error:string}>({key:'',context:null,rows:[],installed:false,error:''}),[reload,setReload]=useState(0)
 const current=state.key===key?state:{key,context:null,rows:[],installed:false,error:''}
 let pending=false;try{pending=!!readCreatorAttempt(scope,trip)||!!readCreatorLookup(scope,trip)}catch{pending=true}
 useEffect(()=>{let active=true,sequence=0;const load=()=>{const seq=++sequence;void Promise.all([readCreatorContext(identity,trip),readCreator(identity,trip)]).then(([context,rows])=>{if(active&&seq===sequence)setState({key,context,rows,installed:true,error:''})},cause=>{if(active&&seq===sequence)setState(old=>({key,context:null,rows:[],installed:old.key===key&&old.installed,error:creatorError(lang,cause)}))})};load();const change=(event:Event)=>{if((event as CustomEvent).detail?.trip===trip)load()};const interval=setInterval(()=>{if(document.visibilityState==='visible')load()},15000);window.addEventListener('focus',load);window.addEventListener('tt:creator-settlement-changed',change);return()=>{active=false;clearInterval(interval);window.removeEventListener('focus',load);window.removeEventListener('tt:creator-settlement-changed',change)}},[identity,trip,key,lang,reload])
 const records=current.rows.slice(0,history?100:10)
 const rows=records.map(record=><article key={record.id}><strong>{record.status==='posted'?ct(lang,'recorded'):lang==='zh'?'已撤销记录':'Reversed record'} · {ct(lang,'by')} {record.recordedByName}</strong>{record.correctionPending?<p>{ct(lang,'pending')}</p>:null}<p>{new Date(record.occurredAt).toLocaleString()}</p><button type="button" data-creator-record-id={record.id} onClick={()=>onOpen(record.id)}>{ct(lang,'view')}</button></article>)
 // Settle up keeps balances primary: recorded rows stay reachable but collapsed.
 const list=history
  ? <section className="tt-c-record-list" data-testid="creator-record-list"><h3>{ct(lang,'records')}</h3>{rows}</section>
  : <details className="tt-c-record-list tt-c-records" data-testid="creator-record-list"><summary>{ct(lang,'records')} · {records.length}</summary>{rows}</details>
 return <>{!history&&current.installed&&(current.context?.canRecord||pending)?<div className="tt-c-entry"><button type="button" data-testid="creator-entry" onClick={()=>onOpen()}>{pending?ct(lang,'recover'):label??ct(lang,'title')}</button></div>:null}{current.installed&&current.error?<p role="alert" className="tt-c-entry-error">{current.error}<button type="button" onClick={()=>setReload(n=>n+1)}>{ct(lang,'refresh')}</button></p>:null}{records.length?list:null}</>
}
