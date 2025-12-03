'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function ParticleField({ count = 1500 }) {
  const mesh = useRef()
  const light = useRef()

  const particles = useMemo(() => {
    const temp = []
    for (let i = 0; i < count; i++) {
      const time = Math.random() * 100
      const factor = 20 + Math.random() * 100
      const speed = 0.01 + Math.random() / 200
      const x = Math.random() * 2000 - 1000
      const y = Math.random() * 2000 - 1000
      const z = Math.random() * 2000 - 1000

      temp.push({ time, factor, speed, x, y, z })
    }
    return temp
  }, [count])

  const dummy = useMemo(() => new THREE.Object3D(), [])

  useFrame((state) => {
    particles.forEach((particle, i) => {
      let { factor, speed, x, y, z } = particle
      const t = (particle.time += speed)

      dummy.position.set(
        x + Math.cos((t / 10) * factor) + (Math.sin(t * factor) * factor) / 10,
        y + Math.sin((t / 10) * factor) + (Math.cos(t * factor) * factor) / 10,
        z + Math.cos((t / 10) * factor) + (Math.sin(t * factor) * factor) / 10
      )

      const s = Math.cos(t) * 0.3 + 0.7
      dummy.scale.set(s, s, s)
      dummy.rotation.set(s * 5, s * 5, s * 5)
      dummy.updateMatrix()

      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true

    if (light.current) {
      light.current.position.x = state.mouse.x * 1000
      light.current.position.y = state.mouse.y * 1000
    }
  })

  return (
    <>
      <pointLight ref={light} distance={1000} intensity={0.4} color="#00d9ff" />
      <instancedMesh ref={mesh} args={[null, null, count]}>
        <dodecahedronGeometry args={[1.5, 0]} />
        <meshPhongMaterial 
          color="#00d9ff" 
          emissive="#00d9ff"
          emissiveIntensity={0.2}
          transparent
          opacity={0.6}
        />
      </instancedMesh>
    </>
  )
}

export function AnimatedGrid() {
  const gridRef = useRef()

  useFrame(({ clock }) => {
    if (gridRef.current) {
      gridRef.current.rotation.x = Math.sin(clock.elapsedTime * 0.1) * 0.1
      gridRef.current.rotation.z = Math.cos(clock.elapsedTime * 0.1) * 0.1
    }
  })

  return (
    <gridHelper
      ref={gridRef}
      args={[1000, 50, '#00d9ff', '#7c3aed']}
      position={[0, -200, 0]}
    />
  )
}

