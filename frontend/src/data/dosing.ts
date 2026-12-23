// Doses for the families' children's dose calculator (liquid acetaminophen and ibuprofen).
//
// Doses come from Children's Hospital Colorado's published weight-band charts rather than from
// mg/kg math, so every answer matches a chart a parent or pediatrician can look up. U.S. product
// labels print the same doses but cover fewer weights (see labelLb), so the calculator says when
// a dose is outside what the bottle's label lists. A band runs from its lowest weight up to, but
// not including, the next band's start.

export type Medicine = "acetaminophen" | "ibuprofen";
export type ProductId = "tylenolLiquid" | "infantDrops" | "childrensLiquid";
export type WeightUnit = "lb" | "kg";

export interface MedicineInfo {
  name: string;
  every: string;
  limit: string;
}

export interface Product {
  medicine: Medicine;
  /** Shown above the weight box so the parent can match it to the bottle. */
  label: string;
  mgPerMl: number;
  /** The product isn't meant for children this heavy or heavier. */
  maxLb?: number;
  /** [lowest weight in pounds, dose in mL] */
  bands: [number, number][];
  /** Weights the U.S. Drug Facts label gives a dose for: [lowest lb, first lb it no longer covers]. */
  labelLb: [number, number];
}

export const MEDICINES: Record<Medicine, MedicineInfo> = {
  acetaminophen: {
    name: "acetaminophen",
    every: "Every 4 to 6 hours as needed",
    limit: "Up to 5 doses in 24 hours",
  },
  ibuprofen: {
    name: "ibuprofen",
    every: "Every 6 to 8 hours as needed",
    limit: "Up to 4 doses in 24 hours",
  },
};

export const PRODUCTS: Record<ProductId, Product> = {
  // Infants' and Children's Tylenol liquids share one strength in the U.S., so one table covers both.
  tylenolLiquid: {
    medicine: "acetaminophen",
    label: "Acetaminophen (Tylenol) liquid · 160 mg per 5 mL",
    mgPerMl: 32,
    bands: [[12, 2.5], [18, 3.75], [24, 5], [36, 7.5], [48, 10], [60, 12.5], [72, 15], [96, 20]],
    // Children's Tylenol label: under 24 lb (under 2 years) says ask a doctor; chart ends at 72 to 95 lb.
    labelLb: [24, 96],
  },
  infantDrops: {
    medicine: "ibuprofen",
    label: "Infants' ibuprofen drops · 50 mg per 1.25 mL",
    mgPerMl: 40,
    maxLb: 60,
    bands: [[12, 1.25], [18, 1.875], [24, 2.5], [36, 3.75], [48, 5]],
    // Infants' drops label: 6 to 23 months, 12 to 23 lb only.
    labelLb: [12, 24],
  },
  childrensLiquid: {
    medicine: "ibuprofen",
    label: "Children's ibuprofen · 100 mg per 5 mL",
    mgPerMl: 20,
    bands: [[12, 2.5], [18, 3.75], [24, 5], [36, 7.5], [48, 10], [60, 12.5], [72, 15], [96, 20]],
    // Children's Motrin label: under 24 lb (under 2 years) says ask a doctor; chart ends at 72 to 95 lb.
    labelLb: [24, 96],
  },
};

/** Below this weight the calculator sends the family to their doctor. */
export const MIN_LB = 12;
/** Above this weight the number is treated as a typo. */
export const MAX_LB = 300;
export const LB_PER_KG = 2.2046226218;

export type DoseResult =
  | { status: "underweight" }
  | { status: "checkWeight" }
  | { status: "tooHeavyForProduct" }
  | {
      status: "ok";
      ml: number;
      mg: number;
      lowLb: number;
      /** The band runs up to, but not including, this weight; null for the top band. */
      belowLb: number | null;
      /** The bottle's Drug Facts label doesn't list a dose for this weight. */
      offLabel: boolean;
    };

export function toPounds(value: number, unit: WeightUnit): number {
  return unit === "kg" ? value * LB_PER_KG : value;
}

