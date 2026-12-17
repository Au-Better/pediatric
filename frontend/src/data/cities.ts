// City comparisons for the vaccine page: a rate such as "25 to 34 per 100,000 children" scaled up
// to a group as big as the whole population of New York City and of Albuquerque. These are not
// counts of children in either city; the page says so wherever they appear.
//
// Populations: US Census Bureau, Vintage 2025 estimates for July 1, 2025, released May 14, 2026
// (source "censusCities2025" in data/vaccineSafety.ts). When the Census Bureau posts the next
// vintage, change the two numbers here and that source's date; every city figure on the page is
// worked out from them.

export interface City {
  name: string;
  population: number;
  /** The population as the page prints it, such as "8.6 million". */
  shown: string;
}

export const NEW_YORK: City = {
  name: "New York City",
  population: 8_584_629,
  shown: "8.6 million",
};
export const ALBUQUERQUE: City = {
  name: "Albuquerque",
  population: 556_588,
  shown: "557,000",
};
export const CITIES = [NEW_YORK, ALBUQUERQUE];

/** A rate to scale up: low and high ends (the same number twice for one figure) out of `per`. */
export interface CityRate {
  rate: [number, number];
  /** Out of how many: 1,000, 10,000, 100,000 or 1,000,000. */
  per: number;
  /** True when the source gives only an upper limit ("up to"). */
  upTo?: boolean;
  /** When one line holds more than one number, what this one counts, such as "deaths". */
  what?: string;
}

/** Two significant figures from 100 up, whole numbers below that, "1.7 million" from a million. */
function round(n: number, up = false): string {
  const fn = up ? Math.ceil : Math.round;
  if (n < 100) return String(fn(n));
  const step = 10 ** (Math.floor(Math.log10(n)) - 1);
  const r = fn(n / step) * step;
  if (r >= 1_000_000)
    return `${(r / 1_000_000).toFixed(1).replace(/\.0$/, "")} million`;
  return r.toLocaleString("en-US");
}

/** How many people in a group the size of `city` the rate comes to, in words: "about 140 to 190". */
export function cityCount(r: CityRate, city: City): string {
  const [lo, hi] = r.rate;
  if (lo > hi) throw new Error(`City count: range ${lo} to ${hi} is backwards`);
  const a = (lo / r.per) * city.population;
  const b = (hi / r.per) * city.population;
  if (r.upTo) return b < 1 ? "fewer than 1" : `up to ${round(b, true)}`;
  if (b < 1) return "fewer than 1";
  if (a < 1) return `up to about ${round(b)}`;
  const ra = round(a);
  const rb = round(b);
  return ra === rb ? `about ${ra}` : `about ${ra} to ${rb}`;
}

/** "fewer than 4,300": a "fewer than" bound scaled up, rounded up so it stays a true bound. */
export const cityFewerThan = (n: number, per: number, city: City) =>
  `fewer than ${round((n / per) * city.population, true)}`;

/**
 * One sentence for each city: "In a group the size of New York City: about 2,100 to 2,900.
 * Albuquerque: about 140 to 190." With several rates, each count is followed by what it counts.
 */
export function citySentence(rates: CityRate[]): string {
  if (rates.length === 0) throw new Error("City sentence: no rates");
  if (rates.length > 1 && rates.some((r) => !r.what))
    throw new Error("City sentence: say what each number counts");
  const list = (city: City) => {
    const parts = rates.map((r) =>
      r.what ? `${cityCount(r, city)} ${r.what}` : cityCount(r, city),
    );
    return parts.length < 3
      ? parts.join(" and ")
      : `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}`;
  };
  return `In a group the size of ${NEW_YORK.name}: ${list(NEW_YORK)}. ${ALBUQUERQUE.name}: ${list(ALBUQUERQUE)}.`;
}
