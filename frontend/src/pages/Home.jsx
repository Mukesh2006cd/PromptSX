import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import HeroSection from '../components/HeroSection';
import TrendingPrompts from '../components/TrendingPrompts';
import CategoryCard from '../components/CategoryCard';
import { animateFadeUp } from '../animations/animations';

const Home = () => {
  const catSectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      animateFadeUp(catSectionRef.current);
    });
    return () => ctx.revert();
  }, []);

  return (
    <div>
      <HeroSection />
      <TrendingPrompts />

      <section ref={catSectionRef} className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-slate-900/30 rounded-3xl mb-20">
        <h2 className="text-2xl font-bold text-slate-100 mb-8 text-center">Explore Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          <CategoryCard title="Coding" count="1,204" />
          <CategoryCard title="Design" count="843" />
          <CategoryCard title="Marketing" count="2,100" />
          <CategoryCard title="Writing" count="3,402" />
          <CategoryCard title="SEO" count="512" />
        </div>
      </section>
    </div>
  );
};

export default Home;
