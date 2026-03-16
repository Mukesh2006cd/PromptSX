import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { animateFadeUp } from '../animations/animations';

const About = () => {
  const contentRef = useRef(null);

  useEffect(() => {
    gsap.context(() => animateFadeUp(contentRef.current));
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center">
      <div ref={contentRef}>
        <h1 className="text-4xl font-bold text-white mb-6">About PromptX</h1>
        <p className="text-lg text-slate-400 leading-relaxed mb-8">
          PromptX is a community-driven platform designed to democratize AI interaction.
          As AI models become more complex, the quality of the output depends heavily on the quality of the input.
          We built this marketplace for creators, developers, and thinkers to share their most effective prompts, saving everyone time and maximizing AI utility.
        </p>
      </div>
    </div>
  );
};

export default About;
