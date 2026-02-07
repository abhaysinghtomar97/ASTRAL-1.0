import React from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'
import './Statistics.css'

const Statistics = () => {
    const collisionData = [
        { year: '2019', collisions: 8 },
        { year: '2020', collisions: 12 },
        { year: '2021', collisions: 18 },
        { year: '2022', collisions: 25 },
        { year: '2023', collisions: 32 },
        { year: '2024', collisions: 41 }
    ]

    const accuracyData = [
        { month: 'Jan', accuracy: 96.5 },
        { month: 'Feb', accuracy: 97.2 },
        { month: 'Mar', accuracy: 98.1 },
        { month: 'Apr', accuracy: 98.7 },
        { month: 'May', accuracy: 99.3 },
        { month: 'Jun', accuracy: 99.9 }
    ]

    return (
        <div className="statistics">
            <div className="statistics-content container">
                <motion.div
                    className="statistics-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <span className="statistics-badge">PERFORMANCE METRICS</span>
                    <h2 className="statistics-title">
                        Data-Driven
                        <br />
                        <span className="text-gradient">Intelligence</span>
                    </h2>
                </motion.div>

                <div className="charts-grid">
                    <motion.div
                        className="chart-card"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h3>Collision Events by Year</h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={collisionData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                                <XAxis dataKey="year" stroke="#B8C1EC" />
                                <YAxis stroke="#B8C1EC" />
                                <Tooltip
                                    contentStyle={{
                                        background: 'rgba(10, 11, 22, 0.95)',
                                        border: '1px solid rgba(0, 217, 255, 0.3)',
                                        borderRadius: '10px'
                                    }}
                                />
                                <Bar dataKey="collisions" fill="url(#colorGradient)" radius={[8, 8, 0, 0]} />
                                <defs>
                                    <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#00D9FF" />
                                        <stop offset="100%" stopColor="#7B2CBF" />
                                    </linearGradient>
                                </defs>
                            </BarChart>
                        </ResponsiveContainer>
                    </motion.div>

                    <motion.div
                        className="chart-card"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h3>ML Prediction Accuracy</h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={accuracyData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                                <XAxis dataKey="month" stroke="#B8C1EC" />
                                <YAxis stroke="#B8C1EC" domain={[95, 100]} />
                                <Tooltip
                                    contentStyle={{
                                        background: 'rgba(10, 11, 22, 0.95)',
                                        border: '1px solid rgba(157, 78, 221, 0.3)',
                                        borderRadius: '10px'
                                    }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="accuracy"
                                    stroke="#9D4EDD"
                                    strokeWidth={3}
                                    dot={{ fill: '#9D4EDD', r: 5 }}
                                    activeDot={{ r: 8 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}

export default Statistics

