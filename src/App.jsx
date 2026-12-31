import {useEffect,useRef,useState} from 'react'
import {Canvas} from '@react-three/fiber'
import GameScene from './components/GameScene'
import photos from './data/photos'
import {sendAcceptance} from './services/emailService'
import {startSound,tone,mute} from './sound'
const quips=['Are you sure? 🥺','Wrong button, Tan 😂','Nice try!','This option is unavailable 🤭']
function Proposal({onYes}){
 const [no,setNo]=useState({x:62,y:20,n:0})
 const dodge=e=>{e.preventDefault();tone(500,.1);setNo(o=>({x:(o.x+25+Math.random()*30)%70,y:Math.random()*55,n:o.n+1}))}
 const close=e=>{const r=e.currentTarget.querySelector('.no').getBoundingClientRect();if(Math.hypot(e.clientX-r.x-r.width/2,e.clientY-r.y-r.height/2)<75)dodge(e)}
 return <div className="screen" onPointerMove={close}>
  <h3>Hey Tan... ❤️</h3><p>You are the most beautiful person I've ever known, and the cutest of all.</p>
  <h2>WILL YOU GO ON A DATE WITH ME THIS NEW YEAR?</h2>
  <button className="yes" onClick={onYes}>YES 💗</button>
  <div className="dodge"><button className="no" style={{left:no.x+'%',top:no.y+'%',rotate:(no.n%2?8:-8)+'deg'}} onPointerEnter={dodge} onPointerDown={dodge} onClick={dodge}>NO 🙈</button></div>
  <small aria-live="polite">{no.n?quips[(no.n-1)%4]:'\u00a0'}</small>
 </div>
}
function Stick({input}){
 const [k,setK]=useState([0,0])
 const move=e=>{if(!e.buttons&&e.pointerType==='mouse')return;const r=e.currentTarget.getBoundingClientRect();let x=(e.clientX-r.x)/50-1,z=(e.clientY-r.y)/50-1;const d=Math.max(1,Math.hypot(x,z));x/=d;z/=d;input.current={x,z};setK([x,z])}
 const stop=()=>{input.current={x:0,z:0};setK([0,0])}
 return <div className="stick" onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);move(e)}} onPointerMove={move} onPointerUp={stop} onPointerCancel={stop}><i style={{translate:`${k[0]*32}px ${k[1]*32}px`}}/></div>
}
export default function App(){
 const [phase,setPhase]=useState('open'),[near,setNear]=useState(null),[view,setView]=useState(null)
 const [ready,setReady]=useState(false),[mail,setMail]=useState(''),[quiet,setQuiet]=useState(false)
 const input=useRef({x:0,z:0}),accepted=useRef(false)
 const open=i=>{setView(i);tone(660);tone(990,.5,.06,.12)}
 const act=()=>{if(phase!=='play'||near===null)return;if(near==='end'){input.current={x:0,z:0};setPhase('propose');tone(392,1.5);tone(523,1.5,.08,.3)}else open(near)}
 useEffect(()=>{
  const keys=new Set()
  const update=()=>{const h=(...a)=>a.some(k=>keys.has(k))?1:0;input.current={x:h('d','arrowright')-h('a','arrowleft'),z:h('s','arrowdown')-h('w','arrowup')}}
  const down=e=>{const k=e.key.toLowerCase();if(k==='escape')setView(null);if(k==='e'&&!e.repeat)act();keys.add(k);update()}
  const up=e=>{keys.delete(e.key.toLowerCase());update()}
  const clear=()=>{keys.clear();update()}
  addEventListener('keydown',down);addEventListener('keyup',up);addEventListener('blur',clear)
  return ()=>{removeEventListener('keydown',down);removeEventListener('keyup',up);removeEventListener('blur',clear)}
 })
 const yes=()=>{
  if(accepted.current)return;accepted.current=true;setPhase('yes');[523,659,784,1047].forEach((f,i)=>tone(f,1,.1,i*.18))
  sendAcceptance().then(()=>setMail('Notification sent! 💌'),()=>setMail("Your YES was received, but the email notification couldn't be sent."))
 }
 return <>
  <Canvas shadows dpr={[1,1.75]} camera={{position:[0,3.2,7.7],fov:55}}><GameScene phase={phase} input={input} near={near} setNear={setNear} onPick={open} paused={view!==null} onReady={()=>setReady(true)}/></Canvas>
  <div className={'intro'+(phase==='open'?'':' gone')}><h1>A LITTLE PLACE FOR TANNU</h1><p>Something special has been waiting for you...</p><button onClick={()=>{startSound();setPhase('play')}}>Start</button></div>
  {phase!=='open'&&<button className="sound" aria-label="Toggle sound" onClick={()=>{mute(!quiet);setQuiet(!quiet)}}>{quiet?'🔇':'🔊'}</button>}
  {phase==='play'&&view===null&&<><Stick input={input}/><div className="hint">{near===null?'Walk to the glowing arch. WASD to move, drag to look':<button onClick={act}>{near==='end'?'Step into the light (E)':'View photo (E)'}</button>}</div></>}
  {view!==null&&<div className="viewer" onClick={()=>setView(null)}><figure><img src={photos[view]} alt={'Tannu, photo '+(view+1)}/><button>Close</button></figure></div>}
  {phase==='propose'&&ready&&<Proposal onYes={yes}/>}
  {phase==='yes'&&<div className="screen"><h2>YAYYYYY! 🥹❤️</h2><p>You just made my New Year special!</p><p>I can't wait for our date, Tan! 💗</p><small>{mail}</small></div>}
 </>
}
