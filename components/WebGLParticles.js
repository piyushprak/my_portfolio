'use client'

import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function FloatingParticles({ count = 500 }) {
  const mesh = useRef()
  const light = useRef()

  const particles = useMemo(() => {
    const temp = []
    for (let i = 0; i < count; i++) {
      const time = Math.random() * 100
      const factor = 20 + Math.random() * 100
      const speed = 0.01 + Math.random() / 200
      const x = Math.random() * 1000 - 500
      const y = Math.random() * 1000 - 500
      const z = Math.random() * 1000 - 500

      temp.push({ time, factor, speed, x, y, z })
    }
    return temp
  }, [count])

  const dummy = useMemo(() => new THREE.Object3D(), [])

  useFrame(() => {
    particles.forEach((particle, i) => {
      let { factor, speed, x, y, z } = particle
      const t = (particle.time += speed)

      dummy.position.set(
        x + Math.cos((t / 10) * factor) + (Math.sin(t * factor) * factor) / 10,
        y + Math.sin((t / 10) * factor) + (Math.cos(t * factor) * factor) / 10,
        z + Math.cos((t / 10) * factor) + (Math.sin(t * factor) * factor) / 10
      )

      const s = Math.cos(t) * 0.2 + 0.5
      dummy.scale.set(s, s, s)
      dummy.updateMatrix()

      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <>
      <pointLight ref={light} distance={500} intensity={0.3} color="#00d9ff" />
      <instancedMesh ref={mesh} args={[null, null, count]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshPhongMaterial 
          color="#00d9ff" 
          emissive="#00d9ff"
          emissiveIntensity={0.1}
          transparent
          opacity={0.4}
        />
      </instancedMesh>
    </>
  )
}

export default function WebGLParticles({ count = 500, className = '' }) {
  return (
    <div className={`absolute inset-0 -z-10 ${className}`}>
      <Canvas
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 2]}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.3} />
        <Suspense fallback={null}>
          <FloatingParticles count={count} />
        </Suspense>
      </Canvas>
    </div>
  )
}

