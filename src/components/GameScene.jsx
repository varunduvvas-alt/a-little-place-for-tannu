import {useEffect,useMemo,useRef,useState,Suspense} from 'react'
import {useFrame,useThree} from '@react-three/fiber'
import {Vector3,Shape,DoubleSide,MathUtils} from 'three'
import {Petals,Fireworks} from './Effects'
import {Compliments,HeartLights,Lanterns,Princess} from './Extras'
import Character from './Character'
import Gallery,{spots,blocks} from './Gallery'
function collide(p){
 p.x=MathUtils.clamp(p.x,-6.2,6.2);p.z=MathUtils.clamp(p.z,-17.5,7)
 for(const [x,z,r] of [...blocks,[-5.9,-4.2,1],[5.9,-4.2,1]]){const dx=p.x-x,dz=p.z-z,d=Math.hypot(dx,dz);if(d&&d<r){p.x=x+dx/d*r;p.z=z+dz/d*r}}
}
const turn=(o,a,dt)=>o.rotation.y+=Math.atan2(Math.sin(a-o.rotation.y),Math.cos(a-o.rotation.y))*Math.min(1,dt*9)
function go(c,x,z,v,dt){
 const p=c.g.position,dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz),s=Math.min(d,v*dt)
 if(d>.05){p.x+=dx/d*s;p.z+=dz/d*s;turn(c.g,Math.atan2(dx,dz),dt)}
 c.anim.speed=d>.05&&dt>0?s/dt:0;return d<=.05
}
function Confetti(){
 const refs=useRef([])
 const heart=useMemo(()=>{const s=new Shape();s.moveTo(0,-1);s.bezierCurveTo(-1.8,.2,-.9,1.4,0,.5);s.bezierCurveTo(.9,1.4,1.8,.2,0,-1);return s},[])
 const bits=useMemo(()=>Array.from({length:160},(_,i)=>({x:Math.random()*10-5,y:Math.random()*5,z:-19+Math.random()*5,v:.4+Math.random(),h:i%3===0})),[])
 useFrame(({clock},dt)=>refs.current.forEach((m,i)=>{const b=bits[i];b.y=b.y<0?5:b.y-b.v*dt;m.position.set(b.x+Math.sin(clock.elapsedTime+i)*.2,b.y,b.z);m.rotation.set(b.h?0:clock.elapsedTime*b.v*3,Math.sin(clock.elapsedTime*2+i),i)}))
 return bits.map((b,i)=><mesh key={i} ref={e=>refs.current[i]=e} scale={b.h?.13:.08}>{b.h?<shapeGeometry args={[heart]}/>:<planeGeometry args={[1,1.6]}/>}<meshBasicMaterial color={['#ff5c8a','#ffc2d4','#ffd36e','#fff'][i%4]} side={DoubleSide}/></mesh>)
}
export default function GameScene({phase,input,near,setNear,onPick,paused,onReady}){
 const v=useRef(),t=useRef(),vel=useRef(new Vector3()),look=useRef(new Vector3(0,1.5,0)),was=useRef(false),since=useRef(0),amb=useRef(),spot=useRef(),done=useRef(false),yaw=useRef(0),gl=useThree(s=>s.gl)
 useEffect(()=>{
  let id=null,x=0
  const down=e=>{id=e.pointerId;x=e.clientX}
  const move=e=>{if(e.pointerId!==id)return;yaw.current-=(e.clientX-x)*.006;x=e.clientX}
  const up=e=>{if(e.pointerId===id)id=null}
  const el=gl.domElement
  el.addEventListener('pointerdown',down);addEventListener('pointermove',move);addEventListener('pointerup',up);addEventListener('pointercancel',up)
  return ()=>{el.removeEventListener('pointerdown',down);removeEventListener('pointermove',move);removeEventListener('pointerup',up);removeEventListener('pointercancel',up)}
 },[gl])
 useEffect(()=>{v.current.g.position.set(0,0,4);t.current.g.position.set(.9,0,5.4);v.current.g.rotation.y=t.current.g.rotation.y=Math.PI},[])
 const [say,setSay]=useState(['',''])
 useEffect(()=>{
  setSay(['',''])
  const lines=phase==='play'?[[900,['Follow me, Tannu 💗','']],[3400,['','Okay, coming! 🥰']],[5800,['','']]]:phase==='yes'?[[300,['','Yes!! 🥹💗']]]:[]
  const ids=lines.map(([ms,l])=>setTimeout(()=>setSay(l),ms))
  return ()=>ids.forEach(clearTimeout)
 },[phase])
 useFrame(({camera,size},delta)=>{
  const dt=Math.min(delta,.05),V=v.current,T=t.current,p=V.g.position,tall=size.width<size.height
  const fov=Math.max(55,2*MathUtils.radToDeg(Math.atan(.42*size.height/size.width)))
  if(Math.abs(camera.fov-fov)>.1){camera.fov=fov;camera.updateProjectionMatrix()}
  const staged=phase==='propose'||phase==='yes'
  const cam=new Vector3(),aim=new Vector3()
  if(was.current&&!staged){
   V.anim.kneel=0;done.current=false;yaw.current=0;vel.current.set(0,0,0)
   p.set(0,0,-11);T.g.position.set(.9,0,-9.4);V.g.rotation.y=T.g.rotation.y=Math.PI
  }
  was.current=staged
  if(staged){
   const a=go(V,-.7,-16.5,2.5,dt),b=go(T,.7,-16.5,2.5,dt)
   if(a&&b){
    turn(V.g,Math.PI/2,dt);turn(T.g,-Math.PI/2,dt)
    V.anim.kneel=Math.min(1,V.anim.kneel+dt*.4)
    if(V.anim.kneel===1&&!done.current){done.current=true;onReady()}
   }
   T.g.position.y=phase==='yes'?Math.abs(Math.sin(performance.now()/220))*.16:0
   const orbit=phase==='yes'?Math.sin(performance.now()/2500)*.45:0,d=tall?6:4.8
   cam.set(Math.sin(orbit)*d,1.9,-16.5+Math.cos(orbit)*d);aim.set(0,tall?.6:2.4,-16.5)
  }else{
   const i=input.current,on=phase==='play'&&!paused
   const dir=new Vector3(on?i.x:0,0,on?i.z:0);if(dir.length()>1)dir.normalize()
   const a=yaw.current,r=tall?5.8:5.2
   dir.applyAxisAngle(new Vector3(0,1,0),a)
   vel.current.lerp(dir.multiplyScalar(3.6),1-Math.exp(-8*dt))
   p.addScaledVector(vel.current,dt);collide(p)
   const sp=vel.current.length();V.anim.speed=sp
   if(sp>.2)turn(V.g,Math.atan2(vel.current.x,vel.current.z),dt)
   const q=T.g.position,d=q.distanceTo(p)
   if(d>1.6){go(T,p.x,p.z,Math.min(4,(d-1.5)*3),dt);collide(q)}else T.anim.speed=0
   let n=spots.findIndex(s=>Math.hypot(p.x-s.x,p.z-s.z)<2.6);if(p.z<-13.5)n='end'
   if(n<0)n=null
   if(n!==near)setNear(n)
   cam.set(MathUtils.clamp(p.x+Math.sin(a)*r,-6.5,6.5),3.2,MathUtils.clamp(p.z+Math.cos(a)*r,-19.3,7.7));aim.set(p.x-Math.sin(a),1.4,p.z-Math.cos(a))
  }
  if(phase==='open'){cam.set(-5,4.8,-1);aim.set(3,1.5,-11)}
  if(phase==='play')since.current+=dt
  const s=1-Math.exp(-(since.current<3?1.3:4)*dt)
  camera.position.lerp(cam,s);look.current.lerp(aim,s);camera.lookAt(look.current)
  amb.current.intensity=MathUtils.lerp(amb.current.intensity,phase==='propose'?.6:1.5,s)
  spot.current.intensity=MathUtils.lerp(spot.current.intensity,staged?30:0,s)
 })
 return <>
  <color attach="background" args={['#2a1620']}/>
  <hemisphereLight ref={amb} intensity={1.5} color="#fff6f4" groundColor="#c99aa6"/>
  <directionalLight position={[4,9,3]} intensity={1} castShadow shadow-mapSize={[1024,1024]} shadow-camera-left={-12} shadow-camera-right={12} shadow-camera-top={24} shadow-camera-bottom={-24}/>
  <pointLight ref={spot} position={[0,3.5,-15]} color="#ffe3c2" intensity={0}/>
  <Gallery near={near} onPick={i=>phase==='play'&&onPick(i)}/>
  <Character ref={v} name="Varun" say={say[0]}/><Character ref={t} name="Tannu" girl say={say[1]}/>
  <Petals/><Compliments/>
  {(phase==='propose'||phase==='yes')&&<><HeartLights/><Suspense fallback={null}><Princess/></Suspense></>}
  {phase==='yes'&&<><Confetti/><Fireworks/><Lanterns/></>}
 </>
}
