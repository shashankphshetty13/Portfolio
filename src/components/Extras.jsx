import useReveal from '../hooks/useReveal'
import './Extras.css'

const activities = [
  {
    icon: '👑',
    title: 'Vice-President',
    org: 'IEI Association',
    detail: '2 years — led student initiatives and events',
    color: '#f59e0b',
  },
  {
    icon: '🎪',
    title: 'Crew Member',
    org: 'National-level Techno-Cultural Fest',
    detail: 'Organized and managed large-scale events',
    color: '#7b5cf0',
  },
  {
    icon: '🥋',
    title: 'State-Level Participant',
    org: 'Karate',
    detail: 'Competed at state level in martial arts',
    color: '#38bdf8',
  },
  {
    icon: '💻',
    title: 'Member',
    org: 'Computer Society of India',
    detail: 'Active participant in tech community',
    color: '#22c55e',
  },
  {
    icon: '🤝',
    title: 'Volunteer',
    org: 'National Service Scheme (NSS)',
    detail: 'Community service and social initiatives',
    color: '#ec4899',
  },
]

export default function Extras() {
  const ref = useReveal()

  return (
    <section className="section" id="extras">
      <div className="container">
        <div className="reveal" ref={ref}>
          <p className="section-label">Beyond code</p>
          <h2 className="section-title">Extracurriculars</h2>

          <div className="extras-grid">
            {activities.map((a, i) => (
              <div key={i} className="extra-card glass-card" style={{ '--c': a.color }}>
                <div className="extra-icon-wrap">
                  <span className="extra-icon">{a.icon}</span>
                  <div className="extra-icon-glow" />
                </div>
                <div className="extra-content">
                  <h3 className="extra-title">{a.title}</h3>
                  <p className="extra-org">{a.org}</p>
                  <p className="extra-detail">{a.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
