import { useState, useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'

function ContactParticles() {
  const points = useRef()
  const count = 800
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4
    }
    return pos
  }, [])
  useFrame((state) => {
    if (!points.current) return
    points.current.rotation.y = state.clock.elapsedTime * 0.05
    points.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1
  })
  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#ff2d2d" transparent opacity={0.3} sizeAttenuation />
    </points>
  )
}

const links = [
  { label: 'Email', value: 'sofiafarraj41@gmail.com', href: 'mailto:sofiafarraj41@gmail.com' },
  { label: 'LinkedIn', value: 'sophia-farraj', href: 'https://linkedin.com/in/sophia-farraj-4881a12b2' },
  { label: 'GitHub', value: 'sophiafarraj', href: 'https://github.com/sophiafarraj' },
  { label: 'Phone', value: '+961 76 822 965', href: 'tel:+96176822965' },
]

export default function Contact() {
  const [hoveredLink, setHoveredLink] = useState(null)
  const [clicked, setClicked] = useState(false)
  return (
    <section id="contact" style={{ padding: '8rem 4rem', background: '#ffffff', position: 'relative', overflow: 'hidden', minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
          <ContactParticles />
        </Canvas>
      </div>
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: 'clamp(6rem, 15vw, 14rem)', fontWeight: 900, color: 'rgba(255,45,45,0.04)', letterSpacing: '-0.05em', textTransform: 'uppercase', whiteSpace: 'nowrap', userSelect: 'none', zIndex: 0 }}>CONTACT</div>
      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1, width: '100%' }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.75rem', color: '#ff2d2d', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ width: '40px', height: '1px', background: '#ff2d2d' }}></span>
          Contact
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)', fontWeight: 900, lineHeight: 0.9, letterSpacing: '-0.04em', textTransform: 'uppercase', marginBottom: '2rem', color: '#000000' }}>
              <span style={{ display: 'block' }}>{"LET'S"}</span>
              <span style={{ display: 'block' }}>WORK</span>
              <span style={{ display: 'block', WebkitTextStroke: '2px #ff2d2d', WebkitTextFillColor: 'transparent' }}>TOGETHER.</span>
            </h2>
            <p style={{ color: 'rgba(0,0,0,0.4)', fontSize: '1rem', lineHeight: 1.8, marginBottom: '2.5rem', maxWidth: '400px', borderLeft: '2px solid #ff2d2d', paddingLeft: '1.5rem' }}>
              I am actively looking for internships and junior developer roles on-site in Lebanon or remote. If you are building something interesting, I would love to hear about it.
            </p>
            <a
              href="mailto:sofiafarraj41@gmail.com"
              onClick={() => setClicked(true)}
              style={{ display: 'inline-block', padding: '1rem 2.5rem', background: clicked ? '#000000' : '#ff2d2d', color: '#ffffff', fontWeight: 900, fontSize: '0.85rem', letterSpacing: '0.15em', textTransform: 'uppercase', transition: 'all 0.3s', textDecoration: 'none' }}
              onMouseEnter={(e) => { e.currentTarget.style.background = '#000000' }}
              onMouseLeave={(e) => { if (!clicked) e.currentTarget.style.background = '#ff2d2d' }}
            >
              {clicked ? 'Lets Go!' : 'Send Me An Email'}
            </a>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {links.map((link, i) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => setHoveredLink(i)}
                onMouseLeave={() => setHoveredLink(null)}
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 0', borderTop: '1px solid rgba(0,0,0,0.08)', borderBottom: i === links.length - 1 ? '1px solid rgba(0,0,0,0.08)' : 'none', textDecoration: 'none', transition: 'all 0.2s', transform: hoveredLink === i ? 'translateX(12px)' : 'translateX(0)' }}
              >
                <div>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.65rem', color: hoveredLink === i ? '#ff2d2d' : 'rgba(0,0,0,0.25)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.2rem', transition: 'color 0.2s' }}>{link.label}</div>
                  <div style={{ fontSize: '1rem', fontWeight: 600, color: hoveredLink === i ? '#000000' : 'rgba(0,0,0,0.4)', transition: 'color 0.2s' }}>{link.value}</div>
                </div>
                <span style={{ fontSize: '1.2rem', color: hoveredLink === i ? '#ff2d2d' : 'rgba(0,0,0,0.2)', transition: 'all 0.2s', display: 'inline-block', transform: hoveredLink === i ? 'rotate(-45deg)' : 'rotate(0)' }}>{'→'}</span>
              </a>
            ))}
          </div>
        </div>
        <div style={{ marginTop: '6rem', paddingTop: '2rem', borderTop: '1px solid rgba(0,0,0,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'rgba(0,0,0,0.2)', fontSize: '0.75rem', fontFamily: "'Space Mono', monospace" }}>
          <span>2026 SOPHIA FARRAJ</span>
          <span>BUILT WITH REACT AND THREE.JS</span>
        </div>
      </div>
    </section>
  )
}
