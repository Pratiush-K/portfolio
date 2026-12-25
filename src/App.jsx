import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import ArticleCard from './components/ArticleCard';
import CategorySidebar from './components/CategorySidebar';
import DetailView from './components/DetailView';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import SearchModal from './components/SearchModal';
import { POSTS } from './data/portfolioData';
import { soundEngine } from './utils/soundEngine';

const INITIAL_VISIBLE_COUNT = 5;

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof document !== 'undefined' && document.documentElement.dataset.theme) {
      return document.documentElement.dataset.theme;
    }
    return 'light';
  });
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [activeCategory, setActiveCategory] = useState(null);
  const [activePostSlug, setActivePostSlug] = useState(() => {
    if (typeof window !== 'undefined' && window.location.hash.startsWith('#/post/')) {
      return window.location.hash.replace('#/post/', '');
    }
    return null;
  });
  const [showAll, setShowAll] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('color-mode', theme);
    } catch {
      // ignore storage failure
    }
  }, [theme]);

  useEffect(() => {
    soundEngine.setEnabled(soundEnabled);
  }, [soundEnabled]);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash.startsWith('#/post/')) {
        setActivePostSlug(window.location.hash.replace('#/post/', ''));
      } else {
        setActivePostSlug(null);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleToggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    soundEngine.playToggle(next === 'dark');
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEngine.setEnabled(next);
    if (next) {
      soundEngine.playConfirm();
    }
  };

  const handleSelectPost = (slug) => {
    setActivePostSlug(slug);
    window.location.hash = `#/post/${slug}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = () => {
    setActivePostSlug(null);
    setActiveCategory(null);
    if (window.location.hash) {
      history.pushState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (category) => {
    setActivePostSlug(null);
    setActiveCategory(category);
    if (window.location.hash) {
      history.pushState(null, '', window.location.pathname + window.location.search);
    }
    const target = document.getElementById('main-feed');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activePost = useMemo(
    () => POSTS.find((p) => p.slug === activePostSlug) || null,
    [activePostSlug]
  );

  const filteredPosts = useMemo(() => {
    if (!activeCategory) return POSTS;
    return POSTS.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  const canCollapse = !activeCategory && filteredPosts.length > INITIAL_VISIBLE_COUNT;
  const displayedPosts =
    canCollapse && !showAll ? filteredPosts.slice(0, INITIAL_VISIBLE_COUNT) : filteredPosts;

  return (
    <div id="home">
      <Header
        theme={theme}
        onToggleTheme={handleToggleTheme}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenSearch={() => setSearchOpen(true)}
        onNavigateHome={handleNavigateHome}
        onSelectCategory={handleSelectCategory}
        onSelectPost={handleSelectPost}
      />

      <Hero
        theme={theme}
        onOpenAbout={() => handleSelectPost('about-pratiush-kumar')}
      />

      {activePost ? (
        <DetailView
          post={activePost}
          onBackHome={handleNavigateHome}
          onSelectCategory={handleSelectCategory}
          onSelectPost={handleSelectPost}
        />
      ) : (
        <main id="main-feed" className="max-width-wrapper main-content-grid">
          <section className="newest-column" aria-label="Projects and highlights">
            <div className="section-header-row">
              <h2 className="section-kicker">
                {activeCategory ? `Topic: ${activeCategory}` : 'Projects & Portfolio'}
              </h2>
              {activeCategory && (
                <button
                  type="button"
                  className="clear-filter-btn"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveCategory(null);
                  }}
                >
                  Clear filter
                </button>
              )}
            </div>

            <div className="articles-stack-wrapper">
              <div className="articles-stack">
                {displayedPosts.map((post) => (
                  <ArticleCard
                    key={post.slug}
                    post={post}
                    onSelect={handleSelectPost}
                  />
                ))}
              </div>

              {canCollapse && (
                <div className="show-more-fade-container" data-collapsed={!showAll}>
                  <button
                    type="button"
                    className="squish-btn"
                    onClick={() => {
                      soundEngine.playPop(showAll ? 460 : 620);
                      setShowAll((prev) => !prev);
                    }}
                  >
                    <span className="squish-btn-cap" aria-hidden="true">
                      <ChevronDown
                        size={18}
                        strokeWidth={2.5}
                        style={{
                          transform: showAll ? 'rotate(180deg)' : 'rotate(0deg)',
                        }}
                      />
                    </span>
                    <span className="squish-btn-label">
                      {showAll ? 'Show less' : 'Show more'}
                    </span>
                  </button>
                </div>
              )}
            </div>
          </section>

          <CategorySidebar
            activeCategory={activeCategory}
            onSelectCategory={handleSelectCategory}
            onSelectPost={handleSelectPost}
          />
        </main>
      )}

      <Footer
        theme={theme}
        onToggleTheme={handleToggleTheme}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenSearch={() => setSearchOpen(true)}
        onNavigateHome={handleNavigateHome}
        onSelectCategory={handleSelectCategory}
        onSelectPost={handleSelectPost}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectPost={handleSelectPost}
      />
    </div>
  );
}
