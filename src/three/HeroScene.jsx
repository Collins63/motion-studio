import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, AdaptiveDpr, PerformanceMonitor } from '@react-three/drei'
import * as THREE from 'three'
import { noise } from './noise.glsl.js'

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uAmp;
  uniform vec2 uMouse;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vPos;
  ${noise}
  void main() {
    vec3 p = position;
    // Keep the orb spherical; only a faint breathing motion remains in its surface.
    float d = snoise(p * 1.4 + vec3(uTime * 0.12, uMouse * 0.2)) * (0.006 + uAmp * 0.003);
    p += normal * d;
    vPos = position;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vView = normalize(-mv.xyz);
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mv;
  }
`

// Glossy, iridescent glass orb: dark glassy core with flowing ribbons of ember → fire → amber → cream,
// a bright fresnel rim and a soft specular bloom at the top-left (the orange take on the reference orb).
const fragment = /* glsl */ `
  uniform float uTime;
  uniform vec3 uEmber;
  uniform vec3 uFire;
  uniform vec3 uAmber;
  uniform vec3 uCream;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vPos;
  ${noise}

  vec3 palette(float t) {
    vec3 c = mix(uEmber, uFire, smoothstep(0.0, 0.42, t));
    c = mix(c, uAmber, smoothstep(0.42, 0.78, t));
    c = mix(c, uCream, smoothstep(0.8, 1.0, t));
    return c;
  }

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vView);
    float facing = max(dot(normal, viewDir), 0.0);
    float fres = pow(1.0 - facing, 2.0);

    // Flow field in object space so the ribbons travel with the slow rotation.
    vec3 q = vPos * 0.9;
    float n1 = snoise(q + vec3(0.0, uTime * 0.06, uTime * 0.045));
    float n2 = snoise(q * 1.9 - vec3(uTime * 0.04, 0.0, uTime * 0.035));
    float ribbon = sin((n1 * 2.0 + n2 * 0.5 + vPos.y * 1.2 + vPos.x * 0.5) * 1.7 + uTime * 0.15) * 0.5 + 0.5;
    // Light lives near the edges of the glass; the centre stays dark and deep.
    float edgeWeight = mix(0.42, 1.0, pow(1.0 - facing, 0.6));
    float bands = smoothstep(0.52, 0.94, ribbon) * edgeWeight;
    float hot = smoothstep(0.9, 1.0, ribbon) * edgeWeight;

    // Dark glassy core with a warm wash.
    vec3 core = mix(vec3(0.045, 0.012, 0.01), vec3(0.24, 0.05, 0.015), smoothstep(-0.7, 0.9, n1));
    core = mix(core, vec3(0.02, 0.005, 0.005), smoothstep(0.15, 0.6, facing) * 0.45);

    // Ribbons: brighter + warmer toward the edges, like light caught in glass.
    float ribbonTone = bands * (0.55 + 0.45 * (n2 * 0.5 + 0.5)) + fres * 0.35 + hot * 0.3;
    vec3 ribbonCol = palette(clamp(ribbonTone, 0.0, 1.0));
    vec3 col = mix(core, ribbonCol, bands * (0.75 + fres * 0.5));

    // Fresnel rim: fire at the base, cream at the very edge.
    vec3 rim = mix(uFire, uCream, pow(fres, 2.2));
    col += rim * fres * 1.15;
    col += uCream * pow(fres, 8.0) * 1.1;

    // Specular bloom top-left + soft secondary from the lower right.
    vec3 R = reflect(-viewDir, normal);
    vec3 L1 = normalize(vec3(-0.55, 0.78, 0.55));
    float spec = pow(max(dot(R, L1), 0.0), 38.0);
    float specSoft = pow(max(dot(R, L1), 0.0), 5.0);
    col += uCream * spec * 0.85 + mix(uAmber, uCream, 0.5) * specSoft * 0.22;

    vec3 L2 = normalize(vec3(0.75, -0.45, 0.35));
    col += uFire * pow(max(dot(normal, L2), 0.0), 3.5) * 0.4;

    // Gentle tone-map so the hot spots bloom without clipping to flat white.
    col = col / (1.0 + col * 0.22);
    gl_FragColor = vec4(col, 1.0);
  }
`

function Blob({ scrollRef }) {
  const mesh = useRef()
  const mat = useRef()
  const { viewport, pointer } = useThree()
  const mouse = useRef(new THREE.Vector2())

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAmp: { value: 0.35 },
      uMouse: { value: new THREE.Vector2() },
      uEmber: { value: new THREE.Color('#4a0d04') },
      uFire: { value: new THREE.Color('#fe5101') },
      uAmber: { value: new THREE.Color('#ffa54d') },
      uCream: { value: new THREE.Color('#fff1e3') },
    }),
    []
  )

  useFrame((state, dt) => {
    const u = mat.current.uniforms
    u.uTime.value += dt
    mouse.current.lerp(pointer, 0.05)
    u.uMouse.value.copy(mouse.current)
    const s = scrollRef.current // 0..1 progress through hero
    u.uAmp.value = THREE.MathUtils.lerp(u.uAmp.value, 0.35 + s * 0.6, 0.1)
    const desktop = viewport.aspect > 1.1
    mesh.current.rotation.y += dt * 0.1
    mesh.current.rotation.x = THREE.MathUtils.lerp(mesh.current.rotation.x, mouse.current.y * 0.35, 0.05)
    mesh.current.position.x = THREE.MathUtils.lerp(mesh.current.position.x, mouse.current.x * 0.22, 0.05)
    // Orb centre sits ~1/3 down the hero (matches the reference), then drifts down on scroll.
    mesh.current.position.y = (desktop ? 0.68 : 0.88) - s * 2.5
    const scale = (desktop ? 1.0 : 0.62) * (1 - s * 0.3)
    mesh.current.scale.setScalar(scale)
  })

  return (
    <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.5}>
      <mesh ref={mesh}>
        <sphereGeometry args={[1, 128, 128]} />
        <shaderMaterial ref={mat} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} />
      </mesh>
    </Float>
  )
}

function Dust({ count = 400 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const a = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      a[i * 3] = (Math.random() - 0.5) * 16
      a[i * 3 + 1] = (Math.random() - 0.5) * 10
      a[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1
    }
    return a
  }, [count])
  useFrame((_, dt) => {
    ref.current.rotation.y += dt * 0.02
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.016} color="#ffd9c2" transparent opacity={0.35} sizeAttenuation depthWrite={false} />
    </points>
  )
}

export default function HeroScene({ scrollRef }) {
  return (
    <Canvas
      className="hero-canvas"
      dpr={[1, 2]}
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <PerformanceMonitor />
      <AdaptiveDpr pixelated={false} />
      <Blob scrollRef={scrollRef} />
      <Dust />
    </Canvas>
  )
}
