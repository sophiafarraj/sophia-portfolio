import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, Stars } from '@react-three/drei'
import * as THREE from 'three'

function OrbitRing({ radius, speed, color, tiltX, tiltZ }) {
  const ref = useRef()
  useFrame((state) => {
    ref.current.rotation.y = state.clock.elapsedTime * speed
  })
  return (
    <mesh ref={ref} rotation={[tiltX, 0, tiltZ]}>
      <torusGeometry args={[radius, 0.015, 16, 100]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} />
    </mesh>
  )
}

function CoreSphere({ mouse, clicked }) {
  const meshRef = useRef()
  const glowRef = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const targetX = mouse.current[1] * 0.4
    const targetY = mouse.current[0] * 0.4
    meshRef.current.rotation.x += (targetX - meshRef.current.rotation.x) * 0.05
    meshRef.current.rotation.y += (targetY - meshRef.current.rotation.y) * 0.05
    const pulse = 1 + Math.sin(t * 1.5) * 0.03
    meshRef.current.scale.setScalar(clicked ? 1.2 : pulse)
    if (glowRef.current) {
      glowRef.current.scale.setScalar(clicked ? 1.6 : 1.3 + Math.sin(t * 2) * 0.05)
    }
  })

  return (
    <group>
      {/* Glow sphere */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[1.6, 32, 32]} />
        <meshStandardMaterial
          color="#ff2d2d"
          transparent
          opacity={0.06}
          side={THREE.BackSide}
        />
      </mesh>
      {/* Core */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[1.2, 64, 64]} />
        <MeshDistortMaterial
          color="#cc0000"
          emissive="#ff0000"
          emissiveIntensity={0.3}
          distort={0.4}
          speed={2}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>
    </group>
  )
}

function Scene({ mouse, clicked }) {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} intensity={3} color="#ff2d2d" />
      <pointLight position={[-5, -5, 5]} intensity={1} color="#ffffff" />
      <pointLight position={[0, 0, 8]} intensity={0.5} color="#ff6666" />
      <Stars radius={80} depth={50} count={2000} factor={3} saturation={0.5} fade speed={0.5} />
      <CoreSphere mouse={mouse} clicked={clicked} />
      <OrbitRing radius={2.2} speed={0.8} color="#ff2d2d" tiltX={Math.PI / 2} tiltZ={0} />
      <OrbitRing radius={2.6} speed={-0.5} color="#ffffff" tiltX={Math.PI / 4} tiltZ={Math.PI / 6} />
      <OrbitRing radius={3.0} speed={0.3} color="#ff6666" tiltX={Math.PI / 6} tiltZ={Math.PI / 3} />
    </>
  )
}

export default function Hero() {
  const mouse = useRef([0, 0])
  const [clicked, setClicked] = useState(false)

  return (
    <section
      id="hero"
      onMouseMove={(e) => {
        mouse.current = [
          (e.clientX / window.innerWidth) * 2 - 1,
          -(e.clientY / window.innerHeight) * 2 + 1,
        ]
      }}
      style={{
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        alignItems: 'center',
        padding: '0 4rem',
        position: 'relative',
        overflow: 'hidden',
        background: '#000000',
      }}
    >
      {/* Grid background */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(255,45,45,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,45,45,0.04) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
        zIndex: 0,
      }} />

      {/* Left */}
      <div style={{ zIndex: 1, position: 'relative' }}>
        <div style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: '0.75rem',
          color: '#ff2d2d',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          marginBottom: '1rem',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
        }}>
          <span style={{ width: '40px', height: '1px', background: '#ff2d2d' }}></span>
          Full-Stack Developer · Lebanon
        </div>

        <h1 style={{
          fontSize: 'clamp(4rem, 8vw, 7rem)',
          fontWeight: 900,
          lineHeight: 0.9,
          letterSpacing: '-0.04em',
          marginBottom: '1.5rem',
          textTransform: 'uppercase',
        }}>
          <span style={{ display: 'block', color: '#ffffff' }}>SOPHIA</span>
          <span style={{
            display: 'block',
            WebkitTextStroke: '2px #ff2d2d',
            WebkitTextFillColor: 'transparent',
          }}>FARRAJ</span>
        </h1>

        <p style={{
          fontSize: '1rem',
          color: 'rgba(255,255,255,0.5)',
          margin: '1.5rem 0 2rem',
          maxWidth: '420px',
          lineHeight: 1.8,
          borderLeft: '2px solid #ff2d2d',
          paddingLeft: '1rem',
        }}>
          I build complete web systems — from pixel-precise UIs to secure APIs
          and cloud deployments.{' '}
          <strong style={{ color: '#ffffff' }}>GPA 3.95 · LIU Graduate.</strong>
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
          {['React.js', 'Node.js', 'MongoDB', 'C#/.NET', 'MySQL', 'JWT'].map(tag => (
            <span key={tag} style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: '0.7rem',
              padding: '0.3rem 0.7rem',
              border: '1px solid rgba(255,45,45,0.4)',
              color: '#ff2d2d',
              background: 'rgba(255,45,45,0.05)',
              letterSpacing: '0.05em',
            }}>{tag}</span>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <a href="#projects" style={{
            padding: '0.9rem 2rem',
            background: '#ff2d2d',
            color: 'white',
            fontWeight: 700,
            fontSize: '0.85rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            textDecoration: 'none',
            transition: 'all 0.2s',
            display: 'inline-block',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = '#ffffff'; e.currentTarget.style.color = '#000000' }}
            onMouseLeave={e => { e.currentTarget.style.background = '#ff2d2d'; e.currentTarget.style.color = '#ffffff' }}
          >View Work →</a>

          <a href="mailto:sofiafarraj41@gmail.com" style={{
            padding: '0.9rem 2rem',
            border: '1px solid rgba(255,255,255,0.2)',
            color: 'white',
            fontWeight: 500,
            fontSize: '0.85rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            textDecoration: 'none',
            transition: 'all 0.2s',
            display: 'inline-block',
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#ff2d2d'; e.currentTarget.style.color = '#ff2d2d' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; e.currentTarget.style.color = '#ffffff' }}
          >Contact</a>
        </div>
      </div>

      {/* Right — 3D */}
      <div
        style={{ height: '100vh', cursor: 'crosshair' }}
        onClick={() => {
          setClicked(true)
          setTimeout(() => setClicked(false), 600)
        }}
      >
        <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
          <Scene mouse={mouse} clicked={clicked} />
        </Canvas>
        <p style={{
          textAlign: 'center',
          color: 'rgba(255,255,255,0.15)',
          fontSize: '0.65rem',
          fontFamily: "'Space Mono', monospace",
          marginTop: '-2rem',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
        }}>MOVE MOUSE · CLICK TO PULSE</p>
      </div>
    </section>
  )
}