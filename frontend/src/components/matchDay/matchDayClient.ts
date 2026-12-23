// The two moving parts of "What is Match Day?": the pinned drawing shows the step whose caption is
// on the reading line, and the first drawing's letter slides out of its envelope. The page reads
// fine without this script, and "reduce motion" turns the movement off in styles/match-day.css.
export function setUpMatchDay(root: HTMLElement): void {
  const svg = root.querySelector<SVGSVGElement>("#md-pair");
  const fig = root.querySelector<HTMLElement>(".fig");
  const steps = [...root.querySelectorAll<HTMLElement>(".step")];

  // Slide the letter out once the page has drawn.
  const hero = root.querySelector<SVGSVGElement>(".md-hero svg");
  if (hero && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    hero.classList.add("wait");
    requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.remove("wait")));
  }

  if (!svg || !fig || !steps.length) return;
  const wide = matchMedia("(min-width: 820px)");
  let ticking = false;
  const pick = () => {
    ticking = false;
    const top = fig.getBoundingClientRect().bottom;
    const line = wide.matches ? innerHeight * 0.55 : top + (innerHeight - top) * 0.7;
    let now = 0;
    steps.forEach((s, i) => {
      if (s.getBoundingClientRect().top <= line) now = i;
    });
    if (svg.dataset.step !== String(now)) svg.dataset.step = String(now);
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(pick);
    }
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  pick();
}
