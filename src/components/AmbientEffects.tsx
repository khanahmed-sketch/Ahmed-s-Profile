import { useEffect, useRef, useState } from 'react';
import { calculateScrollProgress } from '../utils/portfolioLogic';

export function AmbientEffects() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showLoader, setShowLoader] = useState(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return !reduced && params.get('autostart') !== '1';
  });

  const glowRef = useRef<HTMLDivElement | null>(null);
  const cursorRingRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!showLoader) return;
    const timer = window.setTimeout(() => {
      setShowLoader(false);
    }, 480);
    return () => window.clearTimeout(timer);
  }, [showLoader]);

  useEffect(() => {
    const updateScroll = () => {
      const progress = calculateScrollProgress(
        window.scrollY,
        document.documentElement.scrollHeight,
        window.innerHeight
      );
      setScrollProgress(progress);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    let rafId = 0;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 3;
    let ringX = targetX;
    let ringY = targetY;
    let isHoveringInteractive = false;

    const animate = () => {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${targetX - 280}px, ${targetY - 280}px, 0)`;
        glowRef.current.style.opacity = '1';
      }

      if (cursorRingRef.current) {
        const scale = isHoveringInteractive ? 1.45 : 1;
        cursorRingRef.current.style.transform = `translate3d(${ringX - 16}px, ${ringY - 16}px, 0) scale(${scale})`;
        cursorRingRef.current.style.opacity = '1';
      }

      rafId = window.requestAnimationFrame(animate);
    };

    const handlePointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      const target = event.target as HTMLElement | null;
      isHoveringInteractive = Boolean(
        target?.closest('a, button, input, textarea, [role="button"]')
      );
    };

    const handlePointerLeave = () => {
      if (glowRef.current) glowRef.current.style.opacity = '0';
      if (cursorRingRef.current) cursorRingRef.current.style.opacity = '0';
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  return (
    <>
      {/* Scroll progress indicator */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500 transition-transform duration-100 ease-out"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>

      {/* Subtle mouse-following radial ambient light */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-0 hidden h-[560px] w-[560px] rounded-full opacity-0 transition-opacity duration-300 lg:block"
        style={{
          background:
            'radial-gradient(circle, rgba(59,130,246,0.11) 0%, rgba(34,211,238,0.05) 38%, rgba(8,11,20,0) 70%)',
        }}
      />

      {/* Refined desktop custom cursor ring */}
      <div
        ref={cursorRingRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 hidden h-8 w-8 rounded-full border border-cyan-400/45 opacity-0 transition-opacity duration-200 lg:block"
      />

      {/* Quick non-blocking intro reveal */}
      {showLoader && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#080B14] transition-opacity duration-300"
        >
          <div className="flex flex-col items-center gap-4">
            <span className="font-display text-2xl font-bold tracking-tight text-slate-100">
              AK
            </span>
            <div className="h-[2px] w-28 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full w-full origin-left animate-pulse bg-gradient-to-r from-blue-500 to-cyan-400" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
