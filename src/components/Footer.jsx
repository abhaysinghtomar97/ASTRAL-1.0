import React from 'react'
import { Satellite, Github, Linkedin, Mail, ExternalLink } from 'lucide-react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <Satellite size={32} />
              <span>ASTRAL</span>
            </div>
            <p>
              Advanced Satellite Collision Prediction & Avoidance System.
              Protecting space assets with AI-powered intelligence.
            </p>
            <div className="footer-socials">
              <button className="social-link"><Github size={20} /></button>
              <button className="social-link"><Linkedin size={20} /></button>
              <button className="social-link"><Mail size={20} /></button>
            </div>
          </div>

          <div className="footer-links">
            <h4>Product</h4>
            <a href="#mission">Mission</a>
            <a href="#collision">Collision Control</a>
            <a href="#statistics">Statistics</a>
            <a href="#technology">Technology</a>
          </div>

          <div className="footer-links">
            <h4>Resources</h4>
            <a href="#">Documentation</a>
            <a href="#">API Reference</a>
            <a href="#">GitHub</a>
            <a href="#">Research Paper</a>
          </div>

          <div className="footer-links">
            <h4>Contact</h4>
            <a href="mailto:pradumnasachan960@gmail.com">Email Support</a>
            <a href="#">Report Issue</a>
            <a href="#">Request Demo</a>
            <a href="#">Partnerships</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 ASTRAL Team. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <span>•</span>
            <a href="#">Terms of Service</a>
            <span>•</span>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
      
      <div className="footer-gradient"></div>
    </footer>
  )
}

export default Footer