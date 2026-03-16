import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import PromptCard from './PromptCard';
import { animateStaggerCards } from '../animations/animations';
import { api } from '../api';

const TrendingPrompts = () => {
  const containerRef = useRef(null);
  const [prompts, setPrompts] = useState([]);

  useEffect(() => {
    api.getTrendingPrompts()
      .then((data) => setPrompts(data.prompts))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (prompts.length > 0) {
      const ctx = gsap.context(() => {
        animateStaggerCards(containerRef.current, '.prompt-card');
      }, containerRef);
      return () => ctx.revert();
    }
  }, [prompts]);

  if (prompts.length === 0) return null;

  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-bold text-slate-100 mb-8">Trending This Week</h2>
      <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {prompts.map((p) => (
          <div key={p._id} className="prompt-card">
            <PromptCard
              id={p._id}
              title={p.title}
              preview={p.description}
              tags={p.tags}
              likes={p.likeCount}
              content={p.content}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrendingPrompts;
