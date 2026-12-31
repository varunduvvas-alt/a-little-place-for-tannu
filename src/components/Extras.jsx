import {useMemo,useRef,Suspense} from 'react'
import {useTexture} from '@react-three/drei'
import {useFrame} from '@react-three/fiber'
import {CanvasTexture,SRGBColorSpace,Object3D} from 'three'
const lines=[['Your eyes','could stop time'],['That smile is','my favourite view'],['Prettier than','every painting here'],['You make ordinary','days glow'],['Beautiful, inside','and out'],['The cutest','of them all']]
function Plaque({text,x,z}){
 const map=useMemo(()=>{
  const c=document.createElement('canvas');c.width=1024;c.height=448;const g=c.getContext('2d')
  g.fillStyle='#fffaf6';g.fillRect(0,0,1024,448);g.strokeStyle='#c99a4e';g.lineWidth=14;g.strokeRect(22,22,980,404)
  g.fillStyle='#8e1f3f';g.textAlign='center';g.font='italic 600 92px Georgia,serif'
  text.forEach((l,i)=>g.fillText(l,512,190+i*115))
  const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=8;return t
 },[text])
 return <mesh position={[x,2.5,z]} rotation-y={-Math.sign(x)*Math.PI/2}><planeGeometry args={[2.4,1.05]}/><meshBasicMaterial map={map} toneMapped={false}/></mesh>
}
export const Compliments=()=>lines.map((t,i)=><Plaque key={i} text={t} x={i%2?6.9:-6.9} z={[5,-1.75,-7.25][Math.floor(i/2)]}/>)
export function HeartLights(){
 const ref=useRef(),n=useRef(0),dummy=useMemo(()=>new Object3D(),[])
 useFrame(({clock},dt)=>{
  n.current=Math.min(150,n.current+Math.min(dt,.05)*45)
  for(let i=0;i<150;i++){
   const a=i/150*Math.PI*2,s=.2
   dummy.position.set(16*Math.sin(a)**3*s,3.2+(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*s,-19.4)
   dummy.scale.setScalar(i<n.current?.035+Math.max(0,Math.sin(clock.elapsedTime*3+i))*.025:0)
   dummy.updateMatrix();ref.current.setMatrixAt(i,dummy.matrix)
  }
  ref.current.instanceMatrix.needsUpdate=true
 })
 return <instancedMesh ref={ref} args={[null,null,150]} frustumCulled={false}><sphereGeometry args={[1,10,8]}/><meshBasicMaterial color="#ffe3a3" toneMapped={false}/></instancedMesh>
}
export function Lanterns(){
 const refs=useRef([])
 const bits=useMemo(()=>Array.from({length:28},(_,i)=>({x:(i%2?1:-1)*(1.8+Math.random()*4),y:-Math.random()*6,z:-19+Math.random()*3,v:.35+Math.random()*.35})),[])
 useFrame((_,dt)=>refs.current.forEach((m,i)=>{const b=bits[i];b.y=b.y>6?-1:b.y+b.v*Math.min(dt,.05);m.position.set(b.x+Math.sin(b.y+i)*.2,b.y,b.z)}))
 return bits.map((_,i)=><group key={i} ref={e=>refs.current[i]=e} position-y={-9}>
  <mesh><cylinderGeometry args={[.17,.12,.32,20,1,true]}/><meshBasicMaterial color="#ffb35c" side={2} transparent opacity={.9} toneMapped={false}/></mesh>
  <mesh position-y={-.08}><sphereGeometry args={[.06,10,8]}/><meshBasicMaterial color="#fff3c4" toneMapped={false}/></mesh>
 </group>)
}
export function Princess(){
 const photo=useTexture('images/tannu-07.jpg',t=>{t.colorSpace=SRGBColorSpace;t.anisotropy=8})
 const caption=useMemo(()=>{
  const c=document.createElement('canvas');c.width=1024;c.height=144;const g=c.getContext('2d')
  g.fillStyle='#fffaf6';g.fillRect(0,0,1024,144);g.fillStyle='#8e1f3f';g.textAlign='center';g.textBaseline='middle';g.font='italic 600 58px Georgia,serif'
  g.fillText('You look like a princess in this 👑',512,76,980)
  const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;return t
 },[])
 return <group position={[0,0,-19.5]}>
  <mesh position={[0,2.7,-.06]}><boxGeometry args={[1.4,2.36,.08]}/><meshStandardMaterial color="#e3bd74" metalness={.8} roughness={.3} emissive="#5a3c0a"/></mesh>
  <mesh position-y={2.7}><planeGeometry args={[2.2*photo.image.width/photo.image.height,2.2]}/><meshBasicMaterial map={photo} toneMapped={false}/></mesh>
  <mesh position-y={4.1}><planeGeometry args={[2.5,.35]}/><meshBasicMaterial map={caption} toneMapped={false}/></mesh>
 </group>
}
