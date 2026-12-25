import React from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react';
import { POSTS } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

export default function DetailView({
  post,
  onBackHome,
  onSelectCategory,
  onSelectPost,
}) {
  if (!post) return null;

  const relatedPosts = POSTS.filter((p) => p.slug !== post.slug).slice(0, 4);

  return (
    <main className="max-width-wrapper detail-view-container">
      <div className="detail-article-grid">
        <article>
          <button
            type="button"
            className="back-home-btn"
            onClick={() => {
              soundEngine.playClick();
              onBackHome();
            }}
          >
            <ArrowLeft size={16} strokeWidth={2.4} />
            Back to all work
          </button>

          <p className="section-kicker" style={{ marginBottom: '0.75rem' }}>
            {post.kind}
          </p>

          <h1 className="detail-title">{post.title}</h1>

          {post.subtitle && <p className="detail-subtitle">{post.subtitle}</p>}

          {(post.liveUrl || post.githubUrl) && (
            <div className="detail-actions-bar">
              {post.liveUrl && (
                <a
                  href={post.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="detail-cta-link"
                  onClick={() => soundEngine.playConfirm()}
                >
                  <ExternalLink size={16} />
                  Visit Live Website
                </a>
              )}
              {post.githubUrl && (
                <a
                  href={post.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="detail-cta-link detail-cta-secondary"
                  onClick={() => soundEngine.playClick()}
                >
                  <Github size={16} />
                  View Source on GitHub
                </a>
              )}
            </div>
          )}

          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="detail-h2">{section.heading}</h2>

              {section.paragraphs?.map((para, idx) => (
                <p key={idx} className="detail-paragraph">
                  {para}
                </p>
              ))}

              {section.bullets && (
                <ul className="detail-bullets">
                  {section.bullets.map((item) => (
                    <li key={item.label}>
                      <strong>{item.label}:</strong> {item.text}
                    </li>
                  ))}
                </ul>
              )}

              {section.callout && <blockquote className="detail-callout">{section.callout}</blockquote>}
            </section>
          ))}
        </article>

        <aside className="detail-sidebar-card" aria-label="Details sidebar">
          <div>
            <h2 className="section-kicker" style={{ marginBottom: '1rem' }}>
              Categories
            </h2>
            <div className="category-pills-cloud">
              {post.categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className="category-pill"
                  onClick={() => {
                    soundEngine.playPop(580);
                    onSelectCategory(cat);
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {post.techTags && post.techTags.length > 0 && (
            <div>
              <h2 className="section-kicker" style={{ marginBottom: '1rem' }}>
                Stack &amp; Focus
              </h2>
              <div className="category-pills-cloud">
                {post.techTags.map((tag) => (
                  <span key={tag} className="inline-code-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 className="section-kicker" style={{ marginBottom: '1rem' }}>
              More to Explore
            </h2>
            <ul className="popular-list" style={{ marginLeft: 0 }}>
              {relatedPosts.map((rel) => (
                <li key={rel.slug}>
                  <button
                    type="button"
                    className="popular-item-btn"
                    style={{ fontSize: '1rem' }}
                    onClick={() => {
                      soundEngine.playPop(580);
                      onSelectPost(rel.slug);
                    }}
                  >
                    <ArrowRight size={17} strokeWidth={2.2} className="popular-arrow" />
                    <span>{rel.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}
