import React from 'react'
import { motion } from 'framer-motion'
import { Code, Brain, Database, Satellite, Cpu, Network } from 'lucide-react'
import './Technology.css'

const Technology = () => {
  const technologies = [
    {
      icon: Brain,
      title: 'Machine Learning',
      description: 'TensorFlow & PyTorch models trained on orbital behavior patterns',
      tools: ['TensorFlow', 'PyTorch', 'Scikit-learn']
    },
    {
      icon: Database,
      title: 'Data Sources',
      description: 'Real-time TLE data, CDM reports, and historical collision datasets',
      tools: ['Space-Track.org', 'TLE APIs', 'CDM']
    },
    {
      icon: Code,
      title: 'Backend APIs',
      description: 'Python-based prediction and analytics engine',
      tools: ['Flask', 'FastAPI', 'PostgreSQL']
    },
    {
      icon: Satellite,
      title: 'Orbital Mechanics',
      description: 'Advanced physics simulation and trajectory analysis',
      tools: ['Poliastro', 'Astropy', 'Skyfield']
    },
    {
      icon: Cpu,
      title: 'Real-time Processing',
      description: 'High-performance computing for instant collision detection',
      tools: ['Redis', 'Apache Kafka', 'WebSockets']
    },
    {
      icon: Network,
      title: 'Visualization',
      description: '3D orbital visualization and interactive dashboards',
      tools: ['Three.js', 'Cesium.js', 'React']
    }
  ]

  return (
    <div className="technology">
      <div className="technology-content container">
        <motion.div
          className="technology-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="technology-badge">TECHNOLOGY STACK</span>
          <h2 className="technology-title">
            Powered by
            <br />
            <span className="text-gradient">Cutting-Edge Tech</span>
          </h2>
          <p className="technology-subtitle">
            ASTRAL combines the latest in machine learning, orbital mechanics,
            and real-time data processing to protect space assets.
          </p>
        </motion.div>

        <div className="tech-grid">
          {technologies.map((tech, index) => {
            const Icon = tech.icon
            return (
              <motion.div
                key={index}
                className="tech-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <div className="tech-icon">
                  <Icon size={32} />
                </div>
                <h3>{tech.title}</h3>
                <p>{tech.description}</p>
                <div className="tech-tools">
                  {tech.tools.map((tool, i) => (
                    <span key={i} className="tool-tag">{tool}</span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Technology