function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Derek Wong · Portfolio</p>
          <h1 id="hero-title">Digital Solutions &amp; Automation <span>for Small Businesses</span></h1>
          <p className="hero-lead">
            Career changer from defence engineering. I build automations and web apps for everyday business workflows, then test them by trying to break them. n8n, Make, GoHighLevel, Google Workspace, React and Django.
          </p>
          <div className="hero-actions">
            <a className="button button--primary" href="#projects">View Projects</a>
            <a className="button button--secondary" href="/resume/Derek_Wong_Resume_December_2026_public.pdf" target="_blank" rel="noreferrer">Download Resume</a>
            <a className="text-link" href="#contact">Contact Me</a>
          </div>
        </div>
        <div className="hero-panel" aria-label="Development focus">
          <p>Career snapshot</p>
          <strong>Full-stack diploma completed</strong>
          <strong>Eight published projects</strong>
          <strong>20+ years of technical operations</strong>
          <span>n8n · Make · GoHighLevel · React · Django</span>
          <small>Open to junior, contract, project-based and permanent opportunities.</small>
        </div>
      </div>
    </section>
  )
}

export default Hero
