// Browser helpers shared by the family page (FamilyPage.astro) and the activity
// pages (FamilyGame.astro).

// --- Keeping the view while printing ---
// Printing can move the page: the printout is shorter than the page on screen,
// and the browser cuts the scroll position down while it lays out the
// printout. Remember where something on screen was, and put it back afterward.
let anchor: Element | null = null;
let anchorTop = 0;
let anchorAt = 0;

/** Remembers where `el` is on screen. The first call before a print counts,
 *  unless it is from an earlier print that never got its afterprint. */
export function keepInView(el: Element | null) {
  if (!el || (anchor && Date.now() - anchorAt < 2000)) return;
  anchor = el;
  anchorTop = el.getBoundingClientRect().top;
  anchorAt = Date.now();
}

/** What the visitor is reading: the element at the top of the screen */
export const topOfScreen = () => document.elementFromPoint(window.innerWidth / 2, 8);

/** After a print: scrolls back to where keepInView() saw the element */
export function restoreView() {
  const el = anchor;
  const top = anchorTop;
  anchor = null;
  if (!el) return;
  // Chrome moves the page while it prints, Safari just after afterprint, so
  // check a few times, unless the visitor scrolls or taps first
  let stopped = false;
  const listening = new AbortController();
  ["wheel", "touchstart", "keydown", "pointerdown"].forEach((type) =>
    window.addEventListener(type, () => (stopped = true), { once: true, passive: true, signal: listening.signal }),
  );
  const fix = () => {
    if (stopped) return;
    const moved = el.getBoundingClientRect().top - top;
    if (Math.abs(moved) > 1) window.scrollBy({ top: moved, behavior: "instant" });
  };
  fix();
  [0, 250, 750].forEach((ms) => setTimeout(fix, ms));
  setTimeout(() => listening.abort(), 1000);
}

// --- Animated sketches ---
// The dice and code-strip sketches play once and stop on their end state. One
// that loads out of view would be done before anyone sees it, so start it
// again when it comes into view. A new fragment (#play, which no element has)
// gives the image a fresh copy of the SVG, and that starts from the beginning.
// With reduced motion the SVG shows its end state at once, so there is
// nothing to play.
export function replayWhenSeen(images: Iterable<HTMLImageElement>) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const replay = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const img = entry.target as HTMLImageElement;
        replay.unobserve(img);
        img.src = `${img.getAttribute("src")}#play`;
      });
    },
    { threshold: 0.5 },
  );
  for (const img of images) replay.observe(img);
}
