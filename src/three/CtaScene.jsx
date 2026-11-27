import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { MeshTransmissionMaterial, Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'

function Knot() {
  const ref = useRef()
  useFrame((state, dt) => {
    ref.current.rotation.x += dt * 0.25
    ref.current.rotation.y += dt * 0.35
    const { x, y } = state.pointer
    ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, x * 0.6, 0.05)
    ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, y * 0.4, 0.05)
  })
  return (
    <mesh ref={ref} scale={0.9}>
      <torusKnotGeometry args={[1, 0.32, 220, 32]} />
      <MeshTransmissionMaterial
        thickness={0.6}
        roughness={0.05}
        chromaticAberration={0.6}
        anisotropy={0.3}
        distortion={0.4}
        distortionScale={0.4}
        temporalDistortion={0.15}
        backside
        samples={6}
        resolution={512}
        color="#ffffff"
      />
    </mesh>
  )
}

export default function CtaScene() {
  return (
    <Canvas className="cta-canvas" dpr={[1, 1.75]} camera={{ position: [0, 0, 5], fov: 40 }} gl={{ alpha: true }}>
      <ambientLight intensity={0.5} />
      <Knot />
      {/* Procedural environment: no external HDR downloads needed */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={4} color="#fe5101" position={[-4, 2, -2]} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={3} color="#3b3bff" position={[4, -1, -2]} scale={[6, 2, 1]} />
        <Lightformer form="ring" intensity={2} color="#ffffff" position={[0, 3, 3]} scale={2} />
      </Environment>
    </Canvas>
  )
}
