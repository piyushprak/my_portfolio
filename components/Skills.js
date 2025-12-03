'use client'

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import Image from 'next/image'

const WebGLParticles = dynamic(() => import('./WebGLParticles'), { ssr: false })

// Tech stack with real logo URLs
const techStack = [
  { 
    name: 'HTML5', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
    docs: 'https://developer.mozilla.org/en-US/docs/Web/HTML' 
  },
  { 
    name: 'CSS3', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
    docs: 'https://developer.mozilla.org/en-US/docs/Web/CSS' 
  },
  { 
    name: 'JavaScript', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    docs: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' 
  },
  { 
    name: 'React', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    docs: 'https://react.dev' 
  },
  { 
    name: 'Next.js', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
    docs: 'https://nextjs.org/docs' 
  },
  { 
    name: 'Node.js', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
    docs: 'https://nodejs.org/docs' 
  },
  { 
    name: 'Express', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
    docs: 'https://expressjs.com' 
  },
  { 
    name: 'MongoDB', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
    docs: 'https://docs.mongodb.com' 
  },
  { 
    name: 'MySQL', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
    docs: 'https://dev.mysql.com/doc' 
  },
  { 
    name: 'Tailwind CSS', 
    logo: '/tailwind.svg',
    docs: 'https://tailwindcss.com/docs' 
  },
  { 
    name: 'Git', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
    docs: 'https://git-scm.com/doc' 
  },
  { 
    name: 'GitHub', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
    docs: 'https://docs.github.com' 
  },
  { 
    name: 'Vercel', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg',
    docs: 'https://vercel.com/docs' 
  },
  { 
    name: 'AWS', 
    logo: '/icons8-aws-logo.svg',
    docs: 'https://docs.aws.amazon.com' 
  },
]

function SkillCard({ skill, index, inView }) {
  const ref = useRef(null)
  const [isHovered, setIsHovered] = useState(false)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 500, damping: 100 })
  const mouseYSpring = useSpring(y, { stiffness: 500, damping: 100 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['12deg', '-12deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-12deg', '12deg'])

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

  const handleClick = () => {
    if (skill.docs) {
      window.open(skill.docs, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      initial={{ opacity: 0, scale: 0 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{
        delay: index * 0.03,
        type: 'spring',
        stiffness: 200,
        damping: 20,
      }}
      className="relative cursor-pointer"
      style={{ perspective: '1000px' }}
    >
      <motion.div
        className="glass-effect rounded-full p-4 w-20 h-20 flex items-center justify-center hover:glow-effect transition-all relative overflow-hidden group"
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        animate={{
          scale: isHovered ? 1.15 : 1,
          y: [0, -10, 0],
          z: isHovered ? 30 : 0,
        }}
        transition={{
          y: {
            duration: 3,
            repeat: Infinity,
            delay: index * 0.2,
            ease: 'easeInOut',
          },
          scale: { type: 'spring', stiffness: 300, damping: 30 },
        }}
      >
        {/* Glow Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-accent-primary/30 to-accent-secondary/30 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300 rounded-full"
          animate={{
            scale: isHovered ? 1.5 : 1,
          }}
        />

        {/* Logo */}
        <div className="relative z-10 w-12 h-12 flex items-center justify-center">
          <img
            src={skill.logo}
            alt={skill.name}
            className="w-full h-full object-contain transition-all duration-300 group-hover:scale-110"
            onError={(e) => {
              e.target.style.display = 'none'
            }}
          />
        </div>

        {/* Tooltip */}
        <motion.div
          className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20"
          initial={{ y: 10 }}
          animate={{ y: isHovered ? 0 : 10 }}
        >
          <div className="bg-dark-card text-white text-xs px-3 py-1 rounded-lg whitespace-nowrap border border-dark-border">
            {skill.name}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <WebGLParticles count={300} />
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-4xl sm:text-5xl font-bold mb-4"
          >
            Technical <span className="text-gradient">Skills</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            animate={inView ? { width: '100px' } : {}}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="h-1 bg-gradient-to-r from-accent-primary to-accent-secondary mx-auto rounded-full"
          />
        </motion.div>

        {/* Compact Skills Grid */}
        <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
          {techStack.map((skill, index) => (
            <SkillCard
              key={skill.name}
              skill={skill}
              index={index}
              inView={inView}
            />
          ))}
        </div>

      </div>
    </section>
  )
}
