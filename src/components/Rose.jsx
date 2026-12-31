import {useMemo} from 'react'
import {DoubleSide,CatmullRomCurve3,Vector3} from 'three'
export default function Rose(){
 const stem=useMemo(()=>new CatmullRomCurve3([[0,-.08,0],[.015,.12,0],[-.008,.26,0],[0,.38,0]].map(p=>new Vector3(...p))),[])
 const green=<meshStandardMaterial color="#35753f" roughness={.6} side={DoubleSide}/>
 return <group scale={1.2}>
  <mesh><tubeGeometry args={[stem,32,.012,12]}/>{green}</mesh>
  {[1,-1].map(d=><mesh key={d} position={[d*.06,.14+d*.04,0]} rotation-z={d*.6} scale={[.075,.012,.038]}><sphereGeometry args={[1,24,16]}/>{green}</mesh>)}
  <group position-y={.43}>
   <mesh scale={[.035,.05,.035]}><sphereGeometry args={[1,24,16]}/><meshStandardMaterial color="#8f0f32"/></mesh>
   {Array.from({length:16},(_,i)=>{const r=.042+i*.0046;return <group key={i} rotation-y={i*2.4}><mesh rotation-x={i*.022} position-y={-i*.0017}>
    <sphereGeometry args={[r,24,16,0,2.5,Math.PI*(.26+i*.008),Math.PI*.7]}/>
    <meshStandardMaterial color={i<5?'#a80f3a':i<11?'#cf1b4b':'#e63a66'} roughness={.55} side={DoubleSide}/></mesh></group>})}
   {[0,1,2,3,4].map(i=><group key={i} rotation-y={i*1.257}><mesh position={[0,-.09,.04]} rotation-x={.7} scale={[.022,.008,.06]}><sphereGeometry args={[1,16,8]}/>{green}</mesh></group>)}
  </group>
 </group>
}
