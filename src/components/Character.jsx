import {forwardRef,useImperativeHandle,useMemo,useRef} from 'react'
import {useFrame} from '@react-three/fiber'
import {Html} from '@react-three/drei'
import {Vector2,Vector3,CatmullRomCurve3,DoubleSide,LatheGeometry,CanvasTexture,SRGBColorSpace} from 'three'
import Rose from './Rose'
const M=({c,m=0,r=.7})=><meshStandardMaterial color={c} metalness={m} roughness={r} side={DoubleSide}/>
const Ball=({p,s,c,rz=0})=><mesh position={p} scale={s} rotation-z={rz} castShadow><sphereGeometry args={[1,32,24]}/><M c={c}/></mesh>
const Limb=({p,r,l,c})=><mesh position={p} castShadow><capsuleGeometry args={[r,l,8,24]}/><M c={c}/></mesh>
const Lathe=({pts,c,z=1})=>{const v=useMemo(()=>pts.map(p=>new Vector2(...p)),[]);return <mesh scale-z={z} castShadow><latheGeometry args={[v,48]}/><M c={c}/></mesh>}
const Ring=({y,r,c='#e3b64f',z=1,t=.016})=><mesh position-y={y} rotation-x={Math.PI/2} scale-y={z}><torusGeometry args={[r,t,12,64]}/><M c={c} m={.6} r={.35}/></mesh>
function Tube({pts,r,c}){
 const curve=useMemo(()=>new CatmullRomCurve3(pts.map(p=>new Vector3(...p))),[])
 return <mesh castShadow><tubeGeometry args={[curve,32,r,12]}/><M c={c} r={.45}/></mesh>
}
function Waves({pts,from,len,c}){
 const geo=useMemo(()=>{
  const curve=new CatmullRomCurve3(pts.map(([r,y])=>new Vector3(r,y,0)))
  const g=new LatheGeometry(curve.getPoints(48).map(v=>new Vector2(v.x,v.y)),96,from,len),p=g.attributes.position
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+(y<1.75?Math.sin(y*24+Math.atan2(x,z)*7)*.045:0);p.setX(i,x*k);p.setZ(i,z*k)}
  g.computeVertexNormals();return g
 },[])
 return <mesh geometry={geo} position-z={-.035} scale-z={.88} castShadow><M c={c} r={.42}/></mesh>
}
function LongHair(){
 return <>
  <Waves c="#2b1414" from={1.2} len={3.88} pts={[[.2,2.04],[.32,1.92],[.34,1.74],[.33,1.52]]}/>
  <Waves c="#45191d" from={1.85} len={2.58} pts={[[.33,1.54],[.36,1.34],[.33,1.18]]}/>
  <Waves c="#80303a" from={1.95} len={2.38} pts={[[.33,1.2],[.32,1.05],[.19,.93]]}/>
  {[-1,1].map(d=><group key={d}>
   <Tube r={.05} c="#2b1414" pts={[[d*.15,2.02,.17],[d*.3,1.82,.14],[d*.3,1.58,.12],[d*.24,1.4,.18]]}/>
   <Tube r={.04} c="#6a242c" pts={[[d*.24,1.4,.18],[d*.3,1.25,.19],[d*.22,1.12,.18]]}/>
   <Ball p={[d*.22,1.12,.18]} s={.04} c="#6a242c"/>
  </group>)}
  <Ball p={[-.1,1.98,.2]} s={[.22,.075,.11]} c="#2b1414" rz={.42}/><Ball p={[.15,2,.18]} s={[.15,.065,.11]} c="#2b1414" rz={-.55}/>
 </>
}
function useFace(girl){
 return useMemo(()=>{
  const cv=document.createElement('canvas');cv.width=cv.height=512;const g=cv.getContext('2d')
  const oval=(x,y,rx,ry,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()}
  const line=(c,w,a,m,b)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(...a);g.quadraticCurveTo(...m,...b);g.stroke()}
  for(const d of [-1,1]){
   const x=256+d*92,y=222,h=girl?38:28
   oval(x,y,43,h,'#fff');g.save();g.beginPath();g.ellipse(x,y,43,h,0,0,7);g.clip()
   oval(x,y+3,28,33,'#4a2618');oval(x,y+6,16,20,'#140806');oval(x+10,y-10,9,9,'#fff');oval(x-11,y+16,4,4,'#fff');g.restore()
   line('#1c0b0a',girl?11:7,[x-d*44,y-8],[x,y-h-22],[x+d*46,y-14])
   if(girl){line('#1c0b0a',6,[x+d*40,y-18],[x+d*52,y-22],[x+d*62,y-36]);line('#1c0b0a',4,[x+d*28,y-28],[x+d*38,y-40],[x+d*46,y-46])}
   line('#3a1d16',girl?8:13,[x-d*40,y-68],[x+d*5,y-90],[x+d*48,y-70])
   const r=g.createRadialGradient(256+d*130,292,2,256+d*130,292,42);r.addColorStop(0,'#f0808099');r.addColorStop(1,'#f0808000');oval(256+d*130,292,42,42,r)
  }
  line('#c98a6c',6,[250,286],[260,294],[268,284])
  if(girl){
   g.fillStyle='#c42f4e';g.beginPath();g.moveTo(218,338);g.quadraticCurveTo(238,320,256,332);g.quadraticCurveTo(274,320,294,338);g.quadraticCurveTo(256,378,218,338);g.fill()
   line('#8e1d36',4,[220,338],[256,348],[292,338]);oval(266,353,11,4,'#ffffff88')
  }else line('#9c4a45',8,[222,338],[256,366],[290,338])
  const t=new CanvasTexture(cv);t.colorSpace=SRGBColorSpace;t.anisotropy=8;return t
 },[girl])
}
function Face({girl,hair}){
 const face=useFace(girl)
 return <group position-y={1.74} scale={.93}><group position-y={-1.76}>
  <Ball p={[0,1.76,0]} s={[.3,.31,.29]} c="#f4c9a8"/>
  <mesh position-y={1.76} scale={[.302,.312,.292]}><sphereGeometry args={[1,48,48,Math.PI/2-.95,1.9,Math.PI*.25,Math.PI*.6]}/><meshStandardMaterial map={face} transparent roughness={.7} polygonOffset polygonOffsetFactor={-2}/></mesh>
  {[-1,1].map(d=><group key={d}><Ball p={[d*.295,1.73,0]} s={[.035,.055,.032]} c="#f4c9a8"/>{girl&&<><Ball p={[d*.31,1.66,.04]} s={.018} c="#e3b64f"/><mesh position={[d*.31,1.59,.04]}><torusGeometry args={[.045,.008,10,32]}/><M c="#e3b64f" m={.8} r={.25}/></mesh></>}</group>)}
  <mesh position={[0,1.775,-.015]} rotation-x={-.55} castShadow><sphereGeometry args={[.322,48,32,0,Math.PI*2,0,Math.PI*.55]}/><M c={hair} r={.45}/></mesh>
  {girl?<LongHair/>:[[-.14,1.99,.18,.13],[-.02,2.04,.19,.15],[.12,2.03,.16,.14],[.19,1.96,.09,.1]].map(([x,y,z,s])=><Ball key={x} p={[x,y,z]} s={[s,s*.6,s*.85]} c={hair} rz={-.25}/>)}
 </group></group>
}
export default forwardRef(function Character({girl,name,say},ref){
 const root=useRef(),body=useRef(),hips=useRef([]),knees=useRef([]),arms=useRef([]),flower=useRef()
 const anim=useRef({speed:0,kneel:0,t:0})
 useImperativeHandle(ref,()=>({get g(){return root.current},anim:anim.current}))
 useFrame((_,dt)=>{
  const a=anim.current,w=Math.min(a.speed/3,1),k=a.kneel
  a.t+=dt*(2+a.speed*2.5)
  const s=Math.sin(a.t)*.6*w
  body.current.position.y=-.37*k+Math.sin(a.t)*.012
  hips.current[0].rotation.x=s*(1-k)-1.5*k
  knees.current[0].rotation.x=1.5*k
  hips.current[1].rotation.x=-s*(1-k)
  knees.current[1].rotation.x=1.5*k
  arms.current[0].rotation.x=-s*(1-k)
  arms.current[1].rotation.x=s*(1-k)-1.4*k
  if(flower.current){flower.current.visible=k>.05;flower.current.rotation.x=-arms.current[1].rotation.x}
 })
 const skin='#f4c9a8',hair=girl?'#2b1414':'#1d1411',top=girl?skin:'#2f3e63',low='#3b4252'
 return <group ref={root}><group ref={body}>
  {[-.11,.11].map((x,i)=><group key={i} position={[x,.85,0]} ref={e=>hips.current[i]=e}>
   <Limb p={[0,-.2,0]} r={girl?.072:.092} l={.27} c={girl?skin:low}/>
   <group position={[0,-.4,0]} ref={e=>knees.current[i]=e}>
    <Limb p={[0,-.18,0]} r={girl?.053:.075} l={.28} c={girl?skin:low}/><Ball p={[0,-.39,.05]} s={[.095,.065,.17]} c={girl?'#8e1f3f':'#4a2c1e'}/>
   </group></group>)}
  {girl?<>
   <Lathe z={.66} c="#f4c9a8" pts={[[0,1.2],[.17,1.2],[.2,1.32],[.13,1.41],[0,1.44]]}/>
   <Lathe z={.7} c="#8e1f3f" pts={[[0,.84],[.19,.86],[.145,1.04],[.19,1.21],[.195,1.3],[.18,1.31]]}/>
   <Lathe z={.82} c="#8e1f3f" pts={[[.147,1.04],[.21,.9],[.27,.74],[.37,.52],[.355,.51]]}/>
   <Ring y={1.04} r={.149} z={.72}/>
   {[-1,1].map(d=><Tube key={d} r={.012} c="#8e1f3f" pts={[[d*.11,1.29,.12],[d*.14,1.41,.02],[d*.11,1.29,-.12]]}/>)}
   <mesh position={[0,1.39,.085]} rotation-x={.35}><torusGeometry args={[.075,.006,8,32,Math.PI]} /><M c="#e3b64f" m={.8} r={.25}/></mesh>
  </>:<>
   <Lathe z={.66} c="#f8f4ee" pts={[[0,.84],[.2,.85],[.175,1],[.23,1.24],[.225,1.36],[.14,1.43],[0,1.45]]}/>
   {[-1,1].map(d=><group key={d}><Ball p={[d*.135,1.14,.075]} s={[.115,.3,.085]} c={top} rz={d*.06}/><Ball p={[d*.06,1.39,.13]} s={[.07,.032,.025]} c="#ffffff" rz={d*.5}/></group>)}
   <Ball p={[0,1.13,.155]} s={[.028,.21,.012]} c="#a93456"/><Ring y={.88} r={.195} c="#2a1c18" z={.68} t={.022}/>
  </>}
  <Limb p={[0,1.47,0]} r={.07} l={.06} c={skin}/>
  {[-.28,.28].map((x,i)=><group key={i} position={[x,1.34,0]} ref={e=>arms.current[i]=e}>
   <Ball p={[0,-.01,0]} s={girl?.062:.09} c={top}/><Limb p={[0,-.13,0]} r={girl?.052:.07} l={.16} c={top}/><Limb p={[0,-.39,0]} r={girl?.042:.052} l={.22} c={girl?skin:top}/>
   <Ball p={[0,-.57,0]} s={[.058,.075,.05]} c={skin}/>
   {girl&&<group position-y={-.49}><Ring y={0} r={.057} t={.012}/></group>}
   {i===1&&!girl&&<group ref={flower} position={[0,-.58,.05]} visible={false}><Rose/></group>}
  </group>)}
  <Face girl={girl} hair={hair}/>
  <Html position={[0,2.4,0]} center zIndexRange={[5,0]}><span className="tag">{name}</span></Html>
  {say&&<Html position={[0,2.75,0]} center zIndexRange={[6,0]}><span className="bubble">{say}</span></Html>}
 </group></group>
})
