import { useEffect, useRef, useState } from 'react'
import useReveal from '../hooks/useReveal'
import './Skills.css'

const techSkills = [
  { name: 'Python', level: 85, color: '#3b82f6' },
  { name: 'React Native', level: 80, color: '#a78bfa' },
  { name: 'JavaScript', level: 75, color: '#f59e0b' },
  { name: 'Firebase', level: 75, color: '#f97316' },
  { name: 'HTML & CSS', level: 85, color: '#38bdf8' },
  { name: 'MySQL', level: 70, color: '#22c55e' },
  { name: 'Flask', level: 65, color: '#ec4899' },
  { name: 'TypeScript', level: 60, color: '#7b5cf0' },
]

const tools = [
  'Git', 'GitHub', 'VS Code', 'MongoDB Atlas', 'Google Cloud', 'Gmail API', 'REST APIs', 'Vercel', 'JWT Auth'
]

function SkillBar({ name, level, color, animate }) {
  return (
    <div className="skill-bar-item">
      <div className="skill-bar-header">
        <span className="skill-name">{name}</span>
        <span className="skill-percent">{level}%</span>
      </div>
      <div className="skill-track">
        <div
          className="skill-fill"
          style={{
            width: animate ? `${level}%` : '0%',
            background: `linear-gradient(90deg, ${color}99, ${color})`,
            boxShadow: `0 0 12px ${color}60`,
          }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const ref = useReveal()
  const sectionRef = useRef(null)
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setAnimate(true); observer.unobserve(el) } },
      { threshold: 0.2 }
    )
    if (el) observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section" id="skills" ref={sectionRef}>
      <div className="container">
        <div className="reveal" ref={ref}>
          <p className="section-label">What I work with</p>
          <h2 className="section-title">Skills</h2>

          <div className="skills-grid">
            <div className="skills-bars">
              <h3 className="skills-subtitle">Technical Proficiency</h3>
              {techSkills.map(s => (
                <SkillBar key={s.name} {...s} animate={animate} />
              ))}
            </div>

            <div className="skills-right">
              <h3 className="skills-subtitle">Soft Skills</h3>
              <div className="soft-skills">
                {['Communication', 'Team Collaboration', 'Problem-Solving', 'Leadership', 'Adaptability', 'Continuous Learning'].map(s => (
                  <div key={s} className="soft-skill glass-card">
                    <div className="soft-dot" />
                    {s}
                  </div>
                ))}
              </div>

              <h3 className="skills-subtitle tools-title">Tools & Ecosystem</h3>
              <div className="tools-list">
                {tools.map(t => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
