import React from 'react';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export default function ArticleCard({ post, onSelect }) {
  return (
    <article className="article-card">
      <button
        type="button"
        className="article-card-overlay-btn"
        aria-label={`Read more about ${post.title}`}
        onClick={() => {
          soundEngine.playPop(580);
          onSelect(post.slug);
        }}
      />

      <h3 className="article-card-title">{post.title}</h3>

      {post.subtitle && <p className="article-card-subtitle">{post.subtitle}</p>}

      <p className="article-card-excerpt">{post.excerpt}</p>

      <div className="article-card-footer-row">
        <span className="read-more-inline">
          Read more
          <ArrowRight size={17} strokeWidth={2.4} className="read-more-arrow" />
        </span>

        {(post.liveUrl || post.githubUrl) && (
          <div className="card-direct-links">
            {post.liveUrl && (
              <a
                href={post.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="card-direct-link"
                onClick={(e) => {
                  e.stopPropagation();
                  soundEngine.playClick();
                }}
              >
                <ExternalLink size={14} />
                Live site
              </a>
            )}
            {post.githubUrl && (
              <a
                href={post.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="card-direct-link"
                onClick={(e) => {
                  e.stopPropagation();
                  soundEngine.playClick();
                }}
              >
                <Github size={14} />
                GitHub
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
