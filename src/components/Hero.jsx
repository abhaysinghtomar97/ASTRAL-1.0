import React from 'react'
import { motion } from 'framer-motion'
import { Satellite, Shield, Brain, Zap } from 'lucide-react'
import './Hero.css'

const Hero = () => {
  const features = [
    { icon: Shield, label: 'Collision Prevention', color: '#00F0FF' },
    { icon: Brain, label: 'ML Prediction', color: '#9D4EDD' },
    { icon: Zap, label: 'Real-time Tracking', color: '#FF006E' },
    { icon: Satellite, label: '100+ Satellites', color: '#00FF88' }
  ]

  return (
    <div className="hero">
      <div className="hero-content container">
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="badge-dot"></span>
          <span>Advanced Satellite Intelligence System</span>
        </motion.div>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          PREVENTING
          <br />
          <span className="text-gradient">ORBITAL COLLISIONS</span>
          <br />
          WITH AI
        </motion.h1>

        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          ASTRAL uses machine learning and real-time telemetry to predict and prevent
          satellite collisions, protecting valuable space assets from the Kessler Syndrome.
        </motion.p>

        <motion.div
          className="hero-features"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                className="feature-card"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="feature-icon" style={{ color: feature.color }}>
                  <Icon size={24} />
                </div>
                <span>{feature.label}</span>
              </motion.div>
            )
          })}
        </motion.div>

        <motion.div
          className="hero-cta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <motion.button
            className="btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore Dashboard
          </motion.button>
          <motion.button
            className="btn-secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View Documentation
          </motion.button>
        </motion.div>

        <motion.div
          className="hero-stats"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <div className="stat-item">
            <div className="stat-value">36,000+</div>
            <div className="stat-label">Tracked Objects</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-value">99.9%</div>
            <div className="stat-label">Accuracy Rate</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-value">24/7</div>
            <div className="stat-label">Monitoring</div>
          </div>
        </motion.div>
      </div>

      <div className="hero-gradient-orb orb-1"></div>
      <div className="hero-gradient-orb orb-2"></div>
      <div className="hero-gradient-orb orb-3"></div>
    </div>
  )
}

export default Hero