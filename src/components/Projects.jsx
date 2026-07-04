import { useState } from 'react'
import useReveal from '../hooks/useReveal'
import './Projects.css'

const projects = [
  {
    id: 1,
    title: 'SmartDine',
    subtitle: 'Restaurant Management App',
    status: 'In Progress',
    desc: 'A mobile-first restaurant app with real-time order tracking, QR-based table management, dynamic menu controls, and a customer-facing web interface built for seamless dining experiences.',
    tags: ['React Native', 'TypeScript', 'Firebase', 'QR Codes'],
    color: '#f59e0b',
    icon: '🍽️',
    features: ['Real-time order tracking', 'QR-based table management', 'Dynamic menu controls', 'Customer web interface'],
  },
  {
    id: 2,
    title: 'AI Recruitment Platform',
    subtitle: 'Automation Pipeline',
    status: 'Completed',
    desc: 'An AI-powered platform that auto-extracts candidate emails from resumes, dispatches role-specific JD emails, and schedules Google Calendar interview invites — all from a single dashboard.',
    tags: ['Python', 'Flask', 'Gmail API', 'MongoDB Atlas', 'Google Calendar'],
    color: '#7b5cf0',
    icon: '🤖',
    features: ['Resume email extraction', 'Auto JD dispatch', 'Calendar scheduling', 'Single dashboard'],
  },
  {
    id: 3,
    title: 'Ensemble AI',
    subtitle: 'Facial Micro-Expression Mapping',
    status: 'In Progress',
    desc: 'An AI system that detects subtle facial micro-expressions under 0.5 seconds — revealing hidden emotions like frustration or confusion that conventional recognition systems miss.',
    tags: ['Python', 'Machine Learning', 'OpenCV', 'Computer Vision'],
    color: '#38bdf8',
    icon: '🧠',
    features: ['Sub-0.5s detection', 'Hidden emotion mapping', 'Ensemble model approach', 'Real-time analysis'],
  },
  {
    id: 4,
    title: 'Blood Donation Platform',
    subtitle: 'Community Health Web App',
    status: 'Completed',
    desc: 'A web platform enabling blood seekers to find and contact donors by filtering on blood group and nearby location, connecting lives in critical moments.',
    tags: ['MySQL', 'HTML', 'CSS', 'JavaScript', 'PHP'],
    color: '#ef4444',
    icon: '🩸',
    features: ['Blood group filtering', 'Location-based search', 'Donor-seeker connect', 'Real-time availability'],
  },
]

export default function Projects() {
  const ref = useReveal()
  const [active, setActive] = useState(null)

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="reveal" ref={ref}>
          <p className="section-label">What I&apos;ve built</p>
          <h2 className="section-title">Projects</h2>

          <div className="projects-grid">
            {projects.map((p, i) => (
              <div
                key={p.id}
                className={`project-card glass-card ${active === p.id ? 'active' : ''}`}
                onClick={() => setActive(active === p.id ? null : p.id)}
                style={{ '--delay': `${i * 0.1}s`, '--c': p.color }}
              >
                <div className="project-top">
                  <div className="project-icon">{p.icon}</div>
                  <span className={`project-status ${p.status === 'In Progress' ? 'inprogress' : 'done'}`}>
                    <span className="status-dot" />
                    {p.status}
                  </span>
                </div>

                <h3 className="project-title">{p.title}</h3>
                <p className="project-subtitle">{p.subtitle}</p>
                <p className="project-desc">{p.desc}</p>

                <div className="project-expand">
                  <div className={`project-features ${active === p.id ? 'open' : ''}`}>
                    <p className="features-label">Key Features</p>
                    <ul>
                      {p.features.map(f => (
                        <li key={f}>
                          <span className="feature-arrow">▸</span> {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="project-footer">
                  <div className="project-tags">
                    {p.tags.slice(0, 3).map(t => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                    {p.tags.length > 3 && (
                      <span className="tag">+{p.tags.length - 3}</span>
                    )}
                  </div>
                  <button className="project-toggle">
                    {active === p.id ? '−' : '+'}
                  </button>
                </div>

                <div className="card-glow" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
