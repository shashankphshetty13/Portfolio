import { useState } from 'react'
import './Navbar.css'

const links = ['About', 'Projects', 'Skills', 'Education', 'Contact']

export default function Navbar({ scrolled }) {
  const [open, setOpen] = useState(false)

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <div className="nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          SPH
        </div>

        <a href="mailto:shashankphshetty@gmail.com" className="nav-email">
          shashankphshetty@gmail.com
        </a>

        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((link, i) => (
            <li key={link} style={{ '--i': i }}>
              <button onClick={() => scrollTo(link)}>{link}</button>
            </li>
          ))}
        </ul>

        <button className={`burger ${open ? 'open' : ''}`} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}
