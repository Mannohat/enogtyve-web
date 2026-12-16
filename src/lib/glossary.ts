/**
 * Glossary data for /da/kom-igang/begreber-ord and /en/get-started/terms-and-words.
 *
 * src/data/terms.json is a committed copy of terms.json from the Enogtyve/Ordliste
 * repo (ord.enogtyve.org), with English texts (DescriptionEn, TitleEn, HrefEn)
 * added. Nothing is fetched at build time, so nothing changes on enogtyve.org
 * until the copy is updated and pushed. Last updated 2026-12-16 from Ordliste
 * 3428fb8 (168 terms).
 *
 * Ordliste is the source of truth: the terms, English names, Danish texts and
 * links must match it exactly, with no local changes. Fixes go to Ordliste.
 * Run `npm run check:glossary` before a push to see whether Ordliste has
 * changed since.
 */
import rawTerms from "../data/terms.json";

export type GlossaryLang = "da" | "en";

export interface GlossaryTerm {
  /** Danish term. */
  Term: string;
  /** English term ("" when missing). */
  English: string;
  /** Description in the requested language, falling back to Danish. */
  Description: string;
  /** Language of Description: "da" when the English text was missing. */
  DescriptionLang: GlossaryLang;
  Links: { Title: string; Href: string }[];
}

const isHttps = (h: unknown): h is string => {
  if (typeof h !== "string") return false;
  try {
    return new URL(h).protocol === "https:";
  } catch {
    return false;
  }
};

const text = (v: unknown): string => (typeof v === "string" ? v.trim() : "");

/** Load the glossary: skip entries without a string Term, keep only https links. */
export function getGlossaryTerms(lang: GlossaryLang): GlossaryTerm[] {
  const raw: unknown = rawTerms;
  if (!Array.isArray(raw)) return [];

  const terms: GlossaryTerm[] = [];
  for (const entry of raw as (Record<string, unknown> | null)[]) {
    if (!entry || typeof entry.Term !== "string") continue;
    const term = entry.Term.trim();
    if (!term) continue;

    const descriptionEn = lang === "en" ? text(entry.DescriptionEn) : "";
    const links = Array.isArray(entry.Links)
      ? (entry.Links as (Record<string, unknown> | null)[])
      : [];

    terms.push({
      Term: term,
      English: text(entry.English),
      Description: descriptionEn || text(entry.Description),
      DescriptionLang: descriptionEn ? "en" : "da",
      Links: links.flatMap((link) => {
        if (!link) return [];
        const hrefEn = link.HrefEn;
        const href: unknown =
          lang === "en" && isHttps(hrefEn) ? hrefEn : link.Href;
        if (!isHttps(href)) return [];
        const title =
          (lang === "en" && text(link.TitleEn)) || text(link.Title) || href;
        return [{ Title: title, Href: href }];
      }),
    });
  }
  return terms;
}
