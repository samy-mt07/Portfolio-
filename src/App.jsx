const projects = [
  {
    title: 'Dark UI Dashboard',
    description: 'A sleek admin dashboard with reusable components, analytics cards, and responsive layouts.',
    tags: ['React', 'Tailwind-inspired CSS', 'responsive']
  },
  {
    title: 'Interactive Portfolio',
    description: 'Modern portfolio landing page with animated sections, a contact call-to-action, and project previews.',
    tags: ['React', 'Vite', 'design']
  },
  {
    title: 'API Integration App',
    description: 'Full-stack-ready app connecting clean UI to external APIs and chart visualizations.',
    tags: ['API', 'JavaScript', 'UX']
  }
];

function App() {
  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="brand">Aissi Samy</div>
        <nav>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div>
            <p className="eyebrow">Developer Portfolio</p>
            <h1>Build modern web experiences with clean React design.</h1>
            <p className="hero-copy">
              I design and develop polished interfaces, APIs, and full-stack experiences with a focus on
              performance, accessibility, and strong visual identity.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">View Projects</a>
              <a className="button button-secondary" href="#contact">Get in Touch</a>
            </div>
          </div>
          <div className="hero-panel">
            <div className="panel-card">
              <p className="panel-label">Latest Work</p>
              <h2>React portfolio template</h2>
              <p>Dark mode layout, performance-first build, and clean section styling for developer showcases.</p>
              <div className="panel-stat">Ready for your next career move</div>
            </div>
          </div>
        </section>

        <section id="about" className="section-card">
          <div className="section-intro">
            <p className="section-eyebrow">About me</p>
            <h2>Front-end developer with a passion for modern UI.</h2>
          </div>
          <p>
            I create developer-focused portfolios and web apps using React, modern tooling, and refined CSS.
            Clean code, strong branding, and a responsive experience are always top priorities.
          </p>
        </section>

        <section id="projects" className="section-grid">
          <div className="section-intro">
            <p className="section-eyebrow">Projects</p>
            <h2>Selected work ready to ship.</h2>
          </div>
          <div className="grid-list">
            {projects.map((project) => (
              <article key={project.title} className="project-card">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section-card compact">
          <div className="section-intro">
            <p className="section-eyebrow">Skills</p>
            <h2>Technologies I work with.</h2>
          </div>
          <div className="skill-grid">
            {[
              'React',
              'JavaScript',
              'Vite',
              'CSS',
              'API Design',
              'Git',
              'PostgreSQL',
              'MariaDB',
              'phpMyAdmin',
              'MySQL Workbench',
              'Network fundamentals',
              'Web app architecture',
              'Mobile app concepts',
              'C#',
              'Swift'
            ].map((skill) => (
              <span key={skill} className="skill-pill">{skill}</span>
            ))}
          </div>
        </section>

        <section id="contact" className="section-card">
          <div className="section-intro">
            <p className="section-eyebrow">Contact</p>
            <h2>Let’s build something together.</h2>
          </div>
          <p>
            Want a professional React portfolio or web product? Reach out with a message and I’ll respond quickly.
          </p>
          <a className="button button-primary" href="mailto:aissisamy@outlook.com">aissisamy@outlook.com</a>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 . Aissi Samy</p>
      </footer>
    </div>
  );
}

export default App;
