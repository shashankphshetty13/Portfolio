import useReveal from '../hooks/useReveal'
import './About.css'

export default function About() {
  const ref = useReveal()

  return (
    <section className="section" id="about">
      <div className="container">
        <div className="reveal" ref={ref}>
          <p className="section-label">Who I am</p>
          <h2 className="section-title">About Me</h2>

          <div className="about-grid">
            <div className="about-text">
              <p>
                I am a <strong>Computer Science Engineering</strong> student passionate about <strong>Artificial Intelligence</strong> and <strong>Full-Stack Development</strong>. I enjoy building end-to-end software solutions that solve
                real-world problems through intelligent automation, scalable design, and user-focused
                experiences. Driven by curiosity and a commitment to continuous learning, I strive to
                create technology that is both innovative and impactful.
              </p>
              <p>
                My projects include an <strong>AI-powered Recruitment Automation Platform</strong>, a{' '}
                <strong>QR-based Restaurant Management System</strong>, and an{' '}
                <strong>AI model for Facial Micro-Expression Detection</strong>. These experiences have
                strengthened my ability to design intelligent systems, tackle complex challenges, and
                develop practical solutions that combine innovation with real-world usability.
              </p>
              <p>
                Beyond academics and development, I have served as the <strong>Vice-President of the
                IEI Association</strong>, volunteered with the <strong>National Service Scheme (NSS)</strong>,
                and represented my state in <strong>Karate</strong>. These experiences have shaped my
                leadership, teamwork, and discipline while reinforcing my belief in continuous growth.
                I am always eager to explore emerging technologies, take on new challenges, and build
                software that creates meaningful value and lasting impact.
              </p>
              <div className="about-languages">
                <span className="lang-badge">English</span>
                <span className="lang-badge">Hindi</span>
                <span className="lang-badge">Kannada</span>
              </div>
            </div>

            <div className="about-cards">
              <div className="info-card glass-card">
                <div className="info-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                    <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                  </svg>
                </div>
                <div>
                  <strong>NMAM Institute of Technology</strong>
                  <p>B.Tech CSE · 2022–Present · CGPA 8.68</p>
                </div>
              </div>

              <div className="info-card glass-card">
                <div className="info-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div>
                  <strong>Puttur, Karnataka</strong>
                  <p>India</p>
                </div>
              </div>

              <div className="info-card glass-card">
                <div className="info-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="4" width="20" height="16" rx="2"/>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7"/>
                  </svg>
                </div>
                <div>
                  <strong>shashankphshetty@gmail.com</strong>
                  <p>Looking for my next challenge</p>
                </div>
              </div>

              <div className="info-card glass-card availability-card">
                <div className="info-icon">
                  <span className="avail-dot" />
                </div>
                <div>
                  <strong>Open to Work</strong>
                  <p>Internships · Projects · Collaborations</p>
                </div>
              </div>

              <a href="https://github.com/shashank-ph" target="_blank" rel="noopener" className="info-card glass-card">
                <div className="info-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                  </svg>
                </div>
                <div>
                  <strong>github.com/shashank-ph</strong>
                  <p>View my code & projects →</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
