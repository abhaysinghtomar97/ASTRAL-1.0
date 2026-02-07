import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, Activity, CheckCircle, XCircle } from 'lucide-react'
import './CollisionControl.css'

const CollisionControl = () => {
  const [collisionData, setCollisionData] = useState([])
  const [stats, setStats] = useState({
    total: 0,
    critical: 0,
    high: 0,
    resolved: 0
  })

  useEffect(() => {
    // Simulate collision data
    const mockData = [
      {
        id: 1,
        sat1: 'STARLINK-3100',
        sat2: 'COSMOS-2251-DEB',
        probability: 100,
        timeToCollision: '-17.2 days',
        status: 'critical',
        maneuver: 'Emergency Impulse - 10.0 m/s'
      },
      {
        id: 2,
        sat1: 'GPS-III-8',
        sat2: 'COSMOS-2550',
        probability: 75.3,
        timeToCollision: '3.1 days',
        status: 'high',
        maneuver: 'Altitude Adjust - 2.5 m/s'
      },
      {
        id: 3,
        sat1: 'ISS-ZARYA',
        sat2: 'SPACE-DEB-04567',
        probability: 32.1,
        timeToCollision: '1.5 days',
        status: 'medium',
        maneuver: 'Monitor Only'
      }
    ]

    setCollisionData(mockData)
    setStats({
      total: mockData.length,
      critical: mockData.filter(d => d.status === 'critical').length,
      high: mockData.filter(d => d.status === 'high').length,
      resolved: 12
    })
  }, [])

  const getStatusColor = (status) => {
    switch (status) {
      case 'critical': return '#FF004D'
      case 'high': return '#FF9E00'
      case 'medium': return '#FFBE0B'
      default: return '#00FF88'
    }
  }

  return (
    <div className="collision-control">
      <div className="collision-content container">
        <motion.div
          className="collision-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="collision-badge">LIVE MONITORING</span>
          <h2 className="collision-title">
            Collision Risk
            <br />
            <span className="text-gradient">Control Panel</span>
          </h2>
          <p className="collision-subtitle">
            Real-time collision risk assessment for 100 active satellites with
            ML-driven predictions and probability scores.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <motion.div
            className="stat-card"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
          >
            <Activity className="stat-icon" style={{ color: '#00F0FF' }} />
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Active Collisions</div>
          </motion.div>

          <motion.div
            className="stat-card critical"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 1.05 }}
          >
            <AlertTriangle className="stat-icon" />
            <div className="stat-value">{stats.critical}</div>
            <div className="stat-label">Critical (100%)</div>
          </motion.div>

          <motion.div
            className="stat-card high"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            <XCircle className="stat-icon" />
            <div className="stat-value">{stats.high}</div>
            <div className="stat-label">High Risk ( &gt; 50%) </div>
          </motion.div>

          <motion.div
            className="stat-card resolved"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.05 }}
          >
            <CheckCircle className="stat-icon" />
            <div className="stat-value">{stats.resolved}</div>
            <div className="stat-label">Resolved Today</div>
          </motion.div>
        </div>

        {/* Collision Pairs */}
        <div className="collision-pairs">
          <h3 className="pairs-title">Active Collision Pairs</h3>
          <div className="pairs-grid">
            {collisionData.map((collision, index) => (
              <motion.div
                key={collision.id}
                className="collision-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                style={{ borderLeftColor: getStatusColor(collision.status) }}
              >
                <div className="collision-card-header">
                  <div className="collision-id">COLLISION #{collision.id}</div>
                  <div
                    className="probability-badge"
                    style={{ background: getStatusColor(collision.status) }}
                  >
                    {collision.probability}%
                  </div>
                </div>

                <div className="satellite-pair">
                  {collision.sat1} <span className="vs">vs</span> {collision.sat2}
                </div>

                <div className="collision-details">
                  <div className="detail-row">
                    <span className="detail-label">Time to Collision:</span>
                    <span className="detail-value">{collision.timeToCollision}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Recommended Maneuver:</span>
                    <span className="detail-value">{collision.maneuver}</span>
                  </div>
                </div>

                <button className="execute-btn">
                  Execute Maneuver
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CollisionControl