import React from 'react'
import { motion } from 'framer-motion'
import { Shield, AlertTriangle, Activity, Zap, Target, TrendingUp } from 'lucide-react'
import './Mission.css'

const Mission = () => {
  const problems = [
    {
      icon: AlertTriangle,
      title: '36,000+ Tracked Objects',
      description: 'Space is becoming increasingly crowded with satellites and debris, creating collision risks'
    },
    {
      icon: Zap,
      title: 'Kessler Syndrome Risk',
      description: 'A single collision can trigger a cascade effect, making orbital space unusable'
    },
    {
      icon: Activity,
      title: 'Manual Monitoring Unreliable',
      description: 'With emerging private space companies, human monitoring is no longer scalable'
    }
  ]

  const solutions = [
    {
      icon: Shield,
      title: 'AI-Powered Prediction',
      description: 'Machine learning models predict collision probability with 99.9% accuracy',
      color: '#00F0FF'
    },
    {
      icon: Target,
      title: 'Real-time Tracking',
      description: 'Continuous monitoring of 100+ satellites using TLE data and orbital mechanics',
      color: '#9D4EDD'
    },
    {
      icon: TrendingUp,
      title: 'Avoidance Maneuvers',
      description: 'Automated recommendations for emergency collision avoidance protocols',
      color: '#FF006E'
    }
  ]

  return (
    <div className="mission">
      <div className="mission-content container">
        <motion.div
          className="mission-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="mission-badge">OUR MISSION</span>
          <h2 className="mission-title">
            Protecting Space Assets from
            <br />
            <span className="text-gradient">Catastrophic Collisions</span>
          </h2>
          <p className="mission-subtitle">
            ASTRAL uses advanced machine learning and real-time telemetry to prevent
            the Kessler Syndrome and safeguard valuable satellites.
          </p>
        </motion.div>

        <div className="mission-sections">
          {/* The Problem */}
          <motion.div
            className="problem-section"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="section-title">
              <AlertTriangle className="title-icon" />
              The Problem
            </h3>
            <div className="cards-grid">
              {problems.map((problem, index) => {
                const Icon = problem.icon
                return (
                  <motion.div
                    key={index}
                    className="problem-card"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    whileHover={{ y: -5 }}
                  >
                    <div className="card-icon danger">
                      <Icon size={24} />
                    </div>
                    <h4>{problem.title}</h4>
                    <p>{problem.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Our Solution */}
          <motion.div
            className="solution-section"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="section-title">
              <Shield className="title-icon" />
              Our Solution
            </h3>
            <div className="cards-grid">
              {solutions.map((solution, index) => {
                const Icon = solution.icon
                return (
                  <motion.div
                    key={index}
                    className="solution-card"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    whileHover={{ y: -5 }}
                  >
                    <div className="card-icon success" style={{ color: solution.color }}>
                      <Icon size={24} />
                    </div>
                    <h4>{solution.title}</h4>
                    <p>{solution.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>

        {/* Kessler Syndrome Info */}
        <motion.div
          className="kessler-info"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="kessler-content">
            <h3>What is Kessler Syndrome?</h3>
            <p>
              Kessler Syndrome is a scenario where the density of objects in Earth's orbit becomes
              so high that collisions create a cascade effect, generating more debris and making
              orbital space unusable for generations.
            </p>
            <div className="kessler-events">
              <div className="event-item">
                <span className="event-year">2007</span>
                <span className="event-desc">Chinese ASAT test increased debris by 25%</span>
              </div>
              <div className="event-item">
                <span className="event-year">2009</span>
                <span className="event-desc">Iridium 33 & Cosmos 2251 collision</span>
              </div>
              <div className="event-item">
                <span className="event-year">2021</span>
                <span className="event-desc">Russian ASAT test created 1,500+ pieces</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Mission