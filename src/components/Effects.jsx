import {useMemo,useRef} from 'react'
import {useFrame} from '@react-three/fiber'
import {AdditiveBlending,DoubleSide} from 'three'
export function Petals({count=90}){
 const refs=useRef([])
 const bits=useMemo(()=>Array.from({length:count},()=>({x:Math.random()*12-6,y:Math.random()*5,z:7-Math.random()*26,v:.12+Math.random()*.25,o:Math.random()*9})),[count])
 useFrame(({clock},dt)=>refs.current.forEach((m,i)=>{const b=bits[i],t=clock.elapsedTime+b.o;b.y=b.y<0?5:b.y-b.v*Math.min(dt,.05);m.position.set(b.x+Math.sin(t)*.3,b.y,b.z);m.rotation.set(t,t*.7,b.o)}))
 return bits.map((_,i)=><mesh key={i} ref={e=>refs.current[i]=e} scale={[.05,.08,1]}><circleGeometry args={[1,8]}/><meshBasicMaterial color={i%2?'#f27ca0':'#ffc4d6'} side={DoubleSide}/></mesh>)
}
function Burst({x,y,color,delay}){
 const ref=useRef(),t=useRef(-delay)
 const dirs=useMemo(()=>Array.from({length:90},()=>{const a=Math.random()*6.283,b=Math.acos(2*Math.random()-1),r=.7+Math.random()*.5;return[Math.sin(b)*Math.cos(a)*r,Math.cos(b)*r,Math.sin(b)*Math.sin(a)*r*.3]}),[])
 const pos=useMemo(()=>new Float32Array(270),[])
 useFrame((_,dt)=>{
  t.current+=Math.min(dt,.05);if(t.current>2)t.current=-.4
  const k=Math.max(0,t.current),s=1.6*(1-Math.exp(-3*k)),p=ref.current
  dirs.forEach((d,i)=>pos.set([d[0]*s,d[1]*s-.25*k*k,d[2]*s],i*3))
  p.geometry.attributes.position.needsUpdate=true;p.material.opacity=t.current<0?0:1-k/2
 })
 return <points ref={ref} position={[x,y,-19]} frustumCulled={false}><bufferGeometry><bufferAttribute attach="attributes-position" args={[pos,3]}/></bufferGeometry><pointsMaterial size={.09} color={color} transparent opacity={0} blending={AdditiveBlending} depthWrite={false} toneMapped={false}/></points>
}
export const Fireworks=()=>[[-4,3.6,'#ff2f72',0],[4,3.9,'#e59a00',.5],[-2.6,4.4,'#8a3ffc',1],[2.8,3,'#ff4fa0',1.4]].map(([x,y,c,d])=><Burst key={x} x={x} y={y} color={c} delay={d}/>)
