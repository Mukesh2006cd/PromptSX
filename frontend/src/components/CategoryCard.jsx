import React, { useRef } from 'react';
import gsap from 'gsap';

const CategoryCard = ({ title, count }) => {
  const cardRef = useRef(null);

  const handleHover = (isEnter) => {
    gsap.to(cardRef.current, { scale: isEnter ? 1.05 : 1, duration: 0.3, ease: "power2.out" });
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => handleHover(true)}
      onMouseLeave={() => handleHover(false)}
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 cursor-pointer flex flex-col items-center justify-center text-center"
    >
      <h3 className="text-lg font-medium text-slate-100 mb-1">{title}</h3>
      <p className="text-xs text-slate-500">{count} prompts</p>
    </div>
  );
};

export default CategoryCard;
