// The house on the home page: picking a room lights it, dims the others and opens its pages under
// it (picking it again closes them), the sky follows the visitor's own clock (and the sun or moon
// switches it), and the floating "My kid is sick" button waits until the large one has scrolled
// away. Nothing is stored or sent anywhere.
export function setUpHome(home: HTMLElement): void {
  const rooms = [...home.querySelectorAll<HTMLButtonElement>(".hh-room")];
  const panelOf = (room: HTMLButtonElement) =>
    home.querySelector<HTMLElement>(`#room-${room.dataset.room}`);

  const pick = (picked: HTMLButtonElement | undefined) => {
    home.dataset.room = picked?.dataset.room ?? "";
    for (const room of rooms) {
      room.setAttribute("aria-expanded", String(room === picked));
      const panel = panelOf(room);
      if (panel) panel.hidden = room !== picked;
    }
  };

  for (const room of rooms) {
    room.addEventListener("click", () => {
      if (home.dataset.room === room.dataset.room) return pick(undefined);
      const before = room.getBoundingClientRect().top;
      pick(room);
      // A list that closes above this room would pull it up the screen: keep it where it was.
      scrollBy({ top: room.getBoundingClientRect().top - before, behavior: "instant" });
      // Then bring the list up if it is off the bottom of the screen.
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      panelOf(room)?.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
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
