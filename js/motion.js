/* ==========================================================================
   Michelle Handley · motion.js, loaded with defer
   --------------------------------------------------------------------------
   Four small enhancements. The page is complete without any of them:
   1. The header goes compact once the page has moved, and steps aside when
      the footer's logo comes into view (two logos never share a screen).
   2. Elements marked data-reveal fade and rise into view, staggered with
      whatever arrives alongside them.
   3. data-reveal="draw" (the stave) plays once when it enters view.
   4. On lessons, the first lesson's cards rise one by one into their row
      as you scroll through their section.
   The timings and the easing curve are custom properties in the stylesheet.
   With reduced motion, 2 to 4 are skipped and everything is simply shown.
   ========================================================================== */

const root = document.documentElement;
const stillPlease = window.matchMedia('(prefers-reduced-motion: reduce)');

// 1. Header ---------------------------------------------------------------------
const header = document.querySelector('.site-header');

if (header) {
  let queued = false;
  const update = () => {
    queued = false;
    header.classList.toggle('is-compact', window.scrollY > 24);
  };
  window.addEventListener('scroll', () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();

  // The footer carries its own logo and gold icons, so the bar leaves once
  // the footer has a fifth of the screen
  const footer = document.querySelector('.site-footer');
  if (footer && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      header.classList.toggle('is-away', entry.isIntersecting);
    }, { rootMargin: '0px 0px -20% 0px' }).observe(footer);
  }
}

// 2 and 3. Reveals --------------------------------------------------------------
const targets = [...document.querySelectorAll('[data-reveal]')];
const show = (el) => el.classList.add('is-in');

if (stillPlease.matches || !('IntersectionObserver' in window)) {
  targets.forEach(show);
} else {
  const decorative = (el) => el.dataset.reveal === 'draw';
  const onScreen = (el) => {
    const box = el.getBoundingClientRect();
    return box.top < window.innerHeight && box.bottom > 0;
  };

  // Text that's already on screen stays put: nothing a visitor can see is
  // ever hidden and shown again. The stave still plays.
  targets.filter((el) => !decorative(el) && onScreen(el)).forEach(show);
  root.classList.add('has-motion');

  const observer = new IntersectionObserver((entries) => {
    // Whatever arrives together is staggered together, top to bottom, left to right
    entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top
        || a.boundingClientRect.left - b.boundingClientRect.left)
      .forEach((entry, index) => {
        entry.target.style.setProperty('--i', Math.min(index, 8));
        show(entry.target);
        observer.unobserve(entry.target);
      });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.01 });

  targets.filter((el) => !el.classList.contains('is-in')).forEach((el) => observer.observe(el));

  // If someone turns reduced motion on mid-visit, show whatever is left
  stillPlease.addEventListener('change', () => {
    if (stillPlease.matches) targets.forEach(show);
  });
}

// 4. The first lesson's deck (lessons) --------------------------------------------
// The CSS holds the section still and places each card from two values set
// here: --p, how far through the section the visitor has scrolled (0 to 1),
// and --travel, from the cards' row to the foot of the frame. --p follows the
// scroll position with a little easing each frame, so a wheel's steps
// become one glide. It only plays with .has-motion.
const deck = document.querySelector('.deck');

if (deck && root.classList.contains('has-motion')) {
  const frame = deck.querySelector('.deck__frame');
  const cards = deck.querySelector('.deck__cards');
  let target = 0;
  let shown = -1;
  let running = false;

  const measure = () => {
    const box = deck.getBoundingClientRect();
    const length = box.height - window.innerHeight;
    target = length > 0 ? Math.min(Math.max(-box.top / length, 0), 1) : 1;
  };

  // The CSS takes the peek off this, so a waiting card's top still shows
  // (offsetTop, so the row's own reveal, a transform, doesn't skew it)
  const setTravel = () => {
    let top = 0;
    let el = cards;
    while (el && el !== frame) {
      top += el.offsetTop;
      el = el.offsetParent;
    }
    if (el === frame) deck.style.setProperty('--travel', `${Math.ceil(frame.clientHeight - top)}px`);
  };

  const step = () => {
    measure();
    const gap = target - shown;
    shown = Math.abs(gap) < 0.0005 || shown < 0 ? target : shown + gap * 0.16;
    deck.style.setProperty('--p', shown.toFixed(4));
    running = shown !== target;
    if (running) requestAnimationFrame(step);
  };

  const start = () => {
    if (!running) {
      running = true;
      requestAnimationFrame(step);
    }
  };

  window.addEventListener('scroll', start, { passive: true });
  window.addEventListener('resize', () => {
    setTravel();
    start();
  });
  setTravel();
  step();
}
