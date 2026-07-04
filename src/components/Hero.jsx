import { useEffect, useState } from 'react'
import './Hero.css'

const roles = ['Software Developer', 'Python Engineer', 'Full Stack Dev']

const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/shashankphshetty13',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/shashank-p-h-94b8ab24a/',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
  {
    label: 'Gmail',
    href: 'mailto:shashankphshetty@gmail.com',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20 4H4C2.9 4 2 4.9 2 6v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
      </svg>
    ),
  },
  {
    label: 'Twitter / X',
    href: 'https://twitter.com',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
]

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIdx]
    let timeout
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setRoleIdx((roleIdx + 1) % roles.length)
    }
    return () => clearTimeout(timeout)
  }, [displayed, deleting, roleIdx])

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="hero">
      {/* Background glow */}
      <div className="hero-bg-glow" />

      {/* Left sidebar — social icons */}
      <div className="hero-sidebar">
        {socials.map(s => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener" className="sidebar-icon" title={s.label}>
            {s.icon}
          </a>
        ))}
        <div className="sidebar-line" />
      </div>

      {/* Main 3-panel layout */}
      <div className="hero-main">

        {/* Left: name */}
        <div className="hero-left">
          <p className="hero-hello">Hello! I&apos;m</p>
          <h1 className="hero-name">
            Shashank<br />
            <span className="name-accent">P H</span>
          </h1>
          <div className="hero-socials-mobile">
            {socials.map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener" className="social-link" title={s.label}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Center: circular avatar + orbit */}
        <div className="hero-center">
          <div className="orbit-system">
            {[
              { label: 'Python',     color: '#3b82f6', svg: <svg viewBox="0 0 24 24"><path d="M11.9 2C9.3 2 7.5 3.2 7.5 5v1.5h4.5v.5H5.5C3.6 7 2 8.8 2 11s1.4 4 3.5 4.3l.5.1V17c0 1.9 1.9 3 4.4 3h1.2c2.5 0 4.4-1.2 4.4-3v-1.5H11.5v-.5H18c1.9 0 3.5-1.8 3.5-4s-1.4-4-3.5-4.3L17.5 7V5c0-1.9-1.9-3-5.6-3zM9.5 4.5a1 1 0 110 2 1 1 0 010-2z" fill="#3b82f6"/><path d="M14.5 17.5a1 1 0 110 2 1 1 0 010-2z" fill="#60a5fa"/></svg> },
              { label: 'React',      color: '#61dafb', svg: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="2.3" fill="#61dafb"/><ellipse cx="12" cy="12" rx="10" ry="3.8" stroke="#61dafb" strokeWidth="1.2" fill="none"/><ellipse cx="12" cy="12" rx="10" ry="3.8" stroke="#61dafb" strokeWidth="1.2" fill="none" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="3.8" stroke="#61dafb" strokeWidth="1.2" fill="none" transform="rotate(120 12 12)"/></svg> },
              { label: 'Firebase',   color: '#f97316', svg: <svg viewBox="0 0 24 24"><path d="M5.5 18.5L7 7l4 4.5L14 4l4.5 14.5-13 0z" fill="#f97316" opacity=".6"/><path d="M5.5 18.5L10 10l2.5 3L14 4l4.5 14.5-13 0z" fill="#f97316"/></svg> },
              { label: 'TypeScript', color: '#3178c6', svg: <svg viewBox="0 0 24 24"><rect width="24" height="24" rx="3" fill="#3178c6"/><text x="2.5" y="17.5" fontSize="11" fontWeight="bold" fill="white" fontFamily="monospace">TS</text></svg> },
              { label: 'MongoDB',    color: '#4ade80', svg: <svg viewBox="0 0 24 24"><path d="M12 2s-6 7-6 12a6 6 0 0012 0C18 9 12 2 12 2z" fill="#4ade80"/><rect x="11.2" y="16" width="1.6" height="5" rx=".8" fill="#166534"/></svg> },
              { label: 'MySQL',      color: '#00aff0', svg: <svg viewBox="0 0 24 24"><ellipse cx="12" cy="7" rx="8" ry="3" fill="#00aff0"/><path d="M4 7v4c0 1.66 3.58 3 8 3s8-1.34 8-3V7" stroke="#00aff0" strokeWidth="1.5" fill="none"/><path d="M4 11v4c0 1.66 3.58 3 8 3s8-1.34 8-3v-4" stroke="#00aff0" strokeWidth="1.5" fill="none"/></svg> },
              { label: 'Flask',      color: '#e2e8f0', svg: <svg viewBox="0 0 24 24" fill="none"><path d="M9 3h6M10 3v5L6 18a2 2 0 001.8 2.8h8.4A2 2 0 0018 18l-4-10V3" stroke="#e2e8f0" strokeWidth="1.5" strokeLinecap="round"/><circle cx="10" cy="15" r="1" fill="#e2e8f0"/><circle cx="14" cy="17" r=".7" fill="#e2e8f0"/></svg> },
              { label: 'Git',        color: '#f05032', svg: <svg viewBox="0 0 24 24"><path d="M21.5 11.1L12.9 2.5a1.5 1.5 0 00-2.1 0L9 4.3l2.5 2.5a1.8 1.8 0 012.3 2.3l2.4 2.4a1.8 1.8 0 11-1.1 1.1l-2.2-2.2v5.8a1.8 1.8 0 11-1.5 0V10a1.8 1.8 0 01-1-2.4L7.9 5.2 2.5 10.6a1.5 1.5 0 000 2.1l8.6 8.6a1.5 1.5 0 002.1 0l8.3-8.3a1.5 1.5 0 000-2z" fill="#f05032"/></svg> },
            ].map((item, i) => (
              <div key={item.label} className="orbit-icon glass-card" style={{ '--i': i, '--c': item.color }} title={item.label}>
                {item.svg}
              </div>
            ))}
            <div className="orbit-track" />
            <div className="avatar-circle">
              <img src="/avatar.png" alt="Shashank P H" className="hero-avatar" />
            </div>
          </div>
        </div>

        {/* Right: role */}
        <div className="hero-right">
          <p className="hero-an">An</p>
          <h2 className="hero-role-text">
            {displayed}
            <span className="cursor" />
          </h2>
          <button className="btn-ghost hero-cta" onClick={() => scrollTo('projects')}>
            View Projects →
          </button>
        </div>
      </div>

      {/* Bottom right: resume */}
      <a
        href="/resume.pdf"
        target="_blank"
        rel="noopener"
        className="resume-btn"
      >
        <span>RESUME</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
        </svg>
      </a>
    </section>
  )
}
