import React, { useState } from 'react';
import { ArrowRight, Check, Github, Linkedin, Mail, Moon, Search, Sun, Volume2, VolumeX } from 'lucide-react';
import { CATEGORIES, POSTS, PROFILE } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';
import { Wordmark } from './Header';

export default function Footer({
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
  onOpenSearch,
  onNavigateHome,
  onSelectCategory,
  onSelectPost,
}) {
  const [messageInput, setMessageInput] = useState('');
  const [sentFeedback, setSentFeedback] = useState(false);

  const handleQuickNote = (e) => {
    e.preventDefault();
    soundEngine.playConfirm();
    const subject = encodeURIComponent('Hello Pratiush — From your portfolio');
    const body = encodeURIComponent(messageInput.trim() || 'Hi Pratiush, I checked out your portfolio and would love to connect!');
    window.open(`mailto:${PROFILE.email}?subject=${subject}&body=${body}`, '_self');
    setSentFeedback(true);
    setTimeout(() => setSentFeedback(false), 3000);
  };

  return (
    <footer className="site-footer">
      {/* Back Cloud Layers */}
      <svg
        className="footer-wave-divider footer-wave-back"
        viewBox="0 0 1440 165"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="cloud-fill-500"
          d="M0,0 L1440,0 L1440,115 C1320,152 1190,122 1040,145 C890,168 770,110 610,136 C450,162 310,112 160,138 C75,152 25,138 0,126 Z"
        />
        <path
          className="cloud-fill-400"
          d="M0,0 L1440,0 L1440,94 C1310,130 1165,98 1015,122 C865,146 740,86 585,112 C430,138 295,88 145,114 C65,128 20,112 0,102 Z"
        />
      </svg>

      {/* Upside-down Mascot Peeking Over the Horizon */}
      <div className="footer-mascot-peek" aria-hidden="true">
        <img
          src="/images/mascot-light.webp"
          alt=""
          className="mascot-img mascot-img-light"
          draggable="false"
        />
        <img
          src="/images/mascot-dark.webp"
          alt=""
          className="mascot-img mascot-img-dark"
          draggable="false"
        />
      </div>

      {/* Foreground Horizon Cloud Layers (masking mascot's upper legs/waist) */}
      <svg
        className="footer-wave-divider footer-wave-front"
        viewBox="0 0 1440 165"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="cloud-fill-100"
          d="M0,0 L1440,0 L1440,68 C1305,104 1150,72 995,96 C840,120 715,62 560,88 C405,114 270,66 130,90 C55,104 15,86 0,76 Z"
        />
        <path
          className="cloud-fill-bg"
          d="M0,0 L1440,0 L1440,42 C1285,78 1125,44 970,68 C815,92 690,34 535,60 C380,86 245,40 115,64 C48,76 14,58 0,48 Z"
        />
      </svg>

      <div className="max-width-wrapper footer-inner">
        <div className="footer-intro">
          <Wordmark onClick={onNavigateHome} />
          <p className="footer-motto">👀 {PROFILE.motto}</p>
        </div>

        <div className="footer-email">
          <p className="footer-email-prompt">
            Say hello or reach out about AI/ML, Quant Finance, Quantum Computing, or collaborations.
          </p>
          <form className="footer-input-box" onSubmit={handleQuickNote}>
            <input
              type="text"
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              placeholder={`Message ${PROFILE.email}`}
              aria-label="Write a quick message to Pratiush Kumar"
            />
            <button type="submit" className="footer-submit-btn" aria-label="Send email to Pratiush">
              {sentFeedback ? <Check size={17} strokeWidth={2.5} /> : <ArrowRight size={17} strokeWidth={2.5} />}
            </button>
          </form>
        </div>

        <div className="footer-links-area">
          <div className="footer-links-grid">
            <div>
              <h3 className="footer-col-heading">Browse By Topic</h3>
              <div className="footer-subgrid">
                {CATEGORIES.slice(0, 8).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className="footer-link-btn"
                    onClick={() => {
                      soundEngine.playClick();
                      onSelectCategory(cat);
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="footer-col-heading">Projects &amp; Work</h3>
              <ul className="footer-list">
                {POSTS.slice(0, 4).map((post) => (
                  <li key={post.slug}>
                    <button
                      type="button"
                      className="footer-link-btn"
                      onClick={() => {
                        soundEngine.playClick();
                        onSelectPost(post.slug);
                      }}
                    >
                      {post.title.split(':')[0].split('—')[0].trim()}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="footer-col-heading">General</h3>
              <ul className="footer-list">
                <li>
                  <button
                    type="button"
                    className="footer-link-btn"
                    onClick={() => {
                      soundEngine.playClick();
                      onSelectPost('about-pratiush-kumar');
                    }}
                  >
                    About Me
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="footer-link-btn"
                    onClick={() => {
                      soundEngine.playClick();
                      onSelectPost('education-and-schooling');
                    }}
                  >
                    Education
                  </button>
                </li>
                <li>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="footer-link-btn"
                    onClick={() => soundEngine.playClick()}
                  >
                    Contact
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="footer-link-btn"
                  >
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom-icons">
            <button type="button" className="icon-btn" aria-label="Search" onClick={onOpenSearch}>
              <Search size={18} />
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label={soundEnabled ? 'Disable sounds' : 'Enable sounds'}
              onClick={onToggleSound}
            >
              {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label={theme === 'dark' ? 'Activate light mode' : 'Activate dark mode'}
              onClick={onToggleTheme}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a
              href={`mailto:${PROFILE.email}`}
              className="icon-btn"
              aria-label="Email Pratiush"
              title={PROFILE.email}
            >
              <Mail size={18} />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label="GitHub profile"
            >
              <Github size={18} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        <div className="footer-legal">
          <div>© 2026 {PROFILE.name}. All rights reserved.</div>
          <div className="footer-legal-links">
            <span>{PROFILE.institution}</span>
            <span>·</span>
            <a href={`mailto:${PROFILE.email}`} className="footer-link-btn" style={{ fontSize: '0.75rem' }}>
              {PROFILE.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
