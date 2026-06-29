import { useState } from 'react'

const experiences = [
  {
    num: '01',
    role: 'Social Media Content Creator',
    company: 'Sigmantory — Official Odoo Partner',
    date: '2025 – Present',
    type: 'Paid · Lebanon',
    desc: 'Producing and publishing weekly short-form video content across LinkedIn, Instagram, TikTok, and YouTube promoting Odoo ERP features. Managing full content workflow — scripting, editing, scheduling — using CapCut, Canva, and AI tools.',
    tags: ['CapCut', 'Canva', 'AI Tools', 'Odoo ERP', 'Social Media'],
  },
  {
    num: '02',
    role: 'IT Support & Hardware Technician Intern',
    company: 'Netronics Powerhub',
    date: 'Dec 2025 – Feb 2026',
    type: 'Internship · On-site · Lebanon',
    desc: 'Diagnosed and resolved hardware and software issues across computers, phones, printers, and classroom displays. Deployed Windows 10/11 via Ventoy bootable USB, performed data recovery, Linux CLI diagnostics, and Cat6 network cabling.',
    tags: ['Windows Deployment', 'Linux CLI', 'Hardware', 'Networking', 'Cat6'],
  },
  {
    num: '03',
    role: 'B.Sc. Information Technology',
    company: 'Lebanese International University (LIU)',
    date: 'Expected Spring 2026',
    type: 'GPA 3.95 · Distinguished',
    desc: '3× Dean\'s Certificate · President\'s Certificate · Distinguished Academic Status. Cisco certifications in CCNA, Network Security, and Network Security Badge. MUN 2× Delegate.',
    tags: ['GPA 3.95', "Dean's Certificate", "President's Certificate", 'Cisco CCNA', 'MUN'],
  },
]

export default function Experience() {
  const [active, setActive] = useState(null)

  return (
    <section id="experience" style={{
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
        fontSize: 'clamp(5rem, 12vw, 12rem)',
        fontWeight: 900,
        color: 'rgba(255,45,45,0.04)',
        letterSpacing: '-0.05em',
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
        userSelect: 'none',
        zIndex: 0,
      }}>EXPERIENCE</div>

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
          Experience
        </div>

        <h2 style={{
          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
          fontWeight: 900,
          letterSpacing: '-0.03em',
          textTransform: 'uppercase',
          marginBottom: '4rem',
          color: '#000000',
        }}>
          WHERE I'VE{' '}
          <span style={{
            WebkitTextStroke: '2px #ff2d2d',
            WebkitTextFillColor: 'transparent',
          }}>WORKED</span>
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {experiences.map((exp, i) => (
            <div
              key={exp.num}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              style={{
                borderTop: '1px solid rgba(0,0,0,0.08)',
                borderBottom: i === experiences.length - 1 ? '1px solid rgba(0,0,0,0.08)' : 'none',
                padding: '2.5rem 0',
                transition: 'all 0.3s',
                background: active === i ? 'rgba(255,45,45,0.02)' : 'transparent',
                cursor: 'default',
              }}
            >
              <div style={{
                display: 'grid',
                gridTemplateColumns: '80px 1fr auto',
                gap: '2rem',
                alignItems: 'flex-start',
              }}>
                <div style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: '0.75rem',
                  color: active === i ? '#ff2d2d' : 'rgba(0,0,0,0.2)',
                  transition: 'color 0.3s',
                  paddingTop: '0.3rem',
                }}>{exp.num}</div>

                <div>
                  <div style={{
                    fontSize: 'clamp(1.2rem, 2.5vw, 1.8rem)',
                    fontWeight: 900,
                    letterSpacing: '-0.02em',
                    textTransform: 'uppercase',
                    color: active === i ? '#ff2d2d' : '#000000',
                    transition: 'color 0.3s',
                    lineHeight: 1,
                    marginBottom: '0.4rem',
                  }}>{exp.role}</div>

                  <div style={{
                    color: active === i ? '#ff2d2d' : 'rgba(0,0,0,0.4)',
                    fontSize: '0.85rem',
                    fontWeight: 500,
                    marginBottom: '0.3rem',
                    transition: 'color 0.3s',
                  }}>{exp.company}</div>

                  <div style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: '0.7rem',
                    color: 'rgba(0,0,0,0.25)',
                    letterSpacing: '0.05em',
                  }}>{exp.type}</div>

                  <div style={{
                    maxHeight: active === i ? '200px' : '0',
                    overflow: 'hidden',
                    transition: 'max-height 0.4s ease',
                  }}>
                    <p style={{
                      color: 'rgba(0,0,0,0.4)',
                      fontSize: '0.88rem',
                      lineHeight: 1.8,
                      marginTop: '1.2rem',
                      marginBottom: '1rem',
                      maxWidth: '600px',
                    }}>{exp.desc}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                      {exp.tags.map(tag => (
                        <span key={tag} style={{
                          fontSize: '0.68rem',
                          padding: '0.2rem 0.6rem',
                          border: '1px solid rgba(255,45,45,0.3)',
                          color: '#ff2d2d',
                          fontFamily: "'Space Mono', monospace",
                        }}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: '0.72rem',
                  color: active === i ? '#ff2d2d' : 'rgba(0,0,0,0.2)',
                  whiteSpace: 'nowrap',
                  transition: 'color 0.3s',
                  paddingTop: '0.3rem',
                }}>{exp.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}