import { useEffect, useRef, useState } from 'react';

interface ParallaxOptions {
  speed?: number;
  disabled?: boolean;
}

export function useParallax(options: ParallaxOptions = {}) {
  const { speed = 0.5, disabled = false } = options;
  const elementRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const rafRef = useRef<number>();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (disabled || prefersReducedMotion) {
      return;
    }

    const handleScroll = () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }

      rafRef.current = requestAnimationFrame(() => {
        if (elementRef.current) {
          const rect = elementRef.current.getBoundingClientRect();
          const scrolled = window.scrollY;
          const elementTop = rect.top + scrolled;
          const windowHeight = window.innerHeight;
          
          // Only calculate parallax when element is in viewport
          if (scrolled + windowHeight > elementTop && scrolled < elementTop + rect.height) {
            const parallaxOffset = (scrolled - elementTop) * speed;
            setOffset(parallaxOffset);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial calculation

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [speed, disabled]);

  return { elementRef, offset };
}
