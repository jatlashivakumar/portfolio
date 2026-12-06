import { useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { MathUtils } from 'three'

function createStars() {
  const count = 2800
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)

  for (let index = 0; index < count; index++) {
    const offset = index * 3
    const radius = Math.random() * 24 + 2
    const azimuth = Math.random() * Math.PI * 2
    const elevation = Math.acos(2 * Math.random() - 1)
    positions[offset] = radius * Math.sin(elevation) * Math.cos(azimuth)
    positions[offset + 1] = radius * Math.sin(elevation) * Math.sin(azimuth)
    positions[offset + 2] = radius * Math.cos(elevation)

    const shade = Math.random()
    colors[offset] = shade * .13
    colors[offset + 1] = .9 - shade * .52
    colors[offset + 2] = 1
  }

  return [positions, colors]
}

const [positions, colors] = createStars()

function Particles() {
  const ref = useRef(null)
  const pointer = useRef({ x: 0, y: 0 })
  const tilt = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const move = event => {
      pointer.current.x = event.clientX / window.innerWidth * 2 - 1
      pointer.current.y = 1 - event.clientY / window.innerHeight * 2
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  useFrame(({ clock }, delta) => {
    if (!ref.current) return
    tilt.current.x = MathUtils.damp(tilt.current.x, pointer.current.x, 5, delta)
    tilt.current.y = MathUtils.damp(tilt.current.y, pointer.current.y, 5, delta)
    ref.current.rotation.y = clock.elapsedTime * .018 + tilt.current.x * .22
    ref.current.rotation.x = clock.elapsedTime * .007 + tilt.current.y * .14
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions,3]}/>
        <bufferAttribute attach="attributes-color" args={[colors,3]}/>
      </bufferGeometry>
      <pointsMaterial size={0.035} vertexColors transparent opacity={0.6} sizeAttenuation/>
    </points>
  )
}

function Ring({radius,tube,speed,color,tiltX=0,tiltZ=0}) {
  const ref = useRef()
  useFrame(({clock}) => { if(ref.current){ ref.current.rotation.z=clock.elapsedTime*speed; ref.current.rotation.x=tiltX+Math.sin(clock.elapsedTime*.3)*.04 } })
  return <mesh ref={ref} rotation={[tiltX,0,tiltZ]}><torusGeometry args={[radius,tube,6,140]}/><meshBasicMaterial color={color} transparent opacity={0.1}/></mesh>
}

function FloatShape({pos,speed,color,geo}) {
  const ref = useRef()
  useFrame(({clock}) => {
    if(!ref.current) return
    ref.current.rotation.x = clock.elapsedTime*speed
    ref.current.rotation.y = clock.elapsedTime*speed*.7
    ref.current.position.y = pos[1]+Math.sin(clock.elapsedTime*.6)*.6
  })
  return (
    <mesh ref={ref} position={pos}>
      {geo==='ico' ? <icosahedronGeometry args={[1.1,0]}/> : <octahedronGeometry args={[.9,0]}/>}
      <meshBasicMaterial color={color} transparent opacity={0.15} wireframe/>
    </mesh>
  )
}

function Blob({pos,color}) {
  const ref = useRef()
  useFrame(({clock}) => { if(ref.current) ref.current.material.opacity=.07+Math.sin(clock.elapsedTime*.8)*.03 })
  return <mesh ref={ref} position={pos}><sphereGeometry args={[2,24,24]}/><meshBasicMaterial color={color} transparent opacity={.07}/></mesh>
}

export default function ThreeScene() {
  return (
    <div className="three-background" aria-hidden="true">
      <Canvas dpr={[1, 1.5]} camera={{position:[0,0,12],fov:55}} gl={{alpha:true,antialias:false}}>
        <Particles/>
        <Ring radius={5.5} tube={0.007} speed={0.06} color="#2260ff" tiltX={0.4}/>
        <Ring radius={7.5} tube={0.005} speed={0.04} color="#00e5ff" tiltX={-0.6} tiltZ={0.3}/>
        <Ring radius={9.5} tube={0.004} speed={0.025} color="#7c3aed" tiltX={0.8} tiltZ={-0.2}/>
        <Ring radius={11.5} tube={0.003} speed={0.015} color="#2260ff" tiltX={1.1}/>
        <FloatShape pos={[3.5,0,-4]} speed={0.15} color="#2260ff" geo="ico"/>
        <FloatShape pos={[-3.5,0,-3]} speed={0.18} color="#00e5ff" geo="oct"/>
        <Blob pos={[4,2,-6]} color="#2260ff"/>
        <Blob pos={[-4,-1,-5]} color="#00e5ff"/>
      </Canvas>
    </div>
  )
}
