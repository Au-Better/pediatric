// The screens and filters of the "My kid is sick" guide. Without this script the whole guide
// shows as one long page, with an age tag before each line that is only for some ages.
//
// With it, the parent sees one thing at a time:
//   #emergency      the emergency signs, and one "Not an emergency" button
//   #what-to-do     "How old is your child?" (tapping an age moves on)
//   #sk-q-symptoms  "What's going on?" (pick any, then one "Show what to do" button)
//   #sk-advice      the advice for that age and those symptoms
// Each screen has its own address, so the browser's back button steps back through them.

type Screen = "emergency" | "age" | "symptoms" | "advice";

export function setUpSickChildGuide(root: HTMLElement): void {
  root.classList.add("sk-js");

  const ageButtons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-age-choice]"));
  let chosenAge = "";
  const symptomInputs = Array.from(
    root.querySelectorAll<HTMLInputElement>('[data-symptom-picker] input[type="checkbox"]'),
  );
  const back = root.querySelector<HTMLAnchorElement>("[data-back]");
  const answers = root.querySelector<HTMLElement>("[data-answers]");
  const answersRow = root.querySelector<HTMLElement>("[data-answers-row]");

  const labelOf = (input: HTMLInputElement) =>
    input.closest("label")?.querySelector("span")?.textContent?.trim() ?? "";
  const ageLabel = () =>
    ageButtons.find((b) => b.dataset.ageChoice === chosenAge)?.textContent?.trim() ?? "";

  const screenFor = (id: string): Screen => {
    if (id === "what-to-do") return "age";
    if (id === "sk-q-symptoms") return "symptoms";
    if (id === "sk-advice") return "advice";
    const target = id ? document.getElementById(id) : null;
    // A link to something inside the advice (such as a source) opens the advice.
    if (target?.closest(".sk-advice")) return "advice";
    return "emergency";
  };

  const backHref: Record<Screen, string> = {
    emergency: "#emergency",
    age: "#emergency",
    symptoms: "#what-to-do",
    advice: "#sk-q-symptoms",
  };

  const show = (scroll: boolean) => {
    const id = decodeURIComponent(location.hash.slice(1));
    const screen = screenFor(id);
    root.dataset.stage = screen === "emergency" ? "emergency" : "help";
    root.dataset.screen = screen;
    if (back) back.href = backHref[screen];
    if (!scroll) return;
    const target = id ? document.getElementById(id) : null;
    if (target && !["what-to-do", "sk-q-symptoms", "sk-advice", "emergency"].includes(id)) {
      // The browser tried to scroll before this screen was shown, so scroll again.
      target.scrollIntoView({ block: "start" });
    } else {
      root.scrollIntoView({ block: "start" });
    }
  };

  // Shows only what fits the answers. With all set to true (for printing), shows everything.
  const apply = (all = false) => {
    const age = all ? "" : chosenAge;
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

    // Symptom cards: all of them when none is picked.
    const picked = all ? [] : symptomInputs.filter((i) => i.checked);
    const pickedIds = picked.map((i) => i.value);
    root.querySelectorAll<HTMLElement>("[data-symptom]").forEach((card) => {
      card.hidden = pickedIds.length > 0 && !pickedIds.includes(card.dataset.symptom ?? "");
    });

    // One short line above the advice that repeats the answers, with a way to change them.
    if (answers && answersRow) {
      const parts = [chosenAge ? ageLabel() : "", picked.map(labelOf).join(", ")].filter(Boolean);
      answers.textContent = parts.join(" · ");
      answersRow.hidden = all || parts.length === 0;
    }
  };

  // Tapping an age moves straight on to the symptoms.
  ageButtons.forEach((button) =>
    button.addEventListener("click", () => {
      chosenAge = button.dataset.ageChoice ?? "";
      ageButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      apply();
      location.hash = "sk-q-symptoms";
    }),
  );
  symptomInputs.forEach((i) => i.addEventListener("change", () => apply()));

  // The print icon prints everything on the page (every age, every symptom, every emergency),
  // whatever has been picked, then puts the page back as it was.
  const details = Array.from(root.querySelectorAll<HTMLDetailsElement>("details"));
  let openBefore: boolean[] = [];
  const beforePrint = () => {
    openBefore = details.map((d) => d.open);
    details.forEach((d) => (d.open = true));
    root.classList.add("sk-printing");
    apply(true);
  };
  const afterPrint = () => {
    details.forEach((d, n) => (d.open = openBefore[n] ?? d.open));
    root.classList.remove("sk-printing");
    apply();
  };
  window.addEventListener("beforeprint", beforePrint);
  window.addEventListener("afterprint", afterPrint);
  root.querySelectorAll<HTMLButtonElement>("button[data-print]").forEach((button) => {
    button.hidden = false;
    button.addEventListener("click", () => window.print());
  });

  window.addEventListener("hashchange", () => show(true));
  apply();
  show(false);
}

export function setUpAllSickChildGuides(): void {
  document
    .querySelectorAll<HTMLElement>("[data-sick-guide]")
    .forEach((root) => setUpSickChildGuide(root));
}
