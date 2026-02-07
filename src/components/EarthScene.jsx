import React, { useRef, useState, Suspense } from 'react'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { OrbitControls, Stars, Sphere, useTexture } from '@react-three/drei'
import { motion } from 'framer-motion'
import * as THREE from 'three'
import './EarthScene.css'


function Earth() {
  const earthRef = useRef()
  const cloudsRef = useRef()
  
  
  const [colorMap, normalMap, specularMap, cloudsMap] = useTexture([
    'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_atmos_2048.jpg',
    'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_normal_2048.jpg',
    'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_specular_2048.jpg',
    'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_clouds_1024.png'
  ])

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime()
    if (earthRef.current) {
      earthRef.current.rotation.y = elapsed * 0.05
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y = elapsed * 0.06
    }
  })

  return (
    <group>
      {/* Earth */}
      <Sphere ref={earthRef} args={[2, 64, 64]}>
        <meshPhongMaterial
          map={colorMap}
          normalMap={normalMap}
          specularMap={specularMap}
          shininess={10}
        />
      </Sphere>

      {/* Clouds */}
      <Sphere ref={cloudsRef} args={[2.01, 64, 64]}>
        <meshPhongMaterial
          map={cloudsMap}
          transparent
          opacity={0.4}
          depthWrite={false}
        />
      </Sphere>

      {/* Atmosphere Glow */}
      <Sphere args={[2.3, 64, 64]}>
        <meshBasicMaterial
          color="#00D9FF"
          transparent
          opacity={0.1}
          side={THREE.BackSide}
        />
      </Sphere>
    </group>
  )
}

// Satellite Component
function Satellite({ position, color, speed, radius }) {
  const satelliteRef = useRef()
  const orbitRef = useRef()
  const [hovered, setHovered] = useState(false)

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime()
    const angle = elapsed * speed

    if (satelliteRef.current) {
      satelliteRef.current.position.x = Math.cos(angle) * radius
      satelliteRef.current.position.z = Math.sin(angle) * radius
      satelliteRef.current.rotation.y = angle
    }
  })

  return (
    <group ref={orbitRef}>
      {/* Orbit Path */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[radius - 0.01, radius + 0.01, 64]} />
        <meshBasicMaterial color={color} transparent opacity={0.2} side={THREE.DoubleSide} />
      </mesh>

      {/* Satellite */}
      <group ref={satelliteRef}>
        <mesh
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          scale={hovered ? 0.15 : 0.1}
        >
          <boxGeometry args={[1, 0.5, 0.5]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={hovered ? 1 : 0.5}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Solar Panels */}
        <mesh position={[0, 0, 0.5]}>
          <boxGeometry args={[1.5, 0.05, 0.8]} />
          <meshStandardMaterial color="#1a5490" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0, 0, -0.5]}>
          <boxGeometry args={[1.5, 0.05, 0.8]} />
          <meshStandardMaterial color="#1a5490" metalness={0.9} roughness={0.1} />
        </mesh>

        {/* Signal Light */}
        {hovered && (
          <pointLight color={color} intensity={2} distance={5} />
        )}
      </group>
    </group>
  )
}

// Satellites Array
function SatelliteConstellation() {
  const satellites = [
    { color: '#00F0FF', speed: 0.2, radius: 4.5, position: [0, 0, 0] },
    { color: '#FF006E', speed: 0.15, radius: 5, position: [0, 0, 0] },
    { color: '#9D4EDD', speed: 0.25, radius: 5.5, position: [0, 0, 0] },
    { color: '#00FF88', speed: 0.18, radius: 6, position: [0, 0, 0] },
    { color: '#FFBE0B', speed: 0.22, radius: 3.8, position: [0, 0, 0] },
  ]

  return (
    <>
      {satellites.map((sat, index) => (
        <Satellite key={index} {...sat} />
      ))}
    </>
  )
}

// Main Scene
function Scene() {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00D9FF" />

      {/* Stars Background */}
      <Stars radius={100} depth={50} count={5000} factor={4} fade speed={1} />

      {/* Earth */}
      <Earth />

      {/* Satellites */}
      <SatelliteConstellation />

      {/* Camera Controls */}
      <OrbitControls
        enableZoom={true}
        enablePan={false}
        minDistance={5}
        maxDistance={20}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </>
  )
}

// Loading Component
function LoadingScreen() {
  return (
    <div className="loading-screen">
      <div className="loading-spinner"></div>
      <p>Initializing Orbital View...</p>
    </div>
  )
}

// Main Component
const EarthScene = () => {
  return (
    <div className="earth-scene">
      <div className="earth-scene-overlay">
        <motion.div
          className="scene-info"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="scene-title">LIVE ORBITAL VIEW</h2>
          <p className="scene-subtitle">
            Real-time visualization of Earth and active satellite constellation
          </p>
          <div className="scene-controls">
            <div className="control-item">
              <span className="control-dot" style={{ background: '#00F0FF' }}></span>
              <span>GPS Satellites</span>
            </div>
            <div className="control-item">
              <span className="control-dot" style={{ background: '#FF006E' }}></span>
              <span>Communication</span>
            </div>
            <div className="control-item">
              <span className="control-dot" style={{ background: '#9D4EDD' }}></span>
              <span>Weather</span>
            </div>
            <div className="control-item">
              <span className="control-dot" style={{ background: '#00FF88' }}></span>
              <span>Research</span>
            </div>
          </div>
        </motion.div>
      </div>

      <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>

      <div className="scene-hint">
        <p>← Drag to rotate • Scroll to zoom →</p>
      </div>
    </div>
  )
}

export default EarthScene