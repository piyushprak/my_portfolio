'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function Typewriter({ texts, speed = 100 }) {
  const [displayText, setDisplayText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [currentTextIndex, setCurrentTextIndex] = useState(0)

  useEffect(() => {
    const currentText = texts[currentTextIndex] || ''
    
    let timeout
    
    if (!isDeleting && displayText === currentText) {
      // Pause before deleting
      timeout = setTimeout(() => {
        setIsDeleting(true)
      }, 2000)
    } else if (isDeleting && displayText === '') {
      // Move to next text
      setIsDeleting(false)
      setCurrentTextIndex((prev) => (prev + 1) % texts.length)
      setCurrentIndex(0)
    } else {
      timeout = setTimeout(() => {
        if (isDeleting) {
          setDisplayText(currentText.substring(0, Math.max(0, currentIndex - 1)))
          setCurrentIndex((prev) => Math.max(0, prev - 1))
        } else {
          setDisplayText(currentText.substring(0, Math.min(currentText.length, currentIndex + 1)))
          setCurrentIndex((prev) => Math.min(currentText.length, prev + 1))
        }
      }, isDeleting ? speed / 2 : speed)
    }

    return () => {
      if (timeout) clearTimeout(timeout)
    }
  }, [displayText, currentIndex, isDeleting, currentTextIndex, texts, speed])

  return (
    <span className="inline-block">
      {displayText}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.8, repeat: Infinity }}
        className="inline-block w-0.5 h-6 bg-accent-primary ml-1 align-middle"
      />
    </span>
  )
}

