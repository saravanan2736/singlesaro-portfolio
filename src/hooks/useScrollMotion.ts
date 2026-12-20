import { useEffect } from 'react';

/**
 * Page scroll motion. Enabled only when the visitor allows motion; adds `motion` to <html>
 * so the hidden "before" states in CSS never apply otherwise.
 *
 *  .hero                 --hp    0..1 how far the hero has scrolled out (drives the exit parallax)
 *  [data-reveal]         .is-in  added once the element enters the viewport
 *  .process-list         --proc  0..1 how far the timeline has been read; steps get .is-lit,
 *                        and .is-done once the connector to the next step should be filled
 */
export function useScrollMotion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    root.classList.add('motion');

    // One-shot reveals
    const reveals = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -8% 0px' },
    );
    reveals.forEach((el) => io.observe(el));

    // Scroll-linked values
    const hero = document.querySelector<HTMLElement>('.hero');
    const list = document.querySelector<HTMLElement>('.process-list');
    const steps = list ? Array.from(list.querySelectorAll<HTMLElement>('.process-step')) : [];
    const vertical = window.matchMedia('(max-width: 900px)');
    let raf = 0;
    let reached = 0; // timeline progress only moves forward, so nothing retracts on scroll-up

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;

      if (hero) {
        const h = hero.offsetHeight;
        const hp = Math.min(1, Math.max(0, window.scrollY / h));
        hero.style.setProperty('--hp', hp.toFixed(4));
      }

      if (list) {
        const r = list.getBoundingClientRect();
        const horizontal = !vertical.matches;
        let proc: number;
        if (horizontal) {
          // short strip: complete the sequence while it travels from 90% to 55% of the viewport,
          // i.e. finished while the strip sits comfortably mid-screen
          proc = (vh * 0.9 - r.top) / (vh * 0.35);
        } else {
          // tall list: the line's tip tracks a reading point 60% down the viewport
          proc = (vh * 0.6 - r.top) / r.height;
        }
        reached = Math.max(reached, Math.min(1, Math.max(0, proc)));
        list.style.setProperty('--proc', reached.toFixed(4));
        // icons sit at evenly spaced points along the track
        const last = Math.max(1, steps.length - 1);
        steps.forEach((step, i) => {
          if (reached >= i / last - 0.001) step.classList.add('is-lit');
          // a connector fills once the step it leads to is reached
          if (reached >= (i + 1) / last - 0.001) step.classList.add('is-done');
        });
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
      root.classList.remove('motion');
    };
  }, []);
}
