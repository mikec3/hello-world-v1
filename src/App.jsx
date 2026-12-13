import { useState } from 'react';
import { saveContactMessage } from './firebase.js';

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

  async function handleSubmit(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    const name = String(formData.get('name') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();
    const website = String(formData.get('website') ?? '').trim();

    if (!name || !message || name.length > 80 || message.length > 1000) {
      setStatus('validation-error');
      return;
    }

    setStatus('submitting');

    try {
      await saveContactMessage({ name, message, website });
      formElement.reset();
      setSubmittedName(name);
      setStatus('success');
    } catch {
      setStatus(import.meta.env.VITE_FIREBASE_PROJECT_ID ? 'error' : 'not-configured');
    }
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
        <input
          className="contact-honeypot"
          name="website"
          type="text"
          tabIndex="-1"
          autoComplete="off"
          aria-hidden="true"
        />
        {status === 'validation-error' && (
          <p className="contact-feedback is-error" role="alert">
            Please enter both your name and a message. Check the field limits and try again.
          </p>
        )}
        {(status === 'error' || status === 'not-configured') && (
          <p className="contact-feedback is-error" role="alert">
            {status === 'not-configured'
              ? 'The contact service is not configured yet.'
              : "We couldn't save your message. Please try again later."}
          </p>
        )}
        <button className="contact-submit" type="submit" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Saving...' : 'Send message'}
        </button>
        {status === 'success' && (
          <p className="contact-feedback" role="status">
            Thanks, {submittedName}. Your message was saved.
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