import React, { useState, useEffect } from 'react'
import { Satellite, Target, BarChart3, Code, Users } from 'lucide-react'
import { motion } from 'framer-motion'
import './Navigation.css'

const Navigation = ({ activeSection, setActiveSection }) => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { id: 'home', label: 'Home', icon: Satellite },
    { id: 'mission', label: 'Mission', icon: Target },
    { id: 'collision', label: 'Collision Control', icon: Target },
    { id: 'statistics', label: 'Statistics', icon: BarChart3 },
    { id: 'technology', label: 'Technology', icon: Code },
    { id: 'team', label: 'Team', icon: Users }
  ]

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setActiveSection(sectionId)
    }
  }

  return (
    <motion.nav 
      className={`navigation ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="nav-container">
        <motion.div 
          className="nav-logo"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Satellite className="logo-icon" />
          <span className="logo-text">ASTRAL</span>
        </motion.div>

        <ul className="nav-menu">
          {navItems.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <button
                  className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
                  onClick={() => scrollToSection(item.id)}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </button>
              </motion.li>
            )
          })}
        </ul>

        <motion.button
          className="nav-cta"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Live Dashboard
        </motion.button>
      </div>
    </motion.nav>
  )
}

export default Navigation