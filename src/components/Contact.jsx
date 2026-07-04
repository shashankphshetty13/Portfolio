import { useState } from 'react'
import useReveal from '../hooks/useReveal'
import './Contact.css'

export default function Contact() {
  const ref = useReveal()
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText('shashankphshetty@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="reveal" ref={ref}>
          <p className="section-label">Let&apos;s talk</p>
          <h2 className="section-title">Get In Touch</h2>

          <div className="contact-wrap">
            <div className="contact-left">
              <p className="contact-intro">
                I&apos;m actively looking for internships, collaborations, and exciting projects.
                Whether you have a role, an idea, or just want to say hi — my inbox is open.
              </p>

              <div className="contact-cards">
                <div className="contact-card glass-card" onClick={copyEmail}>
                  <div className="contact-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="4" width="20" height="16" rx="2"/>
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7"/>
                    </svg>
                  </div>
                  <div>
                    <p className="contact-card-label">Email</p>
                    <p className="contact-card-value">shashankphshetty@gmail.com</p>
                  </div>
                  <div className="copy-hint">
                    {copied ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
                      </svg>
                    )}
                  </div>
                </div>

                <a href="tel:+918105832544" className="contact-card glass-card">
                  <div className="contact-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.22 1.22 2 2 0 012.22 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.27 6.27l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="contact-card-label">Phone</p>
                    <p className="contact-card-value">+91 8105832544</p>
                  </div>
                </a>

                <a
                  href="https://www.linkedin.com/in/shashank-p-h-94b8ab24a/"
                  target="_blank"
                  rel="noopener"
                  className="contact-card glass-card"
                >
                  <div className="contact-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
                      <circle cx="4" cy="4" r="2"/>
                    </svg>
                  </div>
                  <div>
                    <p className="contact-card-label">LinkedIn</p>
                    <p className="contact-card-value">linkedin.com/in/shashank-p-h-94b8ab24a</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="contact-right">
              <div className="contact-cta glass-card">
                <div className="cta-glow" />
                <h3>Open to Opportunities</h3>
                <p>Internships · Freelance · Collaborations</p>
                <div className="cta-badges">
                  <span className="tag">Python</span>
                  <span className="tag">Full Stack</span>
                  <span className="tag">AI/ML</span>
                  <span className="tag">Open Source</span>
                </div>
                <a href="mailto:shashankphshetty@gmail.com" className="btn-primary cta-btn">
                  Say Hello
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer">
        <p>Designed & Built by <strong>Shashank P H</strong> · {new Date().getFullYear()}</p>
        <p className="footer-sub">Puttur, Karnataka, India</p>
      </div>
    </section>
  )
}
