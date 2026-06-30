"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { useRef, useMemo } from "react"
import * as THREE from "three"

function FloatingParticles() {
  const particlesRef = useRef<THREE.Points>(null)
  const count = 60

  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30
      positions[i * 3 + 2] = (Math.random() - 0.5) * 15
    }
    return positions
  }, [])

  useFrame((state) => {
    if (!particlesRef.current) return
    const time = state.clock.getElapsedTime()
    particlesRef.current.rotation.y = time * 0.015
    particlesRef.current.rotation.x = Math.sin(time * 0.04) * 0.04
    const pos = particlesRef.current.geometry.attributes.position.array as Float32Array
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] += Math.sin(time * 0.5 + i) * 0.0004
    }
    particlesRef.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={particles} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#a855f7"
        transparent
        opacity={0.35}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function RingOrnaments() {
  const group = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!group.current) return
    const time = state.clock.getElapsedTime()
    group.current.rotation.z = time * 0.025
    group.current.rotation.y = time * 0.015
  })

  return (
    <group ref={group}>
      {/* Piercing rings as ornaments */}
      <mesh position={[-5, 3, -3]}>
        <torusGeometry args={[0.4, 0.025, 8, 40]} />
        <meshStandardMaterial color="#a855f7" metalness={0.9} roughness={0.1} transparent opacity={0.3} />
      </mesh>
      <mesh position={[4, -2, -2]} rotation={[0.5, 0, 0]}>
        <torusGeometry args={[0.3, 0.018, 8, 40]} />
        <meshStandardMaterial color="#d946ef" metalness={0.9} roughness={0.1} transparent opacity={0.25} />
      </mesh>
      <mesh position={[6, 4, -4]} rotation={[0, 0.8, 0]}>
        <torusGeometry args={[0.5, 0.02, 8, 40]} />
        <meshStandardMaterial color="#c084fc" metalness={0.85} roughness={0.15} transparent opacity={0.2} />
      </mesh>
      <mesh position={[-3, -4, -3]} rotation={[1, 0, 0]}>
        <torusGeometry args={[0.25, 0.015, 8, 32]} />
        <meshStandardMaterial color="#a855f7" metalness={0.9} roughness={0.1} transparent opacity={0.2} />
      </mesh>
    </group>
  )
}

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 12], fov: 45 }} style={{ background: "transparent" }}>
        <ambientLight intensity={0.15} />
        <pointLight position={[10, 10, 10]} intensity={0.4} color="#a855f7" />
        <pointLight position={[-10, -10, -5]} intensity={0.2} color="#d946ef" />
        <FloatingParticles />
        <RingOrnaments />
      </Canvas>
    </div>
  )
}
