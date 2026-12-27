'use client';

// Small site-wide touches, all in one place:
// - cards with the "spot-card" class get a soft glow that follows the mouse (mouse only, see globals.css);
// - <html data-scrolled> once the page is scrolled, so the navbar can firm up;
// - a back-to-top button after about two screens of scrolling.
// Every effect respects prefers-reduced-motion (globals.css), and nothing here changes layout.

import {useEffect, useState} from 'react';
import {useTranslations} from 'next-intl';

export default function SiteEffects() {
  const t = useTranslations('nav');
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        root.toggleAttribute('data-scrolled', y > 8);
        setShowTop(y > window.innerHeight * 2);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});

    // Mouse-only: touch screens have no hover, so they never get the spotlight.
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const onMove = (e: PointerEvent) => {
      if (!fine.matches || e.pointerType !== 'mouse') return;
      const card = (e.target as Element | null)?.closest?.('.spot-card') as HTMLElement | null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', onMove, {passive: true});

    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('pointermove', onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <button
      type="button"
      className="back-to-top"
      data-visible={showTop ? '' : undefined}
      aria-label={t('backToTop')}
      title={t('backToTop')}
      tabIndex={showTop ? 0 : -1}
      aria-hidden={!showTop}
      onClick={() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({top: 0, behavior: reduce ? 'auto' : 'smooth'});
      }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
