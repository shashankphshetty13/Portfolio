import useReveal from '../hooks/useReveal'
import './Education.css'

const timeline = [
  {
    period: '2022 – Present',
    title: 'B.Tech in Computer Science Engineering',
    place: 'NMAM Institute of Technology, Nitte',
    score: 'CGPA: 8.68',
    icon: '🎓',
    current: true,
  },
  {
    period: '2020 – 2022',
    title: 'Pre-University (PCMB)',
    place: 'Vivekananda PU College, Puttur',
    score: '84.16%',
    icon: '📚',
  },
  {
    period: '2020',
    title: 'SSLC (10th Grade)',
    place: 'Sri Ramakrishna High School, Puttur',
    score: '92.8%',
    icon: '🏫',
  },
]

export default function Education() {
  const ref = useReveal()

  return (
    <section className="section" id="education">
      <div className="container">
        <div className="reveal" ref={ref}>
          <p className="section-label">My journey</p>
          <h2 className="section-title">Education</h2>

          <div className="timeline">
            {timeline.map((item, i) => (
              <div key={i} className={`timeline-item ${item.current ? 'current' : ''}`}>
                <div className="timeline-left">
                  <span className="timeline-period">{item.period}</span>
                </div>

                <div className="timeline-connector">
                  <div className="timeline-dot">
                    <span>{item.icon}</span>
                  </div>
                  {i < timeline.length - 1 && <div className="timeline-line" />}
                </div>

                <div className="timeline-right glass-card">
                  {item.current && <span className="current-badge">Current</span>}
                  <h3 className="timeline-title">{item.title}</h3>
                  <p className="timeline-place">{item.place}</p>
                  <div className="timeline-score">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                    {item.score}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
