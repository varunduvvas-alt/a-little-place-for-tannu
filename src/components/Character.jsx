import {forwardRef,useImperativeHandle,useRef} from 'react'
import {useFrame} from '@react-three/fiber'
import {RoundedBox,Html} from '@react-three/drei'
const M=({c})=><meshStandardMaterial color={c} roughness={.75}/>
const Ball=({p,s,c})=><mesh position={p} scale={s} castShadow><sphereGeometry args={[1,20,16]}/><M c={c}/></mesh>
const Box=({p,a,c,r=.04})=><RoundedBox position={p} args={a} radius={r} castShadow><M c={c}/></RoundedBox>
export default forwardRef(function Character({girl,name},ref){
 const root=useRef(),body=useRef(),hips=useRef([]),knees=useRef([]),arms=useRef([]),flower=useRef(),skirt=useRef()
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
 const skin='#f1c3a0',hair=girl?'#3b1f1c':'#201714',top=girl?'#1f6b4f':'#f8f4ee',low=girl?'#174f3b':'#4a5568'
 return <group ref={root}><group ref={body}>
  {[-.13,.13].map((x,i)=><group key={i} position={[x,.85,0]} ref={e=>hips.current[i]=e}>
   <Box p={[0,-.2,0]} a={[.19,.46,.2]} c={girl?skin:low}/>
   <group position={[0,-.4,0]} ref={e=>knees.current[i]=e}>
    <Box p={[0,-.19,0]} a={[.16,.42,.17]} c={girl?skin:low}/><Box p={[0,-.4,.06]} a={[.19,.11,.3]} c={girl?'#d9a441':'#5b3524'}/>
   </group></group>)}
  {girl&&<group ref={skirt}><mesh position={[0,.68,0]} castShadow><cylinderGeometry args={[.23,.46,.66,20]}/><M c={low}/></mesh>
   <mesh position={[0,.37,0]} rotation-x={Math.PI/2}><torusGeometry args={[.45,.022,8,32]}/><M c="#e3b64f"/></mesh></group>}
  <Box p={[0,1.15,0]} a={[.46,.55,.27]} c={top} r={.12}/>
  {!girl&&<Box p={[0,1.15,.13]} a={[.2,.5,.03]} c="#b9647c" r={.01}/>}
  {[-.31,.31].map((x,i)=><group key={i} position={[x,1.36,0]} ref={e=>arms.current[i]=e}>
   <Box p={[0,-.13,0]} a={[.14,.3,.15]} c={top}/><Box p={[0,-.4,0]} a={[.11,.3,.12]} c={skin}/><Ball p={[0,-.58,0]} s={.075} c={skin}/>
   {i===1&&!girl&&<group ref={flower} position={[0,-.6,.02]} visible={false}>
    <mesh position-y={.18}><cylinderGeometry args={[.015,.015,.4]}/><M c="#3f7d46"/></mesh>
    {[0,1,2,3,4].map(n=><Ball key={n} p={[Math.cos(n*1.256)*.08,.4,Math.sin(n*1.256)*.08]} s={.065} c="#e8457a"/>)}
    <Ball p={[0,.43,0]} s={.055} c="#ffd76a"/></group>}
  </group>)}
  <Ball p={[0,1.76,0]} s={.32} c={skin}/>
  <Ball p={[0,1.86,-.06]} s={[.36,.31,.34]} c={hair}/>
  {[-1,1].map(d=><group key={d}>
   <Ball p={[d*.11,1.75,.29]} s={[.04,.055,.025]} c="#2a1712"/><Ball p={[d*.095,1.77,.315]} s={.012} c="#ffffff"/>
   <Ball p={[d*.18,1.67,.26]} s={[.05,.025,.02]} c="#ef8f93"/>
   {girl?<><Ball p={[d*.27,1.5,-.06]} s={[.14,.45,.17]} c={hair}/><Ball p={[d*.31,1.68,.08]} s={.035} c="#e3b64f"/></>:<Ball p={[d*.12,1.99,.17]} s={[.19,.09,.15]} c={hair}/>}
  </group>)}
  {girl&&<Ball p={[0,1.45,-.2]} s={[.32,.55,.16]} c={hair}/>}
  <Ball p={[0,1.63,.305]} s={[.055,.018,.015]} c="#b8404f"/>
  <Html position={[0,2.4,0]} center zIndexRange={[5,0]}><span className="tag">{name}</span></Html>
 </group></group>
})
