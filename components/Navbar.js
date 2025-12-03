'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [lightningActive, setLightningActive] = useState(false)
  const [glowingItem, setGlowingItem] = useState(null)
  const [lightningPosition, setLightningPosition] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      // Reset
      setLightningActive(false)
      setGlowingItem(null)
      setLightningPosition(0)

      // Charge phase
      setTimeout(() => {
        setLightningActive(true)
        
        // Animate lightning position and glow each item
        const totalDuration = 2000 // 2 seconds total
        const itemDuration = totalDuration / navItems.length
        
        navItems.forEach((item, index) => {
          setTimeout(() => {
            // Calculate position based on item index
            const position = ((index + 1) / navItems.length) * 100
            setLightningPosition(position)
            setGlowingItem(item.name)
          }, index * itemDuration)
        })

        // Reset after animation completes
        setTimeout(() => {
          setLightningActive(false)
          setGlowingItem(null)
          setLightningPosition(0)
        }, totalDuration + 200)
      }, 100)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass-effect shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Lightning Saber Effect */}
        <div className="absolute left-0 top-0 bottom-0 w-full pointer-events-none overflow-hidden">
          {/* Charging Effect */}
          <motion.div
            className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-r from-accent-primary via-accent-secondary to-transparent"
            initial={{ width: 0, opacity: 0 }}
            animate={
              lightningActive
                ? {
                    width: ['0%', '100%'],
                    opacity: [0, 1, 1, 0],
                  }
                : { width: 0, opacity: 0 }
            }
            transition={{
              duration: 2,
              ease: 'easeInOut',
            }}
            style={{
              boxShadow: '0 0 30px #00d9ff, 0 0 60px #00d9ff, 0 0 90px #7c3aed',
              filter: 'blur(1px)',
            }}
          />
          
          {/* Lightning Saber Tip */}
          <motion.div
            className="absolute top-0 bottom-0 w-3 bg-gradient-to-r from-transparent via-accent-primary to-transparent"
            animate={
              lightningActive
                ? {
                    left: ['0%', '100%'],
                    opacity: [0, 1, 1, 0],
                  }
                : { left: '0%', opacity: 0 }
            }
            transition={{
              duration: 2,
              ease: 'easeInOut',
            }}
            style={{
              boxShadow: '0 0 40px #00d9ff, 0 0 80px #00d9ff, 0 0 120px #7c3aed',
              filter: 'blur(2px)',
            }}
          />
        </div>

        <div className="flex items-center justify-between h-16 relative z-10">
          {/* Empty space where Portfolio was */}
          <div className="w-24"></div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8 flex-1 justify-center">
            {navItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`text-sm font-medium transition-all duration-300 relative group ${
                  glowingItem === item.name
                    ? 'text-accent-primary'
                    : 'text-gray-300 hover:text-accent-primary'
                }`}
                initial={{ opacity: 0, y: -20 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  textShadow:
                    glowingItem === item.name
                      ? '0 0 15px #00d9ff, 0 0 30px #00d9ff, 0 0 45px #7c3aed'
                      : 'none',
                  scale: glowingItem === item.name ? 1.1 : 1,
                }}
                transition={{ delay: index * 0.1 }}
              >
                {item.name}
                <motion.span
                  className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-accent-primary to-accent-secondary"
                  animate={{
                    width: glowingItem === item.name ? '100%' : '0%',
                    opacity: glowingItem === item.name ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                />
                {/* Glow ring when lightning touches */}
                {glowingItem === item.name && (
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-accent-primary opacity-50"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    style={{
                      boxShadow: '0 0 20px #00d9ff, 0 0 40px #00d9ff',
                    }}
                  />
                )}
              </motion.a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-300 hover:text-accent-primary transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-effect border-t border-dark-border"
          >
            <div className="px-4 py-4 space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="block text-gray-300 hover:text-accent-primary transition-colors py-2"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
