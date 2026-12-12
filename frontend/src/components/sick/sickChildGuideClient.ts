// The age and symptom filters of the "My kid is sick" guide. Without this script the whole guide
// shows, with an age tag before each line that is only for some ages.

export function setUpSickChildGuide(root: HTMLElement): void {
  root.classList.add("sk-js");

  // Two screens: the emergencies first, then everything else once the parent taps
  // "Not an emergency". The address ends in #what-to-do on the second screen, so the browser's
  // back button returns to the emergencies. Without this script both show, one after the other.
  const showStage = (scroll: boolean) => {
    const id = decodeURIComponent(location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    // A link to anything on the second screen (such as a source) opens that screen too.
    const help = id === "what-to-do" || Boolean(target?.closest(".sk-stage-help"));
    root.dataset.stage = help ? "help" : "emergency";
    if (!scroll) return;
    if (id === "what-to-do" || id === "emergency" || id === "") {
      root.scrollIntoView({ block: "start" });
    } else if (target) {
      // The browser tried to scroll before this screen was shown, so scroll again.
      target.scrollIntoView({ block: "start" });
    }
  };
  window.addEventListener("hashchange", () => showStage(true));
  showStage(false);
  const ageInputs = Array.from(
    root.querySelectorAll<HTMLInputElement>('[data-age-picker] input[type="radio"]'),
  );
  const symptomInputs = Array.from(
    root.querySelectorAll<HTMLInputElement>('[data-symptom-picker] input[type="checkbox"]'),
  );
  const note = root.querySelector<HTMLElement>("[data-filter-note]");

  const apply = () => {
    const age = ageInputs.find((i) => i.checked)?.value ?? "";
    if (age) root.dataset.age = age;
    else delete root.dataset.age;

    // Lines, notes and dehydration signs that are only for some ages.
    root.querySelectorAll<HTMLElement>("[data-ages]").forEach((el) => {
      const ages = (el.dataset.ages ?? "").split(" ");
      el.hidden = age !== "" && !ages.includes(age);
    });

    // A block ("Help at home", "Call the doctor today if") with no line left for this age.
    root.querySelectorAll<HTMLElement>(".sk-block").forEach((block) => {
      const visible = block.querySelectorAll("li:not([hidden])").length;
      block.hidden = visible === 0;
    });

    // Symptom cards: all of them while none is picked.
    const picked = symptomInputs.filter((i) => i.checked).map((i) => i.value);
    root.querySelectorAll<HTMLElement>("[data-symptom]").forEach((card) => {
      card.hidden = picked.length > 0 && !picked.includes(card.dataset.symptom ?? "");
    });

    if (note) {
      note.hidden = picked.length === 0;
      note.textContent =
        picked.length === 0
          ? ""
          : `Showing ${picked.length} of ${symptomInputs.length}. Untick them all to see every symptom.`;
    }
  };

  // Printing: open every "Other emergencies" item so it prints in full.
  const openAll = () =>
    root.querySelectorAll<HTMLDetailsElement>("details").forEach((d) => (d.open = true));
  root.querySelectorAll<HTMLElement>("[data-print]").forEach((el) => {
    el.hidden = false;
    if (el instanceof HTMLButtonElement) {
      el.addEventListener("click", () => {
        openAll();
        window.print();
      });
    }
  });
  window.addEventListener("beforeprint", openAll);

  ageInputs.forEach((i) => i.addEventListener("change", apply));
  symptomInputs.forEach((i) => i.addEventListener("change", apply));
  apply();
}

export function setUpAllSickChildGuides(): void {
  document
    .querySelectorAll<HTMLElement>("[data-sick-guide]")
    .forEach((root) => setUpSickChildGuide(root));
}
