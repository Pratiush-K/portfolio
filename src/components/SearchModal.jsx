import React, { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { POSTS } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

export default function SearchModal({ isOpen, onClose, onSelectPost }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();
  const matches = POSTS.filter((post) => {
    if (!q) return true;
    const haystack = [
      post.title,
      post.subtitle,
      post.excerpt,
      post.kind,
      ...(post.categories || []),
      ...(post.techTags || []),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });

  return (
    <div
      className="search-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Search portfolio"
      onClick={onClose}
    >
      <div className="search-modal" onClick={(e) => e.stopPropagation()}>
        <div className="search-input-row">
          <Search size={18} style={{ color: 'var(--color-gray-700)', flexShrink: 0 }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, AI/ML, Quantum, ROS 2, education..."
            aria-label="Search query"
          />
          <button
            type="button"
            className="icon-btn"
            aria-label="Close search"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="search-results-list">
          {matches.length === 0 ? (
            <p style={{ padding: '16px', margin: 0, color: 'var(--color-gray-700)', fontSize: '0.9375rem' }}>
              No matching entries for “{query}”.
            </p>
          ) : (
            matches.map((post) => (
              <button
                key={post.slug}
                type="button"
                className="search-result-btn"
                onClick={() => {
                  soundEngine.playPop(580);
                  onSelectPost(post.slug);
                  onClose();
                }}
              >
                <span className="search-result-title">{post.title}</span>
                <span className="search-result-meta">
                  {post.kind} · {post.categories.join(', ')}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
