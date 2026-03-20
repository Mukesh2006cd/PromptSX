import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { animateFadeUp } from '../animations/animations';

const About = () => {
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => animateFadeUp(contentRef.current));
    return () => ctx.revert();
  }, []);

  const contacts = [
    {
      label: 'Email',
      value: 'ms2006cd@gmail.com',
      href: 'mailto:ms2006cd@gmail.com',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      label: 'LinkedIn',
      value: 'mukesh-shukla-b17985383',
      href: 'https://www.linkedin.com/in/mukesh-shukla-b17985383',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
    {
      label: 'GitHub',
      value: 'Mukesh2006cd',
      href: 'https://github.com/Mukesh2006cd',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
        </svg>
      ),
    },
  ];

  const features = [
    { icon: '🚀', text: 'Discover high-quality prompts for ChatGPT, Midjourney, Claude & more' },
    { icon: '🧠', text: 'Built by prompt engineers, for prompt engineers' },
    { icon: '🌐', text: 'Community-driven marketplace — share, like, and comment' },
    { icon: '⚡', text: 'Copy any prompt instantly with one click' },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-20">
      <div ref={contentRef}>

        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500"></div>
            <span className="text-3xl font-bold text-white">PromptSX</span>
          </div>
          <p className="text-zinc-400 text-lg leading-relaxed">
            A community-driven platform to discover, share, and deploy perfectly engineered AI prompts.
          </p>
        </div>

        {/* Features */}
        <div className="space-y-4 mb-16">
          {features.map((f, i) => (
            <div key={i} className="flex items-center gap-4 bg-white/[0.02] border border-white/[0.05] rounded-2xl px-6 py-4">
              <span className="text-2xl">{f.icon}</span>
              <p className="text-zinc-300 text-sm">{f.text}</p>
            </div>
          ))}
        </div>

        {/* Built By */}
        <div className="bg-white/[0.02] border border-white/[0.05] rounded-2xl p-8">
          <h2 className="text-xl font-bold text-white mb-6">Built by</h2>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center text-xl font-bold text-white">M</div>
            <div>
              <p className="text-white font-semibold text-lg">Mukesh Shukla</p>
              <p className="text-zinc-500 text-sm">Full Stack Developer & AI Enthusiast</p>
            </div>
          </div>

          {/* Contact Links */}
          <div className="space-y-3">
            {contacts.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group p-4 rounded-xl border border-white/[0.05] hover:border-violet-500/50 hover:bg-violet-500/5 transition-all duration-300"
              >
                <div className="text-zinc-500 group-hover:text-violet-400 transition-colors">
                  {c.icon}
                </div>
                <div>
                  <p className="text-xs text-zinc-600 uppercase tracking-wider">{c.label}</p>
                  <p className="text-zinc-300 text-sm group-hover:text-white transition-colors">{c.value}</p>
                </div>
                <svg className="w-4 h-4 text-zinc-700 group-hover:text-violet-400 ml-auto transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
