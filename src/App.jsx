import React, { useState } from 'react'
import { BrowserRouter as Router } from 'react-router-dom'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import EarthScene from './components/EarthScene'
import Mission from './components/Mission'
import CollisionControl from './components/CollisionControl'
import Statistics from './components/Statistics'
import Technology from './components/Technology'
import Team from './components/Team'
import Footer from './components/Footer'
import StarField from './components/StarField'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('home')

  return (
    <Router>
      <div className="app">
        <StarField />
        <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
        
        <main className="main-content">
          <section id="home">
            <Hero />
          </section>
          
          <section id="earth-scene">
            <EarthScene />
          </section>
          
          <section id="mission">
            <Mission />
          </section>
          
          <section id="collision">
            <CollisionControl />
          </section>
          
          <section id="statistics">
            <Statistics />
          </section>
          
          <section id="technology">
            <Technology />
          </section>
          
          <section id="team">
            <Team />
          </section>
        </main>
        
        <Footer />
      </div>
    </Router>
  )
}

export default App