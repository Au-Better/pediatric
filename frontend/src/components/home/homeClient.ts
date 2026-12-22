// The house on the home page: picking a room turns on its light and shows its pages, the sky
// follows the visitor's own clock (and the sun or moon switches it), and the floating "My kid is
// sick" button waits until the large one has scrolled away. Nothing is stored or sent anywhere.
export function setUpHome(home: HTMLElement): void {
  const tabs = [...home.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const panels = [...home.querySelectorAll<HTMLElement>('[role="tabpanel"]')];

  const pick = (tab: HTMLButtonElement, bringIntoView: boolean) => {
    const room = tab.dataset.room ?? "";
    home.dataset.room = room;
    for (const t of tabs) {
      t.setAttribute("aria-selected", String(t === tab));
      t.tabIndex = t === tab ? 0 : -1;
    }
    for (const p of panels) p.hidden = p.id !== `room-${room}`;
    // On a phone the pages are under the house: bring them up if they are off the screen.
    if (bringIntoView) {
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      home
        .querySelector(`#room-${room}`)
        ?.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
    }
  };

  for (const tab of tabs) {
    tab.addEventListener("click", () => pick(tab, true));
    // The usual keys for tabs: arrows move and choose, Home and End jump to the ends.
    tab.addEventListener("keydown", (event) => {
      const now = tabs.indexOf(tab);
      const moves: Record<string, number | undefined> = {
        ArrowRight: now + 1,
        ArrowDown: now + 1,
        ArrowLeft: now - 1,
        ArrowUp: now - 1,
        Home: 0,
        End: tabs.length - 1,
      };
      const next = moves[event.key];
      if (next === undefined) return;
      event.preventDefault();
      const to = tabs[(next + tabs.length) % tabs.length];
      to.focus({ preventScroll: true });
      pick(to, false);
    });
  }

  // Night is from 7 in the evening to 7 in the morning on the visitor's own clock.
  const sky = home.querySelector<HTMLButtonElement>("[data-sky]");
  const setTime = (night: boolean) => {
    home.dataset.time = night ? "night" : "day";
    sky?.setAttribute("aria-label", night ? "Switch to day" : "Switch to night");
  };
  const hour = new Date().getHours();
  setTime(hour >= 19 || hour < 7);
  sky?.addEventListener("click", () => setTime(home.dataset.time !== "night"));

  // Two "My kid is sick" buttons on one screen would be one too many.
  const large = home.querySelector("[data-hh-sick]");
  const floating = document.querySelector<HTMLElement>(".sick-kid");
  if (large && floating && "IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      floating.classList.toggle("is-waiting", entry.isIntersecting);
    }).observe(large);
  }
}
