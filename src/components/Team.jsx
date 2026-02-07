import React from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail } from 'lucide-react'
import './Team.css'

const Team = () => {
  const teamMembers = [
    {
      name: 'Pradumna Singh Sachan',
      role: 'Project Lead & ML Engineer',
      email: 'pradumnasachan960@gmail.com',
      phone: '+91 9936164316'
    },
    {
      name: 'Aryan',
      role: 'Full Stack Developer',
      email: 'aryanaryan13115@gmail.com',
      phone: '+91 8009171777'
    },
    {
      name: 'Rajat Singh',
      role: 'Backend Developer',
      email: 'rajat@astral.com',
      phone: '+91 XXXXXXXXXX'
    },
    {
      name: 'Abhay Singh',
      role: 'Data Scientist',
      email: 'abhay@astral.com',
      phone: '+91 XXXXXXXXXX'
    },
    {
      name: 'Suryansh Tiwari',
      role: 'Frontend Developer',
      email: 'suryansh@astral.com',
      phone: '+91 XXXXXXXXXX'
    }
  ]

  return (
    <div className="team">
      <div className="team-content container">
        <motion.div
          className="team-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="team-badge">MEET THE TEAM</span>
          <h2 className="team-title">
            Built by
            <br />
            <span className="text-gradient">Space Enthusiasts</span>
          </h2>
          <p className="team-subtitle">
            A passionate team dedicated to making space safer for future generations
          </p>
        </motion.div>

        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              className="team-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="member-avatar">
                <div className="avatar-placeholder">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
              </div>
              <h3>{member.name}</h3>
              <p className="member-role">{member.role}</p>
              <div className="member-contact">
                <a href={`mailto:${member.email}`} className="contact-link">
                  <Mail size={16} />
                  {member.email}
                </a>
              </div>
              <div className="member-socials">
                <button className="social-btn"><Github size={18} /></button>
                <button className="social-btn"><Linkedin size={18} /></button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Team