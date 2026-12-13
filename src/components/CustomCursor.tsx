import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced || !ringRef.current) return;

    const ring = ringRef.current;
    gsap.set(ring, { xPercent: -50, yPercent: -50, opacity: 0 });

    const xTo = gsap.quickTo(ring, 'x', { duration: 0.22, ease: 'power3.out' });
    const yTo = gsap.quickTo(ring, 'y', { duration: 0.22, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      gsap.to(ring, { opacity: 1, duration: 0.2, overwrite: 'auto' });
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const onEnterInteractive = () => {
      gsap.to(ring, { scale: 1.6, duration: 0.2, ease: 'power2.out' });
    };

    const onLeaveInteractive = () => {
      gsap.to(ring, { scale: 1, duration: 0.2, ease: 'power2.out' });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    const interactives = document.querySelectorAll('a, button');
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', onEnterInteractive);
      el.addEventListener('mouseleave', onLeaveInteractive);
    });

    return () => {
      window.removeEventListener('mousemove', onMove);
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', onEnterInteractive);
        el.removeEventListener('mouseleave', onLeaveInteractive);
      });
    };
  }, []);

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden h-6 w-6 rounded-full border-[1.5px] opacity-0 md:block"
      style={{ borderColor: 'var(--blaze)' }}
    />
  );
}
