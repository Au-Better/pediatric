// The small script behind the "Teen privacy laws by state" tool (renderTeenPrivacyGuide.ts).
// Without it the page still reads whole: the map shows the four patterns, each tile jumps to its
// state in the list, and each state opens by itself. With it: the "Show" choices recolor the
// map, and tapping a state (or picking one from the list) opens its card right under the map.

const still = (): boolean => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function setUpGuide(root: HTMLElement): void {
  const tiles = Array.from(root.querySelectorAll<HTMLAnchorElement>("[data-tile]"));
  const legends = Array.from(root.querySelectorAll<HTMLElement>("[data-legend]"));
  const viewButtons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-view]"));
  const viewsBox = root.querySelector<HTMLElement>("[data-views]");
  const pickBox = root.querySelector<HTMLElement>("[data-pick-box]");
  const picker = root.querySelector<HTMLSelectElement>("[data-state-picker]");
  const picked = root.querySelector<HTMLElement>("[data-picked]");

  // Show: each tile carries its color key for every view (data-v-<view>), an optional small
  // note such as an age (data-n-<view>) and a ban mark (data-b-<view>).
  const showView = (view: string): void => {
    root.dataset.view = view;
    for (const b of viewButtons) b.setAttribute("aria-pressed", String(b.dataset.view === view));
    for (const l of legends) l.hidden = l.dataset.legend !== view;
    for (const t of tiles) {
      t.dataset.level = t.getAttribute(`data-v-${view}`) ?? "";
      const note = t.getAttribute(`data-n-${view}`) ?? "";
      const small = t.querySelector("small");
      if (small) small.textContent = note;
      if (t.getAttribute(`data-b-${view}`)) t.dataset.ban = "1";
      else delete t.dataset.ban;
    }
  };
  if (viewsBox) viewsBox.hidden = false;
  for (const b of viewButtons) b.addEventListener("click", () => showView(b.dataset.view ?? "group"));

  // A state's card opens under the map: a copy of its entry from the list of every state.
  const showState = (code: string, scroll: boolean): void => {
    if (!picked) return;
    const card = root.querySelector<HTMLDetailsElement>(`[data-state-card="${code}"]`);
    if (!card) return;
    const copy = card.cloneNode(true) as HTMLDetailsElement;
    copy.removeAttribute("id");
    copy.removeAttribute("data-state-card");
    copy.open = true;
    copy.classList.add("tp-state-picked");
    picked.replaceChildren(copy);
    for (const t of tiles) {
      if (t.dataset.tile === code) t.setAttribute("aria-current", "true");
      else t.removeAttribute("aria-current");
    }
    if (picker) picker.value = code;
    if (scroll) picked.scrollIntoView({ behavior: still() ? "auto" : "smooth", block: "nearest" });
  };
  for (const t of tiles) {
    t.addEventListener("click", (event) => {
      event.preventDefault();
      showState(t.dataset.tile ?? "", true);
    });
  }
  if (pickBox && picker) {
    pickBox.hidden = false;
    picker.addEventListener("change", () => {
      if (picker.value) showState(picker.value, false);
    });
  }

  // A link to #tp-s-XX (shared, or from search) opens that state.
  const hash = window.location.hash.match(/^#tp-s-([A-Z]{2})$/);
  if (hash) {
    const card = root.querySelector<HTMLDetailsElement>(`[data-state-card="${hash[1]}"]`);
    if (card) card.open = true;
  }
}

export function setUpAllTeenPrivacyGuides(): void {
  for (const root of document.querySelectorAll<HTMLElement>("[data-tp-guide]")) {
    if (root.dataset.ready) continue;
    root.dataset.ready = "1";
    setUpGuide(root);
  }
}
