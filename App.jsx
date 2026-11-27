import React from 'react';
import './App.css';

// Add your documents to public/documents, then update these hrefs if their names differ.
const modules = [
  { number: '01', title: 'Module 1', href: '/file/module 1.pdf' },
  { number: '02', title: 'Module 2', href: '/file/module-2.pdf' },
  { number: '03', title: 'Module 3', href: '/file/mod 3 and 4.pdf' },
  { number: '04', title: 'Module 4', href: '/file/mod 3 and 4.pdf' },
];

function App() {
  const match = window.location.pathname.match(/^\/module-(\d+)\/?$/);
  const selectedModule = match ? modules.find((module) => module.number === match[1].padStart(2, '0')) : null;

  if (selectedModule) {
    return (
      <main className="module-page">
        <header className="site-header">
          <a className="wordmark" href="/">OPERATION<span>—</span>JAVA</a>
          <a className="back-link" href="/">← All modules</a>
        </header>
        <section className="module-content">
          <p className="eyebrow">Study guide · {selectedModule.number} / 04</p>
          <h1>{selectedModule.title}<br /><span>{selectedModule.subtitle}</span></h1>
          <p className="module-lede">Build your Java skills one concept at a time. Start with the lessons below, then practice what you’ve learned.</p>
        </section>
      </main>
    );
  }

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home">OPERATION<span>—</span>JAVA</a>
        <nav className="main-nav" aria-label="Main navigation">
        </nav>
      </header>
      <section className="hero" id="home">
        <div className="hero-copy">
         <h1>OPERATION-<br /><span>JAVA</span></h1> 
          <a className="primary-link" href="#modules">Explore the modules <span aria-hidden="true">↓</span></a>
        </div>
        <div className="coffee-art" role="img" aria-label="Illustration of a steaming cup of coffee">
          <span className="coffee-sun" />
          <span className="coffee-steam steam-one" />
          <span className="coffee-steam steam-two" />
          <span className="coffee-cup"><span className="coffee-liquid" /></span>
          <span className="coffee-handle" />
          <span className="coffee-saucer" />

        </div>
      </section>
      <section className="modules-section" id="modules">
        <div className="module-grid">
          {modules.map((module) => (
            <a className="module-card" href={module.href} key={module.number} target="_blank" rel="noreferrer">
              <span className="module-number">{module.number} / 04</span>
              <span className="module-icon" aria-hidden="true"></span>
              <span className="module-card-bottom"><strong>{module.title}</strong><span>{module.subtitle}</span></span>
              <span className="module-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
