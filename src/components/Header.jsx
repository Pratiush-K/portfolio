import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Github,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Search,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { CATEGORIES, POSTS, PROFILE } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

export function Wordmark({ onClick }) {
  return (
    <a
      href="#home"
      className="wordmark-link"
      onClick={(e) => {
        e.preventDefault();
        soundEngine.playClick();
        onClick?.();
      }}
      aria-label="Pratiush Kumar home"
    >
      <span className="wordmark-left">{PROFILE.firstName}</span>
      <span className="wordmark-glyph" aria-hidden="true">
        <svg width="8" height="22" viewBox="0 0 8 22" fill="none">
          <circle cx="4" cy="12.5" r="2.6" fill="currentColor" />
        </svg>
      </span>
      <span className="wordmark-right">{PROFILE.lastName}</span>
    </a>
  );
}

export default function Header({
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
  onOpenSearch,
  onNavigateHome,
  onSelectCategory,
  onSelectPost,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(null); // 'categories' | 'projects' | 'education' | null
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenSearch();
      }
    };
    const onClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [onOpenSearch]);

  const toggleMenu = (key) => {
    soundEngine.playClick();
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  const projectPosts = POSTS.filter((p) => p.kind === 'Project' || p.kind === 'Team & Experience');

  return (
    <>
      <div className="site-header-outer" data-scrolled={scrolled}>
        <div className="header-blocker" aria-hidden="true" />
        <div className="max-width-wrapper">
          <div className="site-header-inner-wrap">
            <header className="site-header">
              <div className="header-left" ref={navRef}>
                <Wordmark
                  onClick={() => {
                    setOpenMenu(null);
                    onNavigateHome();
                  }}
                />

                <nav className="desktop-nav" aria-label="Main navigation">
                  {/* Categories */}
                  <div className="nav-item-wrapper">
                    <button
                      type="button"
                      className="nav-link-btn"
                      aria-expanded={openMenu === 'categories'}
                      onClick={() => toggleMenu('categories')}
                    >
                      Categories
                      <ChevronDown size={15} className="nav-chevron" />
                    </button>
                    {openMenu === 'categories' && (
                      <div className="nav-popover" role="menu">
                        <div className="popover-grid">
                          {CATEGORIES.map((cat) => (
                            <button
                              key={cat}
                              type="button"
                              className="popover-item"
                              onClick={() => {
                                soundEngine.playPop(580);
                                setOpenMenu(null);
                                onSelectCategory(cat);
                              }}
                            >
                              <span>{cat}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Projects */}
                  <div className="nav-item-wrapper">
                    <button
                      type="button"
                      className="nav-link-btn"
                      aria-expanded={openMenu === 'projects'}
                      onClick={() => toggleMenu('projects')}
                    >
                      Projects
                      <ChevronDown size={15} className="nav-chevron" />
                    </button>
                    {openMenu === 'projects' && (
                      <div className="nav-popover" style={{ minWidth: '370px' }} role="menu">
                        <div className="popover-single">
                          {projectPosts.map((post) => (
                            <button
                              key={post.slug}
                              type="button"
                              className="popover-item"
                              onClick={() => {
                                soundEngine.playPop(600);
                                setOpenMenu(null);
                                onSelectPost(post.slug);
                              }}
                            >
                              <div>
                                <div>{post.title}</div>
                                <span className="popover-item-sub">{post.subtitle}</span>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Education */}
                  <div className="nav-item-wrapper">
                    <button
                      type="button"
                      className="nav-link-btn"
                      aria-expanded={openMenu === 'education'}
                      onClick={() => toggleMenu('education')}
                    >
                      Education
                      <ChevronDown size={15} className="nav-chevron" />
                    </button>
                    {openMenu === 'education' && (
                      <div className="nav-popover" style={{ minWidth: '330px' }} role="menu">
                        <div className="popover-single">
                          <button
                            type="button"
                            className="popover-item"
                            onClick={() => {
                              soundEngine.playPop(580);
                              setOpenMenu(null);
                              onSelectPost('education-and-schooling');
                            }}
                          >
                            <div>
                              <div>RIT (MSRIT) &amp; Schooling</div>
                              <span className="popover-item-sub">
                                First-year engineering · Satluj Public School, Panchkula
                              </span>
                            </div>
                          </button>
                          <button
                            type="button"
                            className="popover-item"
                            onClick={() => {
                              soundEngine.playPop(580);
                              setOpenMenu(null);
                              onSelectPost('team-edhitha-msrit-ics');
                            }}
                          >
                            <div>
                              <div>Team Edhitha, MSRIT 🚁</div>
                              <span className="popover-item-sub">
                                Imagery &amp; Cyber Systems (ICS) UAS subteam
                              </span>
                            </div>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* About */}
                  <button
                    type="button"
                    className="nav-link-btn nav-link-about"
                    onClick={() => {
                      soundEngine.playClick();
                      setOpenMenu(null);
                      onSelectPost('about-pratiush-kumar');
                    }}
                  >
                    About
                  </button>
                </nav>
              </div>

              {/* Utility Icon Bar */}
              <div className="header-actions">
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Search portfolio"
                  title="Search (Ctrl+K)"
                  onClick={() => {
                    soundEngine.playClick();
                    onOpenSearch();
                  }}
                >
                  <Search size={19} strokeWidth={2} />
                </button>

                <button
                  type="button"
                  className="icon-btn"
                  aria-label={soundEnabled ? 'Disable sounds' : 'Enable sounds'}
                  title={soundEnabled ? 'Disable sounds' : 'Enable sounds'}
                  onClick={onToggleSound}
                >
                  {soundEnabled ? <Volume2 size={19} strokeWidth={2} /> : <VolumeX size={19} strokeWidth={2} />}
                </button>

                <button
                  type="button"
                  className="icon-btn"
                  aria-label={theme === 'dark' ? 'Activate light mode' : 'Activate dark mode'}
                  title={theme === 'dark' ? 'Activate light mode' : 'Activate dark mode'}
                  onClick={onToggleTheme}
                >
                  {theme === 'dark' ? <Sun size={19} strokeWidth={2} /> : <Moon size={19} strokeWidth={2} />}
                </button>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="icon-btn"
                  aria-label="Email Pratiush Kumar"
                  title={`Email ${PROFILE.email}`}
                  onClick={() => soundEngine.playClick()}
                >
                  <Mail size={19} strokeWidth={2} />
                </a>

                <button
                  type="button"
                  className="icon-btn mobile-menu-btn"
                  aria-label="Toggle menu"
                  onClick={() => {
                    soundEngine.playClick();
                    setMobileOpen(true);
                  }}
                >
                  <Menu size={21} strokeWidth={2} />
                </button>
              </div>
            </header>
          </div>
        </div>
      </div>

      {/* Mobile Full-screen Drawer */}
      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
              <Wordmark
                onClick={() => {
                  setMobileOpen(false);
                  onNavigateHome();
                }}
              />
              <button
                type="button"
                className="icon-btn"
                aria-label="Close menu"
                onClick={() => {
                  soundEngine.playClick();
                  setMobileOpen(false);
                }}
              >
                <X size={24} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {POSTS.map((post) => (
                <button
                  key={post.slug}
                  type="button"
                  className="popover-item"
                  style={{ fontSize: '1.125rem', padding: '12px 8px' }}
                  onClick={() => {
                    soundEngine.playClick();
                    setMobileOpen(false);
                    onSelectPost(post.slug);
                  }}
                >
                  {post.title}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 16, paddingTop: 24, borderTop: '1px solid var(--color-gray-200)' }}>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub">
              <Github size={20} />
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>
            <a href={`mailto:${PROFILE.email}`} className="icon-btn" aria-label="Email">
              <Mail size={20} />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
