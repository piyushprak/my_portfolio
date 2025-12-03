'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Phone, ExternalLink } from 'lucide-react'
import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import Typewriter from './Typewriter'

const WebGLScene = dynamic(() => import('./WebGLScene'), { ssr: false })
const AnimatedPhoto = dynamic(() => import('./AnimatedPhoto'), { ssr: false })

const socialLinks = [
  { icon: Github, href: 'https://github.com/piyushprak', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/piyush-prakhar169/', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:piyushprakhar381@gmail.com', label: 'Email' },
  { icon: Phone, href: 'tel:+918252962568', label: 'Phone' },
]

const techStack = ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Next.js']

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden section-padding">
      {/* WebGL Background */}
      <WebGLScene />
      
      {/* Animated Background Overlay */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/5 via-transparent to-accent-secondary/5" />
        <motion.div
          className="absolute w-96 h-96 bg-accent-primary/10 rounded-full blur-3xl"
          animate={{
            x: mousePosition.x / 10,
            y: mousePosition.y / 10,
          }}
          transition={{ type: 'spring', stiffness: 50, damping: 20 }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <div className="text-center lg:text-left">
          {/* Greeting */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4"
          >
            <span className="text-accent-primary font-mono text-sm sm:text-base">
              Hi, my name is
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-8"
          >
            <span className="text-gradient">Piyush Prakhar</span>
          </motion.h1>

          {/* Title with Typewriter Effect */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-2xl sm:text-3xl md:text-4xl text-gray-300 mb-8"
          >
            <Typewriter texts={['Software Developer', 'ECE Student']} speed={150} />
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-gray-400 max-w-2xl mx-auto lg:mx-0 mb-12 text-lg"
          >
            Final-year Electronics and Communication Engineering student with expertise in MERN stack development.
            Focused on building scalable web applications and solving real-world problems.
          </motion.p>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex justify-center lg:justify-start items-center gap-6 mb-12"
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-effect p-3 rounded-full hover:glow-effect transition-all group"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <social.icon className="w-5 h-5 text-gray-300 group-hover:text-accent-primary transition-colors" />
              </motion.a>
            ))}
          </motion.div>

          {/* Tech Stack */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-wrap justify-center lg:justify-start gap-4"
          >
            {techStack.map((tech, index) => (
              <motion.span
                key={tech}
                className="glass-effect px-4 py-2 rounded-full text-sm text-gray-300"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + index * 0.1, type: 'spring' }}
                whileHover={{ scale: 1.1 }}
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>

          </div>

          {/* Right Side - Animated Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.6, type: 'spring', stiffness: 100 }}
            className="hidden lg:block h-[500px] relative"
          >
            <AnimatedPhoto />
          </motion.div>

          {/* Mobile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="lg:hidden mt-8 h-[350px] relative mx-auto max-w-sm"
          >
            <AnimatedPhoto />
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-3 bg-accent-primary rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

