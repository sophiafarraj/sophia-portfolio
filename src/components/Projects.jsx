import { useState } from 'react'

const projects = [
  {
    num: '01',
    name: 'Maharati',
    role: 'Senior Capstone · Solo · Production Deployed',
    desc: 'A peer-to-peer skill exchange platform where users list skills, browse teachers, book sessions, confirm completion, open disputes, and rate tutors. Built with escrow-style session logic, real-time notifications, and full trust governance.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'bcrypt', 'Vercel', 'Render'],
    live: 'https://maharati-omega.vercel.app',
    github: 'https://github.com/sophiafarraj/maharati',
    highlights: [
      'JWT + bcrypt + email verification',
      '3-tier role governance',
      'Escrow-style session logic',
      'Real-time notifications',
      'Dispute resolution system',
      'Profile image upload',
    ],
  },
  {
    num: '02',
    name: 'CampusFlow',
    role: 'Solo · Desktop App · Full Stack',
    desc: 'Smart campus room management system with a live visual floor-map, role-based login, booking workflows, maintenance tracking, and analytics dashboard.',
    stack: ['C#', 'WPF', 'ASP.NET Core', 'SQL Server', 'EF Core', '.NET 10'],
    github: 'https://github.com/sophiafarraj/CampusFlow',
    highlights: [
      'Live visual floor-map UI',
      'Role-based login',
      'Booking workflows',
      'Maintenance tracking',
      'Analytics dashboard',
      'REST API backend',
    ],
  },
  {
    num: '03',
    name: 'Bake-Era',
    role: 'Full Stack · E-Commerce · Deployed',
    desc: 'Full-stack bakery ordering platform with auth, filterable menu, cart, order history, and a role-based admin panel for order and user management.',
    stack: ['React.js', 'Node.js', 'MySQL', 'Tailwind CSS', 'Vercel', 'Render'],
    live: 'https://restaurant-system-kohl.vercel.app',
    github: 'https://github.com/sophiafarraj/restaurant-system',
    highlights: [
      'User authentication',
      'Filterable menu',
      'Cart and order history',
      'Admin panel',
      'MySQL database',
      'Full deployment',
    ],
  },
  {
    num: '04',
    name: 'Sports NLP Chatbot',
    role: 'Python · NLP · Desktop',
    desc: 'Corpus-based Q&A chatbot using TF-IDF and cosine similarity. Pure Python, no external ML frameworks. Tkinter GUI with confidence scores and source retrieval.',
    stack: ['Python', 'TF-IDF', 'Cosine Similarity', 'Tkinter'],
    highlights: [
      'TF-IDF vectorization',
      'Cosine similarity',
      'Confidence scores',
      'Source retrieval',
      'Pure Python',
      'Tkinter GUI',
    ],
  },
]

export default function Projects() {
  const [active, setActive] = useState(null)

  return (
    <section id="projects" style={{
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
      }}>WORK</div>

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
          Portfolio
        </div>

        <h2 style={{
          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
          fontWeight: 900,
          letterSpacing: '-0.03em',
          textTransform: 'uppercase',
          marginBottom: '4rem',
          color: '#000000',
        }}>
          THINGS I'VE{' '}
          <span style={{
            WebkitTextStroke: '2px #ff2d2d',
            WebkitTextFillColor: 'transparent',
          }}>SHIPPED</span>
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {projects.map((project, i) => (
            <div
              key={project.num}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              style={{
                borderTop: '1px solid rgba(0,0,0,0.08)',
                borderBottom: i === projects.length - 1 ? '1px solid rgba(0,0,0,0.08)' : 'none',
                padding: '2.5rem 0',
                cursor: 'default',
                background: active === i ? 'rgba(255,45,45,0.02)' : 'transparent',
                transition: 'background 0.3s',
              }}
            >
              <div style={{
                display: 'grid',
                gridTemplateColumns: '80px 1fr 1fr auto',
                gap: '2rem',
                alignItems: 'center',
              }}>
                {/* Number */}
                <div style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: '0.75rem',
                  color: active === i ? '#ff2d2d' : 'rgba(0,0,0,0.2)',
                  transition: 'color 0.3s',
                }}>{project.num}</div>

                {/* Name */}
                <div>
                  <div style={{
                    fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                    fontWeight: 900,
                    letterSpacing: '-0.02em',
                    textTransform: 'uppercase',
                    color: active === i ? '#ff2d2d' : '#000000',
                    transition: 'color 0.3s',
                    lineHeight: 1,
                    marginBottom: '0.4rem',
                  }}>{project.name}</div>
                  <div style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: '0.7rem',
                    color: 'rgba(0,0,0,0.3)',
                    letterSpacing: '0.05em',
                  }}>{project.role}</div>
                </div>

                {/* Stack */}
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.4rem',
                  opacity: active === i ? 1 : 0,
                  transition: 'opacity 0.3s',
                }}>
                  {project.stack.slice(0, 4).map(t => (
                    <span key={t} style={{
                      fontSize: '0.68rem',
                      padding: '0.2rem 0.5rem',
                      border: '1px solid rgba(255,45,45,0.3)',
                      color: '#ff2d2d',
                      fontFamily: "'Space Mono', monospace",
                    }}>{t}</span>
                  ))}
                </div>

                {/* Links */}
                <div style={{ display: 'flex', gap: '1rem' }}>
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noreferrer" style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: '0.7rem',
                      color: active === i ? '#ff2d2d' : 'rgba(0,0,0,0.2)',
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase',
                      transition: 'color 0.3s',
                      borderBottom: '1px solid currentColor',
                      paddingBottom: '2px',
                      textDecoration: 'none',
                    }}>Live ↗</a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer" style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: '0.7rem',
                      color: active === i ? 'rgba(0,0,0,0.5)' : 'rgba(0,0,0,0.2)',
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase',
                      transition: 'color 0.3s',
                      borderBottom: '1px solid currentColor',
                      paddingBottom: '2px',
                      textDecoration: 'none',
                    }}>GitHub</a>
                  )}
                </div>
              </div>

              {/* Expanded */}
              <div style={{
                maxHeight: active === i ? '200px' : '0',
                overflow: 'hidden',
                transition: 'max-height 0.4s ease',
              }}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '80px 1fr 1fr',
                  gap: '2rem',
                  paddingTop: '1.5rem',
                }}>
                  <div />
                  <p style={{
                    color: 'rgba(0,0,0,0.4)',
                    fontSize: '0.88rem',
                    lineHeight: 1.8,
                  }}>{project.desc}</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    {project.highlights.map(h => (
                      <div key={h} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        color: 'rgba(0,0,0,0.4)',
                        fontSize: '0.8rem',
                      }}>
                        <span style={{ color: '#ff2d2d', fontSize: '0.6rem' }}>▶</span>
                        {h}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}