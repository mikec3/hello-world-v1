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
  },
};

function ContactForm() {
  const [status, setStatus] = useState('idle');
  const [submittedName, setSubmittedName] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();

    if (!name || !message) {
      setStatus('error');
      return;
    }

    setSubmittedName(name);
    setStatus('success');
  }

  return (
    <div className="contact-content">
      <h1 className="contact-heading">Say hello.</h1>
      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <label className="contact-field" htmlFor="contact-name">
          Your name
          <input id="contact-name" name="name" type="text" maxLength="80" required />
        </label>
        <label className="contact-field" htmlFor="contact-message">
          Your message
          <textarea id="contact-message" name="message" rows="5" maxLength="1000" required />
        </label>
        {status === 'error' && (
          <p className="contact-feedback is-error" role="alert">
            Please enter both your name and a message.
          </p>
        )}
        <button className="contact-submit" type="submit">Send message</button>
        {status === 'success' && (
          <p className="contact-feedback" role="status">
            Thanks, {submittedName}. This demo does not send or store messages yet.
          </p>
        )}
      </form>
    </div>
  );
}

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
          {Object.entries(pages).map(([id, item]) => (
            <button
              className={`nav-link${activePage === id ? ' is-active' : ''}`}
              type="button"
              key={id}
              aria-current={activePage === id ? 'page' : undefined}
              onClick={() => setActivePage(id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <section className="page-content" aria-live="polite" key={activePage}>
        <p className="eyebrow">A small beginning <span> / </span> {page.label}</p>
        {activePage === 'contact' ? (
          <ContactForm />
        ) : (
          <>
            <h1 className={activePage === 'about' ? 'about-heading' : ''}>{page.content}</h1>
            <div className="page-rule" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </>
        )}
      </section>

      <footer className="site-footer">
        <span>BUILT WITH REACT + VITE</span>
        <span>01 — 03</span>
      </footer>
    </main>
  );
}