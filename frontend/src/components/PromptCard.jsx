import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';

const PromptCard = ({ id, title, preview, tags, likes = 0, content }) => {
  const cardRef = useRef(null);
  const borderRef = useRef(null);

  const handleMouseEnter = () => {
    gsap.to(cardRef.current, { y: -4, duration: 0.3, ease: 'power2.out' });
    gsap.to(borderRef.current, { opacity: 1, duration: 0.3 });
  };
  const handleMouseLeave = () => {
    gsap.to(cardRef.current, { y: 0, duration: 0.3, ease: 'power2.out' });
    gsap.to(borderRef.current, { opacity: 0, duration: 0.3 });
  };

  const handleCopy = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(content || '');
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group relative bg-white/[0.02] backdrop-blur-xl rounded-2xl p-6 flex flex-col h-full border border-white/[0.05] overflow-hidden"
    >
      <div ref={borderRef} className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 opacity-0"></div>

      <Link to={`/prompt/${id}`} className="flex-grow z-10">
        <h3 className="text-xl font-semibold text-white mb-2 tracking-tight group-hover:text-violet-300 transition-colors">{title}</h3>
        <p className="text-sm text-zinc-400 line-clamp-3 mb-6 font-light leading-relaxed">{preview}</p>
      </Link>

      <div className="flex flex-wrap gap-2 mb-6 z-10">
        {tags?.map((tag, i) => (
          <span key={i} className="text-xs font-medium text-zinc-300 bg-white/[0.05] border border-white/[0.1] px-3 py-1 rounded-full">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex justify-between items-center pt-5 border-t border-white/[0.05] z-10">
        <span className="text-zinc-500 flex items-center gap-1.5 text-sm font-medium">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" /></svg>
          {likes}
        </span>
        <button
          onClick={handleCopy}
          className="text-xs font-semibold tracking-wide uppercase text-white hover:text-black bg-white/[0.05] hover:bg-white border border-white/[0.1] px-4 py-2 rounded-full transition-all duration-300"
        >
          Copy
        </button>
      </div>
    </div>
  );
};

export default PromptCard;
