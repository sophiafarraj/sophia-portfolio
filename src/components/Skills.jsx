import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'

const skillGroups = [
  { num: '01', title: 'Frontend', color: '#ff2d2d', items: ['React.js', 'HTML5', 'CSS3', 'JavaScript ES6+', 'Tailwind CSS', 'WPF', 'React Router'] },
  { num: '02', title: 'Backend', color: '#000000', items: ['Node.js', 'Express.js', 'ASP.NET Core', 'REST APIs', '.NET 10', 'MVVM'] },
  { num: '03', title: 'Databases', color: '#ff2d2d', items: ['MongoDB', 'MySQL', 'SQL Server', 'PostgreSQL', 'Mongoose', 'Entity Framework'] },
  { num: '04', title: 'Auth & Security', color: '#000000', items: ['JWT', 'bcrypt', 'Role-Based Access', 'Email Verification', 'Password Reset'] },
  { num: '05', title: 'Tools & DevOps', color: '#ff2d2d', items: ['Git', 'GitHub', 'Vercel', 'Render', 'Postman', 'Linux CLI', 'MongoDB Atlas'] },
  { num: '06', title: 'Languages', color: '#000000', items: ['JavaScript', 'Python', 'C#', 'Java', 'SQL', 'NLP / TF-IDF'] },
]

function FloatingIco({ position, color, index }) {
  const ref = useRef()
  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.x = state.clock.elapsedTime * 0.4 + index
    ref.current.rotation.y = state.clock.elapsedTime * 0.6 + index
  })
  return (
    <Float speed={2} floatIntensity={0.8} rotationIntensity={0.2}>
      <mesh ref={ref} position={position}>
        <icosahedronGeometry args={[0.4, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.3}
          wireframe={color === '#000000'}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
    </Float>
  )
}

export default function Skills() {
  const [active, setActive] = useState(null)

  return (
    <section id="skills" style={{
      padding: '8rem 4rem',
      background: '#fafafa',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Big background text */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        fontSize: 'clamp(8rem, 20vw, 18rem)',
        fontWeight: 900,
        color: 'rgba(255,45,45,0.04)',
        letterSpacing: '-0.05em',
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
        userSelect: 'none',
        zIndex: 0,
      }}>SKILLS</div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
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
          Technical Skills
        </div>

        <h2 style={{
          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
          fontWeight: 900,
          letterSpacing: '-0.03em',
          textTransform: 'uppercase',
          marginBottom: '0.5rem',
          color: '#000000',
        }}>
          WHAT I{' '}
          <span style={{
            WebkitTextStroke: '2px #ff2d2d',
            WebkitTextFillColor: 'transparent',
          }}>WORK WITH</span>
        </h2>

        <p style={{
          color: 'rgba(0,0,0,0.35)',
          marginBottom: '3rem',
          fontFamily: "'Space Mono', monospace",
          fontSize: '0.8rem',
        }}>// hover the cards to interact</p>

        {/* 3D Canvas */}
        <div style={{ height: '220px', marginBottom: '3rem' }}>
          <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
            <ambientLight intensity={0.4} />
            <pointLight position={[5, 5, 5]} intensity={2} color="#ff2d2d" />
            <pointLight position={[-5, 0, 5]} intensity={1} color="#000000" />
            {skillGroups.map((group, i) => {
              const angle = (i / skillGroups.length) * Math.PI * 2
              const radius = 3.2
              return (
                <FloatingIco
                  key={group.title}
                  position={[Math.cos(angle) * radius, Math.sin(angle) * 1.2, 0]}
                  color={group.color}
                  index={i}
                />
              )
            })}
          </Canvas>
        </div>

        {/* Skill Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1px',
          background: 'rgba(0,0,0,0.08)',
          border: '1px solid rgba(0,0,0,0.08)',
        }}>
          {skillGroups.map((group, i) => (
            <div
              key={group.title}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              style={{
                padding: '2rem',
                background: active === i ? '#ff2d2d' : '#ffffff',
                transition: 'all 0.3s',
                cursor: 'default',
              }}
            >
              <div style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: '0.7rem',
                color: active === i ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.25)',
                letterSpacing: '0.1em',
                marginBottom: '0.6rem',
                transition: 'color 0.3s',
              }}>{group.num}</div>

              <div style={{
                fontSize: '1rem',
                fontWeight: 900,
                textTransform: 'uppercase',
                letterSpacing: '-0.01em',
                color: active === i ? '#ffffff' : '#000000',
                marginBottom: '1rem',
                transition: 'color 0.3s',
              }}>{group.title}</div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {group.items.map(item => (
                  <span key={item} style={{
                    fontSize: '0.72rem',
                    padding: '0.25rem 0.6rem',
                    background: active === i ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.04)',
                    border: `1px solid ${active === i ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.1)'}`,
                    color: active === i ? '#ffffff' : 'rgba(0,0,0,0.5)',
                    transition: 'all 0.3s',
                  }}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}