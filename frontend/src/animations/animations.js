import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const animateFadeUp = (elementRef) => {
  return gsap.fromTo(
    elementRef,
    { y: 50, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: elementRef,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    }
  );
};

export const animateStaggerCards = (containerRef, cardSelector) => {
  const cards = gsap.utils.toArray(cardSelector, containerRef);
  return gsap.fromTo(
    cards,
    { y: 40, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: containerRef,
        start: 'top 80%',
      },
    }
  );
};

export const animateHeroTimeline = (titleRef, subtitleRef, ctaRef) => {
  const tl = gsap.timeline();
  tl.fromTo(titleRef, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' })
    .fromTo(subtitleRef, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.4')
    .fromTo(ctaRef, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.4');
  return tl;
};
