// The small script behind the "Compare birth control" tool (renderContraceptionGuide.ts).
// Without it the page still reads whole: typical-use numbers, every method openable, and three
// methods compared. With it: the typical/perfect switch, the "What matters to you?" filter and
// the comparison pickers.

const COMPARE_SLOTS = 3;

const scrollTo = (el: Element | null): void => {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el?.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
};

function setUpGuide(root: HTMLElement): void {
  // Typical or perfect use. CSS shows the numbers whose data-use matches the guide's.
  const useButtons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-use-choice]"));
  for (const button of useButtons) {
    button.addEventListener("click", () => {
      const use = button.dataset.useChoice ?? "typical";
      root.dataset.use = use;
      for (const b of useButtons) b.setAttribute("aria-pressed", String(b === button));
    });
  }

  // What matters to you: a method fits when it has every wish picked.
  const methods = Array.from(root.querySelectorAll<HTMLElement>("[data-method]"));
  const groups = Array.from(root.querySelectorAll<HTMLElement>("[data-group]"));
  const wishBoxes = Array.from(root.querySelectorAll<HTMLInputElement>("[data-wishes-picker] input"));
  const count = root.querySelector<HTMLElement>("[data-wish-count]");
  const applyWishes = (): void => {
    const picked = wishBoxes.filter((b) => b.checked).map((b) => b.value);
    let fits = 0;
    for (const m of methods) {
      const has = (m.dataset.wishes ?? "").split(" ");
      const ok = picked.every((w) => has.includes(w));
      m.classList.toggle("bc-dim", picked.length > 0 && !ok);
      if (ok) fits++;
    }
    for (const g of groups) {
      const any = g.querySelector("[data-method]:not(.bc-dim)");
      g.classList.toggle("bc-group-dim", !any);
    }
    if (count) {
      count.textContent = !picked.length
        ? ""
        : fits === 0
          ? "No single method has all of these. Try picking fewer, or pair two methods, like a condom with an implant."
          : `${fits} ${fits === 1 ? "method has" : "methods have"} everything you picked.`;
    }
  };
  for (const box of wishBoxes) box.addEventListener("change", applyWishes);
  applyWishes();

  // Compare side by side: each picker chooses which method's column fills its slot.
  const pickersBox = root.querySelector<HTMLElement>("[data-pickers]");
  const pickers = Array.from(root.querySelectorAll<HTMLSelectElement>("[data-picker]"));
  const columns = Array.from(root.querySelectorAll<HTMLElement>("[data-col]"));
  const showCompare = (): void => {
    for (const col of columns) delete col.dataset.slot;
    pickers.forEach((p, slot) => {
      const col = columns.find((c) => c.dataset.col === p.value);
      if (col && col.dataset.slot === undefined) col.dataset.slot = String(slot);
    });
  };
  if (pickersBox && pickers.length) {
    pickersBox.hidden = false;
    for (const p of pickers) p.addEventListener("change", showCompare);
    showCompare();
  }

  // "Compare this" inside an open method puts it in the first slot and scrolls there.
  for (const button of root.querySelectorAll<HTMLButtonElement>("[data-compare-add]")) {
    button.hidden = false;
    button.addEventListener("click", () => {
      const id = button.dataset.compareAdd ?? "";
      const visible = pickers.filter((p) => getComputedStyle(p.closest("[data-pick]") ?? p).display !== "none");
      const slots = visible.length ? visible : pickers.slice(0, COMPARE_SLOTS);
      if (slots.some((p) => p.value === id)) {
        scrollTo(root.querySelector("#bc-compare"));
        return;
      }
      // Shift the others along, so the newest pick shows first.
      for (let i = slots.length - 1; i > 0; i--) slots[i].value = slots[i - 1].value;
      slots[0].value = id;
      showCompare();
      scrollTo(root.querySelector("#bc-compare"));
    });
  }
}

export function setUpAllContraceptionGuides(): void {
  for (const root of document.querySelectorAll<HTMLElement>("[data-bc-guide]")) {
    if (root.dataset.ready) continue;
    root.dataset.ready = "1";
    setUpGuide(root);
  }
}
