import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function useScrollReveal(dependencies = []) {
  const { pathname } = useLocation();
  const dependenciesString = dependencies.join(',');

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      const revealElements = document.querySelectorAll('.reveal');
      
      const observerOptions = {
        root: null,
        rootMargin: '0px 0px -10% 0px', // Trigger slightly before entering viewport
        threshold: 0.1
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      }, observerOptions);

      revealElements.forEach(el => {
        // If already revealed, do not re-observe or flash animation
        if (el.classList.contains('revealed')) {
          return;
        }
        observer.observe(el);
      });
    }, 50);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [pathname, dependenciesString]); // Re-run when navigation or serialized filters update
}
