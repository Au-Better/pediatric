// Two small touches on the home page: each picture moves once as it comes on screen, and the
// floating "My kid is sick" button waits until the large one has scrolled away. The page works the
// same without this script, and nothing is stored or sent anywhere.
export function setUpHome(home: HTMLElement): void {
  if (!("IntersectionObserver" in window)) return;

  const seen = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.classList.add("is-seen");
        seen.unobserve(target);
      }
    },
    { threshold: 0.6 },
  );
  for (const tile of home.querySelectorAll("[data-hf-tile]")) seen.observe(tile);

  const large = home.querySelector("[data-hf-sick]");
  const floating = document.querySelector<HTMLElement>(".sick-kid");
  if (large && floating) {
    new IntersectionObserver(([entry]) => {
      floating.classList.toggle("is-waiting", entry.isIntersecting);
    }).observe(large);
  }
}
