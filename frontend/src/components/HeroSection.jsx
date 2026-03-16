import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { animateHeroTimeline } from '../animations/animations';

const HeroSection = () => {
  const titleRef = useRef(null);
  const subRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      animateHeroTimeline(titleRef.current, subRef.current, ctaRef.current);
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="relative min-h-[85vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      
      {/* Massive Aurora Glow Background */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-br from-violet-600/30 via-fuchsia-600/20 to-cyan-600/30 blur-[120px] rounded-[100%] pointer-events-none opacity-70 mix-blend-screen"></div>
      
      {/* Decorative Top Pill */}
      <div className="mb-8 relative z-10">
        <span className="bg-white/[0.05] border border-white/[0.1] backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase text-violet-300 shadow-[0_0_15px_rgba(139,92,246,0.2)]">
          PromptX v2.0 is live
        </span>
      </div>

      <h1 ref={titleRef} className="text-6xl md:text-8xl font-extrabold tracking-tighter text-white mb-6 max-w-5xl relative z-10 leading-[1.1]">
        Engineer the perfect <br/>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400">
          AI interactions.
        </span>
      </h1>
      
      <p ref={subRef} className="text-lg md:text-xl text-zinc-400 mb-12 max-w-2xl relative z-10 font-light">
        The premium social marketplace for creators. Discover, save, and deploy perfectly engineered prompts for ChatGPT, Midjourney, and Claude.
      </p>
      
      <div ref={ctaRef} className="flex flex-col sm:flex-row gap-6 relative z-10 items-center">
        {/* Glowing Gradient Button Effect */}
        <Link to="/explore" className="relative group p-[2px] rounded-full overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 opacity-70 group-hover:opacity-100 transition-opacity duration-300 rounded-full blur-sm"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 rounded-full"></div>
          <div className="relative bg-[#030014] px-8 py-3.5 rounded-full flex items-center gap-2 group-hover:bg-opacity-0 transition-all duration-300">
            <span className="font-semibold text-white tracking-wide">Start Exploring</span>
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          </div>
        </Link>
        
        <Link to="/create" className="text-zinc-300 hover:text-white font-medium px-8 py-3 rounded-full transition-colors border border-white/10 hover:border-white/30 hover:bg-white/5 backdrop-blur-sm">
          Share a Prompt
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;