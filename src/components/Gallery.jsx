import {Component,Suspense} from 'react'
import {useTexture,Sparkles,RoundedBox,MeshReflectorMaterial,Environment,Lightformer,Stars} from '@react-three/drei'
import {SRGBColorSpace,DoubleSide} from 'three'
import photos from '../data/photos'
export const spots=photos.map((_,i)=>({x:i%2?6.85:-6.85,z:1-Math.floor(i/2)*5.5}))
export const blocks=[[-3.6,-2,1],[3.6,-7.5,1],[-5.8,5,.8],[5.8,5,.8],[-5.8,-15,.8],[5.8,-15,.8]]
class Safe extends Component{state={e:false};static getDerivedStateFromError(){return{e:true}}render(){return this.state.e?<mesh><planeGeometry args={[1.7,3]}/><meshBasicMaterial color="#c98ba0"/></mesh>:this.props.children}}
function Photo({url}){
 const t=useTexture(url,x=>{x.colorSpace=SRGBColorSpace;x.anisotropy=8})
 return <mesh><planeGeometry args={[3*t.image.width/t.image.height,3]}/><meshBasicMaterial map={t} toneMapped={false}/></mesh>
}
const Mat=({c,e})=><meshStandardMaterial color={c} emissive={e||'#000'} roughness={.7} side={DoubleSide}/>
const Cyl=({p,a,c})=><mesh position={p} castShadow receiveShadow><cylinderGeometry args={a}/><Mat c={c}/></mesh>
const phone=matchMedia('(pointer:coarse)').matches
const Gold=({lit})=><meshStandardMaterial color="#e3bd74" metalness={.9} roughness={.25} emissive={lit?'#9a6a14':'#000'}/>
export default function Gallery({near,onPick}){
 return <group>
  <mesh rotation-x={-Math.PI/2} position-z={-6} receiveShadow><planeGeometry args={[14,28]}/>{phone?<Mat c="#ead8d2"/>:<MeshReflectorMaterial color="#e6d2cd" resolution={1024} blur={[300,80]} mixBlur={1} mixStrength={.8} mirror={.45} roughness={.6} metalness={.1}/>}</mesh>
  <mesh rotation-x={-Math.PI/2} position={[0,.005,-6]} receiveShadow><planeGeometry args={[3,27]}/><Mat c="#d9899f"/></mesh>
  {[-7,7].map(x=><group key={x}>
   <mesh position={[x,2.7,-6]} rotation-y={-Math.sign(x)*Math.PI/2} receiveShadow><planeGeometry args={[28,5.4]}/><Mat c="#fbeff0"/></mesh>
   <mesh position={[x*.98,.15,-6]}><boxGeometry args={[.1,.3,28]}/><Mat c="#d9a7b2"/></mesh>
   <mesh position={[x*.97,5,-6]}><boxGeometry args={[.08,.08,28]}/><meshBasicMaterial color="#ffd9a8"/></mesh>
  </group>)}
  {[-20,8].map(z=><mesh key={z} position={[0,2.7,z]}><planeGeometry args={[14,5.4]}/><Mat c="#f6dfe4"/></mesh>)}
  {[4,-2,-8,-14].map(z=><group key={z}>
   <mesh position={[0,5.4,z]}><boxGeometry args={[14,.25,.4]}/><Mat c="#e8c3cc"/></mesh>
   <mesh position={[0,4.9,z]}><sphereGeometry args={[.2,16,12]}/><meshBasicMaterial color="#fff0cf"/></mesh>
   {[[.8,4.8],[.45,4.55]].map(([r,y])=><group key={r} position-y={y}><mesh rotation-x={Math.PI/2}><torusGeometry args={[r,.035,8,40]}/><Gold/></mesh>
    {Array.from({length:10},(_,n)=><mesh key={n} position={[Math.cos(n*.628)*r,-.13,Math.sin(n*.628)*r]}><octahedronGeometry args={[.07]}/><meshBasicMaterial color="#fff6e8"/></mesh>)}</group>)}
   <pointLight position={[0,4.5,z]} intensity={8} color="#ffd9c4"/>
  </group>)}
  {spots.map((s,i)=><group key={i} position={[s.x,2.2,s.z]} rotation-y={-Math.sign(s.x)*Math.PI/2} onClick={e=>{e.stopPropagation();if(e.delta<6)onPick(i)}}>
   <mesh position-z={-.07} castShadow><boxGeometry args={[2.1,3.4,.1]}/><meshStandardMaterial color="#fff8f0"/></mesh>
   {[[0,1.72,2.3,.14],[0,-1.72,2.3,.14],[-1.08,0,.14,3.5],[1.08,0,.14,3.5]].map(([x,y,w,h])=><mesh key={x+','+y} position={[x,y,0]} castShadow><boxGeometry args={[w,h,.16]}/><Gold lit={near===i}/></mesh>)}
   <Safe><Suspense fallback={null}><Photo url={photos[i]}/></Suspense></Safe>
   <mesh position={[0,1.95,.2]}><boxGeometry args={[.9,.07,.15]}/><meshBasicMaterial color="#ffe7b8"/></mesh>
  </group>)}
  {blocks.slice(0,2).map(([x,z])=><group key={z} position={[x,0,z]}>
   <Cyl p={[0,.7,0]} a={[.7,.7,.08,32]} c="#fffaf5"/><Cyl p={[0,.35,0]} a={[.08,.25,.7,16]} c="#c9975c"/>
   <Cyl p={[0,.95,0]} a={[.18,.11,.42,20]} c="#d9899f"/>
   {[-.15,0,.15].map((d,n)=><mesh key={d} position={[d,1.3+(n%2)*.1,0]}><icosahedronGeometry args={[.13,1]}/><Mat c={n%2?'#fff':'#ef7fa0'}/></mesh>)}
  </group>)}
  {blocks.slice(2).map(([x,z])=><group key={x+','+z} position={[x,0,z]}>
   <Cyl p={[0,.35,0]} a={[.4,.3,.7,8]} c="#fffaf5"/>
   {[0,1,2].map(n=><mesh key={n} position-y={1+n*.4} castShadow><icosahedronGeometry args={[.55-n*.12,0]}/><Mat c={n===2?'#ef9ab4':'#7fa383'}/></mesh>)}
  </group>)}
  {[-5.9,5.9].map(x=><group key={x} position={[x,0,-4.2]}>
   <RoundedBox position-y={.45} args={[.9,.3,2.2]} radius={.12} castShadow><Mat c="#c96f8a"/></RoundedBox>
   <RoundedBox position={[Math.sign(x)*.4,.85,0]} args={[.2,.7,2.2]} radius={.09}><Mat c="#c96f8a"/></RoundedBox>
  </group>)}
  <Cyl p={[0,.02,-16.5]} a={[2.6,2.6,.05,48]} c="#fff1d6"/>
  <mesh position={[0,0,-19.8]}><torusGeometry args={[2.8,.14,12,48,Math.PI]}/><meshBasicMaterial color="#ff9fc0"/></mesh>
  <Stars radius={40} depth={20} count={1500} factor={3} fade/>
  <Environment resolution={128} environmentIntensity={.35}>
   <Lightformer intensity={3} position={[0,5,-5]} scale={[10,10,1]} color="#fff1e0"/>
   <Lightformer intensity={2} position={[-6,2,2]} scale={[4,4,1]} color="#ffc4d6"/>
   <Lightformer intensity={2} position={[6,2,-10]} scale={[4,4,1]} color="#ffe2b0"/>
  </Environment>
  <Sparkles count={150} scale={[13,4,27]} position={[0,2.5,-6]} size={3} speed={.3} color="#ffc4d6"/>
 </group>
}
