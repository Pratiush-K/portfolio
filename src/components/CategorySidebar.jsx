import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES, POPULAR_SLUGS, POSTS } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

export default function CategorySidebar({
  activeCategory,
  onSelectCategory,
  onSelectPost,
}) {
  const popularPosts = POPULAR_SLUGS.map((slug) => POSTS.find((p) => p.slug === slug)).filter(Boolean);

  return (
    <>
      <aside className="categories-column" aria-label="Browse by category">
        <h2 className="section-kicker">Browse By Category</h2>
        <div className="category-pills-cloud">
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                className="category-pill"
                aria-pressed={isSelected}
                onClick={() => {
                  soundEngine.playPop(isSelected ? 460 : 610);
                  onSelectCategory(isSelected ? null : category);
                }}
              >
                {category}
              </button>
            );
          })}
        </div>
      </aside>

      <aside className="popular-column" aria-label="Popular content">
        <div className="popular-sticky">
          <h2 className="section-kicker">Popular Content</h2>
          <ol className="popular-list">
            {popularPosts.map((post) => (
              <li key={post.slug}>
                <button
                  type="button"
                  className="popular-item-btn"
                  onClick={() => {
                    soundEngine.playPop(580);
                    onSelectPost(post.slug);
                  }}
                >
                  <ArrowRight size={19} strokeWidth={2.2} className="popular-arrow" />
                  <span>{post.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </aside>
    </>
  );
}
