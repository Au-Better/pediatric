// The script for the respiratory vaccines page (renderRespiratoryVaccines.ts): age tabs under
// "Who gets what", and cards that open in place. Without it, every age and every card shows open.

export function setUpRespiratoryVaccines(root: HTMLElement): void {
  // Age tabs: show one age at a time.
  const tablist = root.querySelector<HTMLElement>("[data-tabs]");
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>(".rv-tab"));
  const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-agepanel]"));
  const choose = (id: string, focus = false) => {
    tabs.forEach((t) => {
      const on = t.dataset.age === id;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
    });
    panels.forEach((p) => {
      p.hidden = p.dataset.agepanel !== id;
    });
  };
  if (tablist && tabs.length) {
    tablist.hidden = false;
    root.classList.add("rv-js");
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => choose(t.dataset.age ?? ""));
      t.addEventListener("keydown", (e) => {
        const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!step) return;
        e.preventDefault();
        const next = tabs[(i + step + tabs.length) % tabs.length];
        choose(next.dataset.age ?? "", true);
      });
    });
    choose(tabs[0].dataset.age ?? "");
  }

  // Cards: closed until tapped.
  const toggle = (card: HTMLElement, open: boolean) => {
    card.classList.toggle("open", open);
    card.querySelector(".rv-face")?.setAttribute("aria-expanded", String(open));
    const back = card.querySelector<HTMLElement>(".rv-back");
    if (back) back.hidden = !open;
  };
  const cards = Array.from(root.querySelectorAll<HTMLElement>(".rv-card"));
  cards.forEach((card) => {
    toggle(card, false);
    card.querySelector(".rv-face")?.addEventListener("click", () => {
      toggle(card, !card.classList.contains("open"));
    });
  });

  // A tag under "Who gets what", or a link to #rv-<vaccine>, opens that card.
  const openFromHash = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    const card = id ? root.querySelector<HTMLElement>(`.rv-card#${CSS.escape(id)}`) : null;
    if (card) {
      toggle(card, true);
      card.scrollIntoView({ block: "start" });
    }
  };
  root.querySelectorAll<HTMLAnchorElement>("[data-open]").forEach((a) => {
    a.addEventListener("click", (e) => {
      const card = root.querySelector<HTMLElement>(`#${a.dataset.open}`);
      if (!card) return;
      e.preventDefault();
      toggle(card, true);
      history.replaceState(null, "", `#${a.dataset.open}`);
      card.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  window.addEventListener("hashchange", openFromHash);
  openFromHash();
}

export function setUpAllRespiratoryVaccines(): void {
  document.querySelectorAll<HTMLElement>("[data-rv]").forEach(setUpRespiratoryVaccines);
}
