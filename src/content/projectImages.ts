/**
 * Approved screenshots for project cards, case study cards and case study
 * covers. Each entry has a file at public/projects/<key>.webp, copied there by
 * npm run screenshots:approve after a visual review. Apps that are not online
 * were run locally with sample data and captured by hand at the same size.
 * Projects without an entry keep their illustration.
 */
import type { IllustrationKey } from "./illustrations";

/** One approved image, with the size of the file so the page reserves its space. */
export interface ProjectImage {
  alt: string;
  width: number;
  height: number;
}

/** Approved images, by project key. Reviewed November and December 2026. */
export const projectImages: Partial<Record<IllustrationKey, ProjectImage>> = {
  "flatterlab-tech": { alt: "flatterlab.tech homepage", width: 1440, height: 900 },
  "yetti-ai": { alt: "Yetti.ai homepage", width: 1440, height: 900 },
  "oneplace-canada": { alt: "OnePlace Canada homepage", width: 1440, height: 900 },
  pikzels: { alt: "Pikzels homepage", width: 1440, height: 900 },
  vtest: { alt: "VTEST homepage", width: 1440, height: 900 },
  "tiny-owlets": { alt: "Tiny Owlets homepage", width: 1440, height: 900 },
  talentminer: { alt: "TalentMiner landing page", width: 1440, height: 900 },
  "city-pulse": {
    alt: "City-Pulse citizen dashboard with sample reports",
    width: 1440,
    height: 900,
  },
  "jaib-expense-tracker": {
    alt: "JAIB Expense Tracker home and add expense screens with sample data",
    width: 1440,
    height: 900,
  },
  "son-of-oak": { alt: "Son of Oak homepage", width: 1440, height: 900 },
  themcshop: { alt: "TheMCShop homepage", width: 1440, height: 900 },
  "hoodays-streetwear": {
    alt: "Hoodays Streetwear logo in cream on maroon",
    width: 1440,
    height: 900,
  },
};
