import { useState } from 'react'

const cards = [
  { num: '01', title: 'Full-Stack', desc: 'I architect complete systems end to end — from database schema to deployment pipeline. Nothing half-built.' },
  { num: '02', title: 'Deployed', desc: 'Every project I list is live and accessible. Not localhost. Not screenshots. Actually live.' },
  { num: '03', title: 'Fast Learner', desc: 'I picked up C#/.NET, ASP.NET Core, and WPF for one project. Solo. From scratch. Shipped it.' },
  { num: '04', title: 'Detail-Oriented', desc: 'JWT flows, escrow logic, dispute resolution, role governance — I think in systems, not just features.' },
]

export default function About() {
  const [active, setActive] = useState(null)

  return (
    <section id="about" style={{
      padding: '8rem 4rem',
      background: '#ffffff',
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
      }}>ABOUT</div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>

        <div style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: '0.75rem',
          color: '#ff2d2d',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          marginBottom: '2rem',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
        }}>
          <span style={{ width: '40px', height: '1px', background: '#ff2d2d' }}></span>
          Introduction
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '6rem',
          alignItems: 'start',
          marginBottom: '5rem',
        }}>
          <div>
            <h2 style={{
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              fontWeight: 900,
              lineHeight: 0.95,
              letterSpacing: '-0.03em',
              textTransform: 'uppercase',
              marginBottom: '2rem',
              color: '#000000',
            }}>
              <span style={{ display: 'block' }}>I BUILD</span>
              <span style={{
                display: 'block',
                WebkitTextStroke: '2px #ff2d2d',
                WebkitTextFillColor: 'transparent',
              }}>THINGS</span>
              <span style={{ display: 'block' }}>THAT WORK.</span>
            </h2>

            <p style={{
              color: 'rgba(0,0,0,0.5)',
              lineHeight: 1.9,
              fontSize: '1rem',
              marginBottom: '1.5rem',
              borderLeft: '2px solid #ff2d2d',
              paddingLeft: '1.5rem',
            }}>
              Full-stack developer and IT graduate from{' '}
              <strong style={{ color: '#000000' }}>Lebanese International University</strong>.
              I architect complete systems — from database schemas to auth layers
              to cloud deployment pipelines. Built and shipped solo.
            </p>

            <p style={{
              color: 'rgba(0,0,0,0.5)',
              lineHeight: 1.9,
              fontSize: '1rem',
            }}>
              My senior capstone{' '}
              <strong style={{ color: '#ff2d2d' }}>Maharati</strong>{' '}
              is a production-deployed peer-to-peer skill exchange platform —
              JWT auth, escrow logic, dispute resolution, three-tier governance.
              Built entirely solo from idea to deployment.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingTop: '0.5rem' }}>
            {[
              { num: '3.95', label: 'GPA — Distinguished', color: '#ff2d2d' },
              { num: '5+', label: 'Live Deployed Projects', color: '#000000' },
              { num: '3', label: 'Cisco Certifications', color: '#ff2d2d' },
            ].map(stat => (
              <div key={stat.label} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.5rem',
                paddingBottom: '2rem',
                borderBottom: '1px solid rgba(0,0,0,0.08)',
              }}>
                <div style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: '3rem',
                  fontWeight: 700,
                  color: stat.color,
                  lineHeight: 1,
                  minWidth: '120px',
                }}>{stat.num}</div>
                <div style={{
                  color: 'rgba(0,0,0,0.4)',
                  fontSize: '0.85rem',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1px',
          background: 'rgba(0,0,0,0.08)',
          border: '1px solid rgba(0,0,0,0.08)',
        }}>
          {cards.map((card, i) => (
            <div
              key={card.num}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              style={{
                padding: '2rem',
                background: active === i ? '#ff2d2d' : '#ffffff',
                transition: 'all 0.3s',
                cursor: 'default',
                position: 'relative',
              }}
            >
              <div style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: '0.7rem',
                color: active === i ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.25)',
                letterSpacing: '0.1em',
                marginBottom: '1.2rem',
                transition: 'color 0.3s',
              }}>{card.num}</div>

              <div style={{
                fontSize: '1.1rem',
                fontWeight: 900,
                letterSpacing: '-0.02em',
                textTransform: 'uppercase',
                color: active === i ? '#ffffff' : '#000000',
                marginBottom: '0.8rem',
                transition: 'color 0.3s',
              }}>{card.title}</div>

              <p style={{
                fontSize: '0.82rem',
                lineHeight: 1.7,
                color: active === i ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.4)',
                transition: 'color 0.3s',
              }}>{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}