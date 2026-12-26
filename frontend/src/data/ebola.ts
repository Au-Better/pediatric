// Sources for the Ebola page for families (components/ebola/Ebola.astro), numbered in this order on
// the page. Each statement on the page names the sources it rests on by id. For pages with no
// publication date, the date is the day the page says it was last updated, or the day it was read.
//
// The outbreak totals on the page come from OUTBREAK below, rounded down from CDC's situation
// summary (the "cdcSituation" source) so they stay true for a little while. They change every
// week: when they're updated, change OUTBREAK, the cdcSituation date, and contentUpdated for
// "ebola" in data/tools.ts, and check the rest of the page's outbreak wording (where it has
// spread, travel rules and travel notice levels) against CDC's pages the same day.
import type { Source } from "./sickChild";

/** Outbreak totals shown on the page (text and drawing), as CDC reported them. */
export const OUTBREAK = {
  /** The day CDC counted them. */
  asOf: "December 19, 2026",
  /** Confirmed cases in every country, rounded down ("more than ..."). CDC's total: 13,668. */
  cases: "13,600",
  /** Deaths among confirmed cases, rounded down ("more than ..."). CDC's total: 6,847. */
  deaths: "6,800",
};

export const SOURCES: Source[] = [
  {
    id: "cdcAbout",
    cite: "US Centers for Disease Control and Prevention (CDC).",
    title: "Ebola disease basics",
    date: "Last updated June 2, 2026",
    url: "https://www.cdc.gov/ebola/about",
  },
  {
    id: "cdcSituation",
    cite: "US Centers for Disease Control and Prevention (CDC).",
    title: "Ebola outbreak: current situation",
    date: "Last updated December 21, 2026",
    url: "https://www.cdc.gov/ebola/situation-summary/index.html",
  },
  {
    id: "ecdc",
    cite: "European Centre for Disease Prevention and Control (ECDC).",
    title: "Ebola disease outbreak caused by Bundibugyo virus, multi-country: update",
    date: "December 17, 2026",
    url: "https://www.ecdc.europa.eu/en/public-health-events/2026-eip-00026/2026-12-17",
  },
  {
    id: "cdcHistory",
    cite: "US Centers for Disease Control and Prevention (CDC).",
    title: "2014-2016 Ebola outbreak in West Africa",
    date: "No date given; read December 19, 2026",
    url: "https://www.cdc.gov/vhf/ebola/history/2014-2016-outbreak/index.html",
  },
  {
    id: "chung2015",
    cite: "Chung WM, Smith JC, Weil LM, et al. Ann Intern Med.",
    title: "Active tracing and monitoring of contacts associated with the first cluster of Ebola in the United States",
    date: "August 4, 2015",
    pmid: "26005809",
    doi: "10.7326/M15-0968",
    url: "https://doi.org/10.7326/M15-0968",
  },
  {
    id: "reinhart2025",
    cite: "Reinhart K, Huang S, Kniss K, Reed C, Budd A. MMWR Morb Mortal Wkly Rep.",
    title: "Influenza-associated pediatric deaths: United States, 2024-25 influenza season",
    date: "September 25, 2025",
    pmid: "40996933",
    doi: "10.15585/mmwr.mm7436a2",
    url: "https://doi.org/10.15585/mmwr.mm7436a2",
  },
  {
    id: "cdcHd",
    cite: "US Centers for Disease Control and Prevention (CDC).",
    title: "Interim guidance for public health assessment and management of travelers from countries affected by the 2026 Ebola outbreak",
    date: "Last updated October 28, 2026",
    url: "https://www.cdc.gov/ebola/php/emergency-guidance/index.html",
  },
  {
    id: "cdcSigns",
    cite: "US Centers for Disease Control and Prevention (CDC).",
    title: "Signs and symptoms of Ebola disease",
    date: "Last reviewed April 23, 2024",
    url: "https://www.cdc.gov/ebola/signs-symptoms/index.html",
  },
  {
    id: "mutegeki2026",
    cite: "Mutegeki M, Bahatungire RR, Wagobera C, et al. MMWR Morb Mortal Wkly Rep.",
    title: "Notes from the field: clinical characteristics of patients with Ebola disease caused by Bundibugyo virus, Uganda, 2026",
    date: "September 10, 2026",
    pmid: "42721070",
    doi: "10.15585/mmwr.mm7535a2",
    url: "https://doi.org/10.15585/mmwr.mm7535a2",
  },
  {
    id: "chevalier2014",
    cite: "Chevalier MS, Chung W, Smith J, et al. MMWR Morb Mortal Wkly Rep.",
    title: "Ebola virus disease cluster in the United States: Dallas County, Texas, 2014",
    date: "November 21, 2014",
    pmid: "25412069",
    url: "https://pubmed.ncbi.nlm.nih.gov/25412069/",
  },
  {
    id: "yacisin2015",
    cite: "Yacisin K, Balter S, Fine A, et al. MMWR Morb Mortal Wkly Rep.",
    title: "Ebola virus disease in a humanitarian aid worker: New York City, October 2014",
    date: "April 3, 2015",
    pmid: "25837242",
    url: "https://www.cdc.gov/mmwr/preview/mmwrhtml/mm6412a3.htm",
  },
  {
    id: "cdcMalaria",
    cite: "US Centers for Disease Control and Prevention (CDC).",
    title: "Malaria and travelers for U.S. residents",
    date: "No date given; read December 19, 2026",
    url: "https://www.cdc.gov/malaria/travelers",
  },
  {
    id: "cdcNotice",
    cite: "US Centers for Disease Control and Prevention (CDC), Travelers' Health.",
    title: "Level 4 travel health notice: Ebola Bundibugyo virus disease in Ituri and Nord-Kivu provinces of the Democratic Republic of the Congo",
    date: "Issued August 4, 2026; read December 19, 2026",
    url: "https://wwwnc.cdc.gov/travel/notices/level4/ebola-drc-provinces",
  },
  {
    id: "cdcTravelers",
    cite: "US Centers for Disease Control and Prevention (CDC).",
    title: "Information for travelers returning from Ebola-affected areas",
    date: "Last updated October 30, 2026",
    url: "https://www.cdc.gov/ebola/situation-summary/returning-travelers.html",
  },
  {
    id: "cdcMeasles",
    cite: "US Centers for Disease Control and Prevention (CDC).",
    title: "Measles: plan for travel",
    date: "Last updated December 10, 2026",
    url: "https://www.cdc.gov/measles/travel/index.html",
  },
  {
    id: "who2015",
    cite: "WHO Ebola Response Team. N Engl J Med.",
    title: "Ebola virus disease among children in West Africa",
    date: "March 26, 2015",
    pmid: "25806936",
    doi: "10.1056/NEJMc1415318",
    url: "https://doi.org/10.1056/NEJMc1415318",
  },
  {
    id: "whoVaccines",
    cite: "World Health Organization (WHO).",
    title: "Ebola vaccines: questions and answers",
    date: "Last updated November 9, 2026",
    url: "https://www.who.int/news-room/questions-and-answers/item/ebola-vaccines",
  },
  {
    id: "kalmus2026",
    cite: "Kalmus Eliasz M, Adeyemi-Lawal M, D'Mello Guyett L, Manno D, Myango B, Reges P, Russell N. PLOS Glob Public Health.",
    title: "Ensuring children's inclusion in the Bundibugyo Ebola response: striving to do better this time",
    date: "September 2, 2026",
    pmid: "42685112",
    doi: "10.1371/journal.pgph.0007117",
    url: "https://doi.org/10.1371/journal.pgph.0007117",
  },
  {
    id: "cdcBreastfeeding",
    cite: "US Centers for Disease Control and Prevention (CDC).",
    title: "Ebola disease and breastfeeding",
    date: "Last updated September 23, 2025",
    url: "https://www.cdc.gov/breastfeeding-special-circumstances/hcp/illnesses-conditions/ebola.html",
  },
  {
    id: "whoBreastfeeding",
    cite: "World Health Organization (WHO).",
    title: "Pregnancy and breastfeeding during an Ebola virus outbreak",
    date: "February 10, 2020",
    url: "https://www.who.int/news/item/10-02-2020-pregnancy-and-breastfeeding-during-an-ebola-virus-outbreak",
  },
  {
    id: "whoPartners",
    cite: "World Health Organization (WHO).",
    title: "Patient enrolment begins in a scientific trial to identify the first effective treatments for Bundibugyo virus disease",
    date: "July 2, 2026",
    url: "https://www.who.int/news/item/02-07-2026-patient-enrolment-begins-in-a-scientific-trial-to-identify-the-first-effective-treatments-for-bundibugyo-virus-disease",
  },
  {
    id: "whoErvebo",
    cite: "World Health Organization (WHO).",
    title: "WHO emergency guidance on the use of licensed Ebola vaccine during Bundibugyo virus disease outbreaks: interim guidance",
    date: "August 31, 2026",
    url: "https://www.nitag-resource.org/sites/default/files/2026-09/B09884-eng.pdf",
  },
  {
    id: "aapNews",
    cite: "Schonfeld D; American Academy of Pediatrics. HealthyChildren.org.",
    title: "How to talk with kids about tragedies & other traumatic news events",
    date: "Last updated August 28, 2025",
    url: "https://www.healthychildren.org/English/family-life/Media/Pages/Talking-to-Children-About-Tragedies-and-Other-News-Events.aspx",
  },
];
