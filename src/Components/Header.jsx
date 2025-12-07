import React, { useState, useEffect, useRef } from 'react'
import './Header.css'

const texts = [
  { text: "Master Your Typing Speed", color: "#3b82f6" },
  { text: "Practice Makes Perfect", color: "#22c55e" },
  { text: "Type Faster, Type Better", color: "#f59e0b" },
  { text: "Improve Your Skills", color: "#8b5cf6" },
  { text: "Challenge Yourself", color: "#ef4444" },
  { text: "Becoming a Typing Master", color: "#06b6d4" },
  { text: "Speed and Accuracy", color: "#f97316" },
  { text: "Level Up Your Skills", color: "#ec4899" }
]

const Header = ({ theme, toggleTheme }) => {
  const [displayText, setDisplayText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [currentColor, setCurrentColor] = useState('#3b82f6')
  const charIndexRef = useRef(0)
  const isDeletingRef = useRef(false)
  const timeoutRef = useRef(null)
  
  useEffect(() => {
    const currentTextObj = texts[currentIndex]
    const currentText = currentTextObj.text
    setCurrentColor(currentTextObj.color)
    
    const type = () => {
      if (!isDeletingRef.current && charIndexRef.current <= currentText.length) {
        // Typing forward
        setDisplayText(currentText.substring(0, charIndexRef.current))
        charIndexRef.current++
        timeoutRef.current = setTimeout(type, 80) // Typing speed
      } else if (isDeletingRef.current && charIndexRef.current >= 0) {
        // Deleting backward
        setDisplayText(currentText.substring(0, charIndexRef.current))
        charIndexRef.current--
        timeoutRef.current = setTimeout(type, 40) // Deleting speed (faster)
      } else if (charIndexRef.current === currentText.length) {
        // Finished typing, wait then start deleting
        isDeletingRef.current = true
        timeoutRef.current = setTimeout(type, 1500) // Wait before deleting
      } else if (isDeletingRef.current && charIndexRef.current === 0) {
        // Finished deleting, move to next text
        isDeletingRef.current = false
        setCurrentIndex((prev) => (prev + 1) % texts.length)
        charIndexRef.current = 0
        timeoutRef.current = setTimeout(type, 300) // Brief pause before next text
      }
    }

    // Start typing
    charIndexRef.current = 0
    isDeletingRef.current = false
    type()

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [currentIndex])

  return (
    <div className='header-main'>
      <div className="header-content">
        <h1 className="header-title">Advanced Typing Speed Test</h1>
        <div className="typing-effect-container">
          <span 
            className="typing-effect-text" 
            style={{ color: currentColor }}
          >
            {displayText}
          </span>
          <span 
            className="typing-cursor" 
            style={{ color: currentColor }}
          >
            |
          </span>
        </div>
      </div>
      <div className="theme-toggle">
        <label className="switch">
          <input type="checkbox" onChange={toggleTheme} checked={theme === 'dark'} />
          <span className="slider round"></span>
        </label>
        <span className="theme-label">{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
      </div>
    </div>
  )
}

export default Header
