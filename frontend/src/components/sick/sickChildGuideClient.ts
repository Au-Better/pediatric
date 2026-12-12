// The age and symptom filters of the "My kid is sick" guide. Without this script the whole guide
// shows, with an age tag before each line that is only for some ages.

export function setUpSickChildGuide(root: HTMLElement): void {
  root.classList.add("sk-js");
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
