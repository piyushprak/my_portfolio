'use client'

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import Image from 'next/image'

export default function AnimatedPhoto() {
  const ref = useRef(null)
  const [isHovered, setIsHovered] = useState(false)
  const [imageError, setImageError] = useState(false)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 500, damping: 100 })
  const mouseYSpring = useSpring(y, { stiffness: 500, damping: 100 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['17.5deg', '-17.5deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-17.5deg', '17.5deg'])

  const handleMouseMove = (e) => {
    if (!ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
    setIsHovered(false)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-full perspective-1000"
      style={{ perspective: '1000px' }}
    >
      {/* Glow Effect */}
      <motion.div
        className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent-primary/20 via-accent-secondary/20 to-accent-primary/20 blur-2xl"
        animate={{
          scale: isHovered ? 1.1 : 1,
          opacity: isHovered ? 0.8 : 0.4,
        }}
        transition={{ duration: 0.3 }}
      />

      {/* 3D Frame */}
      <motion.div
        className="relative rounded-2xl overflow-hidden glass-effect border-2 border-accent-primary/30"
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        animate={{
          scale: isHovered ? 1.05 : 1,
          z: isHovered ? 50 : 0,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        {/* Inner Glow Border */}
        <div className="absolute inset-0 rounded-2xl border-2 border-accent-primary/20 pointer-events-none" />
        
        {/* Photo Container */}
        <div className="relative w-full h-full aspect-square overflow-hidden">
          <motion.div
            className="relative w-full h-full"
            animate={{
              scale: isHovered ? 1.1 : 1,
            }}
            transition={{ duration: 0.3 }}
          >
            {!imageError ? (
              <Image
                src="/photo.jpg"
                alt="Piyush Prakhar"
                fill
                className="object-cover"
                priority
                onError={() => setImageError(true)}
                style={{
                  transform: 'translateZ(50px)',
                }}
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center text-4xl font-bold text-white">
                    PP
                  </div>
                  <p className="text-gray-400 text-sm">Add your photo as /public/photo.jpg</p>
                </div>
              </div>
            )}
            
            {/* Overlay Gradient */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-dark-bg/60 via-transparent to-transparent"
              animate={{
                opacity: isHovered ? 0.3 : 0.5,
              }}
            />
          </motion.div>
        </div>

        {/* 3D Corner Accents */}
        <motion.div
          className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-accent-primary/50 rounded-tl-2xl"
          style={{
            transform: 'translateZ(30px)',
          }}
          animate={{
            opacity: isHovered ? 1 : 0.5,
          }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-accent-secondary/50 rounded-br-2xl"
          style={{
            transform: 'translateZ(30px)',
          }}
          animate={{
            opacity: isHovered ? 1 : 0.5,
          }}
        />
      </motion.div>

      {/* Floating Particles Around Photo */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-accent-primary rounded-full"
          style={{
            left: `${20 + i * 15}%`,
            top: `${10 + (i % 3) * 30}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.8, 0.3],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 2 + i * 0.3,
            repeat: Infinity,
            delay: i * 0.2,
          }}
        />
      ))}
    </motion.div>
  )
}