export function doseFor(productId: ProductId, pounds: number): DoseResult {
  const product = PRODUCTS[productId];
  if (pounds < MIN_LB) return { status: "underweight" };
  if (pounds > MAX_LB) return { status: "checkWeight" };
  if (product.maxLb && pounds >= product.maxLb) return { status: "tooHeavyForProduct" };

  let i = product.bands.length - 1;
  while (i > 0 && pounds < product.bands[i][0]) i--;
  const [lowLb, ml] = product.bands[i];
  const next = product.bands[i + 1];
  const belowLb = next ? next[0] : product.maxLb ?? null;
  const offLabel = pounds < product.labelLb[0] || pounds >= product.labelLb[1];
  return { status: "ok", ml, mg: Math.round(ml * product.mgPerMl), lowLb, belowLb, offLabel };
}

/** When these doses and safety notes were last checked against their sources. */
export const DOSING_REVIEWED = "December 2026";

export const DOSING_SOURCES = [
  {
    title: "Children's Hospital Colorado: acetaminophen dose table",
    url: "https://www.childrenscolorado.org/conditions-and-advice/conditions-and-symptoms/dosagetables/pediatric/acetaminophen-tylenol-dose-table/",
  },
  {
    title: "Children's Hospital Colorado: ibuprofen dose table",
    url: "https://www.childrenscolorado.org/conditions-and-advice/conditions-and-symptoms/dosagetables/pediatric/ibuprofen-motrin-advil-dose-table/",
  },
  {
    title: "American Academy of Pediatrics: acetaminophen for fever and pain (updated January 30, 2026)",
    url: "https://www.healthychildren.org/English/safety-prevention/at-home/medication-safety/Pages/Acetaminophen-for-Fever-and-Pain.aspx",
  },
  {
    title: "American Academy of Pediatrics: ibuprofen for fever and pain (updated September 19, 2024)",
    url: "https://www.healthychildren.org/English/safety-prevention/at-home/medication-safety/Pages/Ibuprofen-for-Fever-and-Pain.aspx",
  },
  {
    title: "American Academy of Pediatrics: fever, when to call the pediatrician (updated December 2, 2022)",
    url: "https://www.healthychildren.org/English/health-issues/conditions/fever/Pages/When-to-Call-the-Pediatrician.aspx",
  },
  {
    title: "American Academy of Pediatrics: how to take your child's temperature (updated April 17, 2024)",
    url: "https://www.healthychildren.org/English/health-issues/conditions/fever/Pages/How-to-Take-a-Childs-Temperature.aspx",
  },
  {
    title: "Children's Tylenol oral suspension Drug Facts label, DailyMed (updated November 7, 2024)",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=333f6231-3778-4c1f-9558-2afddca22c86",
  },
  {
    title: "Infants' Advil drops Drug Facts label, DailyMed (updated November 26, 2024)",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=db5ed801-7a7e-3c83-0172-77f914daaa5a",
  },
  {
    title: "Children's Motrin oral suspension Drug Facts label, DailyMed (updated November 8, 2024)",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=152189e5-391c-42d3-a03b-c8364e2de6bf",
  },
  {
    title: "Mayo Clinic: ibuprofen dosing guideline",
    url: "https://mcforms.mayo.edu/mc1400-mc1499/mc1492-06.pdf",
  },
];

/** Research behind the safety notes, cited by PubMed ID. */
export const SAFETY_RESEARCH = [
  {
    title:
      "Sullivan JE, Farrar HC. Fever and antipyretic use in children. Pediatrics. March 2011. PMID 21357332",
    url: "https://doi.org/10.1542/peds.2010-3852",
  },
  {
    title:
      "Yin HS et al. Liquid medication errors and dosing tools: a randomized controlled experiment. Pediatrics. October 2016. PMID 27621414",
    url: "https://doi.org/10.1542/peds.2016-0357",
  },
  {
    title:
      "Misurac JM et al. Nonsteroidal anti-inflammatory drugs are an important cause of acute kidney injury in children. J Pediatr. June 2013. PMID 23360563",
    url: "https://doi.org/10.1016/j.jpeds.2012.11.069",
  },
  {
    title:
      "Lesko SM et al. Invasive group A streptococcal infection and nonsteroidal antiinflammatory drug use among children with primary varicella. Pediatrics. May 2001. PMID 11331694",
    url: "https://doi.org/10.1542/peds.107.5.1108",
  },
  {
    title:
      "Pantell RH et al. Evaluation and management of well-appearing febrile infants 8 to 60 days old. Pediatrics. August 2021. PMID 34281996",
    url: "https://doi.org/10.1542/peds.2021-052228",
  },
];
