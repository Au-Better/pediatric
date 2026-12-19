// Sources for the Ebola page for families (components/ebola/Ebola.astro), numbered in this order on
// the page. Each statement on the page names the sources it rests on by id. For pages with no
// publication date, the date is the day the page says it was last updated, or the day it was read.
//
// The outbreak totals on the page come from OUTBREAK below, copied from CDC's situation summary
// (the "cdcSituation" source). They change every week: when they're updated, change OUTBREAK, the
// cdcSituation date, and contentUpdated for "ebola" in data/tools.ts, and check the rest of the
// page's outbreak wording (where it has spread, travel rules) against CDC's page the same day.
import type { Source } from "./sickChild";

/** Outbreak totals shown on the page (text and drawing), as CDC reported them. */
export const OUTBREAK = {
  /** The day CDC counted them. */
  asOf: "December 17, 2026",
  /** Confirmed cases in every country. */
  cases: "13,524",
  /** Deaths among confirmed cases in every country. */
  deaths: "6,771",
  /** Confirmed cases in the Democratic Republic of the Congo. */
  drcCases: "13,463",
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
    date: "Last updated December 18, 2026",
    url: "https://www.cdc.gov/ebola/situation-summary/index.html",
  },
  {
    id: "whoPheic",
    cite: "World Health Organization (WHO).",
    title: "Epidemic of Ebola disease in the Democratic Republic of the Congo and Uganda determined a public health emergency of international concern",
    date: "May 17, 2026",
    url: "https://www.who.int/news/item/17-05-2026-epidemic-of-ebola-disease-in-the-democratic-republic-of-the-congo-and-uganda-determined-a-public-health-emergency-of-international-concern",
  },
  {
    id: "ecdc",
    cite: "European Centre for Disease Prevention and Control (ECDC).",
    title: "Ebola disease outbreak caused by Bundibugyo virus, multi-country: update",
    date: "December 17, 2026",
    url: "https://www.ecdc.europa.eu/en/public-health-events/2026-eip-00026/2026-12-17",
  },
  {
    id: "rossow2026",
    cite: "Rossow J, McHale TC, Fuller J, et al.; CDC 2026 Ebola Response 100-Day Reporting Team. MMWR Morb Mortal Wkly Rep.",
    title: "Notes from the field: the first 100 days of five Ebola outbreaks, Democratic Republic of the Congo, Uganda, and West Africa, 2007-2026",
    date: "September 24, 2026",
    pmid: "42784552",
    doi: "10.15585/mmwr.mm7537e1",
    url: "https://doi.org/10.15585/mmwr.mm7537e1",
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
    id: "who2015",
    cite: "WHO Ebola Response Team. N Engl J Med.",
    title: "Ebola virus disease among children in West Africa",
    date: "March 26, 2015",
    pmid: "25806936",
    doi: "10.1056/NEJMc1415318",
    url: "https://doi.org/10.1056/NEJMc1415318",
  },
  {
    id: "fitzgerald2016",
    cite: "Fitzgerald F, Naveed A, Wing K, et al. Emerg Infect Dis.",
    title: "Ebola virus disease in children, Sierra Leone, 2014-2015",
    date: "October 2016",
    pmid: "27649367",
    doi: "10.3201/eid2210.160579",
    url: "https://doi.org/10.3201/eid2210.160579",
  },
  {
    id: "cdcHd",
    cite: "US Centers for Disease Control and Prevention (CDC).",
    title: "Interim guidance for public health assessment and management of travelers from countries affected by the 2026 Ebola outbreak",
    date: "Last updated October 28, 2026",
    url: "https://www.cdc.gov/ebola/php/emergency-guidance/index.html",
  },
  {
    id: "richard2026",
    cite: "Richard DM, Routledge I, Koeller S, et al. MMWR Morb Mortal Wkly Rep.",
    title: "Assessment of risk to the U.S. population from the Ebola disease outbreak caused by Bundibugyo virus, 2026",
    date: "June 11, 2026",
    pmid: "42275278",
    doi: "10.15585/mmwr.mm7522e2",
    url: "https://doi.org/10.15585/mmwr.mm7522e2",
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
    id: "cdcTravelers",
    cite: "US Centers for Disease Control and Prevention (CDC).",
    title: "Information for travelers returning from Ebola-affected areas",
    date: "Last updated October 30, 2026",
    url: "https://www.cdc.gov/ebola/situation-summary/returning-travelers.html",
  },
  {
    id: "whoPartners",
    cite: "World Health Organization (WHO).",
    title: "Patient enrolment begins in a scientific trial to identify the first effective treatments for Bundibugyo virus disease",
    date: "July 2, 2026",
    url: "https://www.who.int/news/item/02-07-2026-patient-enrolment-begins-in-a-scientific-trial-to-identify-the-first-effective-treatments-for-bundibugyo-virus-disease",
  },
  {
    id: "mulangu2019",
    cite: "Mulangu S, Dodd LE, Davey RT, et al. N Engl J Med.",
    title: "A randomized, controlled trial of Ebola virus disease therapeutics",
    date: "December 12, 2019",
    pmid: "31774950",
    doi: "10.1056/NEJMoa1910993",
    url: "https://doi.org/10.1056/NEJMoa1910993",
  },
  {
    id: "whoVaccines",
    cite: "World Health Organization (WHO).",
    title: "Ebola vaccines: questions and answers",
    date: "Last updated November 9, 2026",
    url: "https://www.who.int/news-room/questions-and-answers/item/ebola-vaccines",
  },
  {
    id: "henao2017",
    cite: "Henao-Restrepo AM, Camacho A, Longini IM, et al. Lancet.",
    title: "Efficacy and effectiveness of an rVSV-vectored vaccine in preventing Ebola virus disease: final results from the Guinea ring vaccination, open-label, cluster-randomised trial (Ebola Ça Suffit!)",
    date: "February 4, 2017",
    pmid: "28017403",
    doi: "10.1016/S0140-6736(16)32621-6",
    url: "https://doi.org/10.1016/S0140-6736(16)32621-6",
  },
  {
    id: "whoErvebo",
    cite: "World Health Organization (WHO).",
    title: "WHO emergency guidance on the use of licensed Ebola vaccine during Bundibugyo virus disease outbreaks: interim guidance",
    date: "August 31, 2026",
    url: "https://www.nitag-resource.org/sites/default/files/2026-09/B09884-eng.pdf",
  },
  {
    id: "cdcBreastfeeding",
    cite: "US Centers for Disease Control and Prevention (CDC).",
    title: "Ebola disease and breastfeeding",
    date: "Last updated September 23, 2025",
    url: "https://www.cdc.gov/breastfeeding-special-circumstances/hcp/illnesses-conditions/ebola.html",
  },
  {
    id: "deen2017",
    cite: "Deen GF, Broutet N, Xu W, et al. N Engl J Med.",
    title: "Ebola RNA persistence in semen of Ebola virus disease survivors: final report",
    date: "October 12, 2017",
    pmid: "26465681",
    doi: "10.1056/NEJMoa1511410",
    url: "https://doi.org/10.1056/NEJMoa1511410",
  },
  {
    id: "aapNews",
    cite: "Schonfeld D; American Academy of Pediatrics. HealthyChildren.org.",
    title: "Talking to children about tragedies and other news events",
    date: "Last updated August 28, 2025",
    url: "https://www.healthychildren.org/English/family-life/Media/Pages/Talking-to-Children-About-Tragedies-and-Other-News-Events.aspx",
  },
];
