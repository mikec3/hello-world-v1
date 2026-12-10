import { useState } from 'react';

const pages = {
  home: {
    label: 'Home',
    content: 'Hello!',
  },
  about: {
    label: 'About',
    content: 'This is a sample example of how to create a website with Claude Code',
  },
  contact: {
    label: 'Contact',
    content: "Don't",
  },
};

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const page = pages[activePage];

  return (
    <main className="site-shell" id="home">
      <header className="site-header">
        <a
          className="wordmark"
          href="#home"
          aria-label="Hello World home"
          onClick={() => setActivePage('home')}
        >
          <span className="wordmark-mark" aria-hidden="true">H</span>
          <span>HELLO WORLD</span>
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          {Object.entries(pages).map(([id, item], index) => (
            <button
              className={`nav-link${activePage === id ? ' is-active' : ''}`}
              type="button"
              key={id}
              aria-current={activePage === id ? 'page' : undefined}
              onClick={() => setActivePage(id)}
            >
              <span className="nav-index">0{index + 1}</span>
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <section className="page-content" aria-live="polite" key={activePage}>
        <p className="eyebrow">A small beginning <span> / </span> {page.label}</p>
        <h1 className={activePage === 'about' ? 'about-heading' : ''}>{page.content}</h1>
        <div className="page-rule" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </section>

      <footer className="site-footer">
        <span>BUILT WITH REACT + VITE</span>
        <span>01 — 03</span>
      </footer>
    </main>
  );
}