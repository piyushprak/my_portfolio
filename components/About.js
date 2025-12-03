'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Code, Lightbulb, Rocket } from 'lucide-react'
import dynamic from 'next/dynamic'

const WebGLParticles = dynamic(() => import('./WebGLParticles'), { ssr: false })
const AnimatedPhoto = dynamic(() => import('./AnimatedPhoto'), { ssr: false })

const features = [
  {
    icon: Code,
    title: 'Clean Code',
    description: 'Writing maintainable and scalable code following best practices',
  },
  {
    icon: Lightbulb,
    title: 'Problem Solver',
    description: 'Quick learner with ability to adapt to new technologies efficiently',
  },
  {
    icon: Rocket,
    title: 'Real-World Focus',
    description: 'Building applications that solve actual problems and add value',
  },
]

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <WebGLParticles count={300} />
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-4xl sm:text-5xl font-bold mb-4"
          >
            About <span className="text-gradient">Me</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            animate={inView ? { width: '100px' } : {}}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="h-1 bg-gradient-to-r from-accent-primary to-accent-secondary mx-auto rounded-full"
          />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            <p className="text-gray-300 text-lg leading-relaxed">
              I'm a final-year <span className="text-accent-primary font-semibold">Electronics and Communication Engineering</span> student at{' '}
              <span className="text-accent-secondary font-semibold">Birla Institute of Technology, Mesra</span>, with a passion for building
              modern web applications using the MERN stack.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              My journey in software development has been driven by curiosity and a desire to create solutions that make a difference.
              I specialize in developing scalable web applications, writing clean and maintainable code, and solving complex problems.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Currently, I'm working as a <span className="text-accent-primary font-semibold">Software Developer Intern</span> at{' '}
              <span className="text-accent-secondary font-semibold">Diptech Technologies</span>, where I'm building responsive e-commerce
              platforms and honing my frontend development skills.
            </p>
          </motion.div>

          <div className="space-y-8">
            {/* Animated Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
              animate={inView ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
              transition={{ delay: 0.5, duration: 1, type: 'spring', stiffness: 100 }}
              className="h-[400px] relative mb-8"
            >
              <AnimatedPhoto />
            </motion.div>

            {/* Feature Cards */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-1 gap-6 mt-8"
            >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="glass-effect p-6 rounded-lg hover:glow-effect transition-all group"
                whileHover={{ scale: 1.05, x: 10 }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-accent-primary/20 rounded-lg group-hover:bg-accent-primary/30 transition-colors">
                    <feature.icon className="w-6 h-6 text-accent-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-white">{feature.title}</h3>
                    <p className="text-gray-400">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

