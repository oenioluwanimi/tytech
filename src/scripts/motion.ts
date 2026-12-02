/**
 * Motion system: Lenis smooth scroll driven by GSAP's ticker, plus declarative
 * scroll animations. Markup opts in with data attributes, so components never
 * write their own GSAP code:
 *
 *   data-reveal            fade + rise when scrolled into view (data-delay="0.1")
 *   data-reveal-group      stagger the direct children
 *   data-split             headline rises line by line, masked
 *   data-zoom              image settles from 1.12 → 1 while scrolling past
 *   data-parallax="0.15"   drifts at a fraction of scroll speed
 *   data-count="18"        counts up from 0 (data-decimals="1")
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

const EASE = 'expo.out';
const DURATION = 1.1;
const START = 'top 86%';

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

function initSmoothScroll() {
  const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95 });
  window.__lenis = lenis;

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // In-page anchors glide instead of jumping, and respect sticky chrome.
  document.addEventListener('click', (event) => {
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute('href');
    const target = id && id.length > 1 ? document.querySelector<HTMLElement>(id) : null;
    if (!target) return;
    event.preventDefault();
    const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    lenis.scrollTo(target, { offset: -offset, duration: 1.2 });
    history.replaceState(null, '', id);
  });
}

function reveals() {
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: 28 },
      {
        autoAlpha: 1,
        y: 0,
        duration: DURATION,
        ease: EASE,
        delay: Number(el.dataset.delay ?? 0),
        scrollTrigger: { trigger: el, start: START, once: true },
      },
    );
  });

  gsap.utils.toArray<HTMLElement>('[data-reveal-group]').forEach((group) => {
    gsap.fromTo(
      group.children,
      { autoAlpha: 0, y: 32 },
      {
        autoAlpha: 1,
        y: 0,
        duration: DURATION,
        ease: EASE,
        stagger: Number(group.dataset.stagger ?? 0.08),
        scrollTrigger: { trigger: group, start: START, once: true },
      },
    );
  });
}

function splitHeadlines() {
  gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'split-line',
      autoSplit: true,
      onSplit(self) {
        gsap.set(el, { autoAlpha: 1 });
        return gsap.from(self.lines, {
          yPercent: 105,
          duration: 1.2,
          ease: EASE,
          stagger: 0.09,
          delay: Number(el.dataset.delay ?? 0),
          scrollTrigger: { trigger: el, start: START, once: true },
        });
      },
    });
  });
}

function scrubs() {
  gsap.utils.toArray<HTMLElement>('[data-zoom]').forEach((el) => {
    gsap.fromTo(
      el,
      { scale: 1.12 },
      {
        scale: 1,
        ease: 'none',
        scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'center center', scrub: true },
      },
    );
  });

  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
    const speed = Number(el.dataset.parallax || 0.15);
    gsap.fromTo(
      el,
      { yPercent: -speed * 50 },
      {
        yPercent: speed * 50,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  });
}

function counters() {
  gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count);
    if (!Number.isFinite(target)) return;
    const decimals = Number(el.dataset.decimals ?? 0);
    const state = { value: 0 };
    el.textContent = (0).toFixed(decimals);
    gsap.to(state, {
      value: target,
      duration: 1.6,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: START, once: true },
      onUpdate: () => {
        el.textContent = state.value.toFixed(decimals);
      },
    });
  });
}

/** Reveal everything immediately (reduced motion, or something failed). */
function showAll() {
  document.documentElement.classList.remove('has-motion');
}

export function initMotion() {
  if (reduceMotion()) return showAll();

  try {
    initSmoothScroll();
    reveals();
    splitHeadlines();
    scrubs();
    counters();
    // Fonts change line breaks; recalculate positions once they settle.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  } catch (error) {
    console.error('[motion]', error);
    showAll();
  }
}

export { gsap, ScrollTrigger };
