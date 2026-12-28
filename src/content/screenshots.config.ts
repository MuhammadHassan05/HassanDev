/**
 * Which live project sites scripts/screenshots.mjs captures, and how each
 * capture is checked. Projects without a public site are either captured from
 * a local run (localCaptures) or keep their illustration.
 *
 * Kept free of runtime imports so the capture script can load it directly
 * with Node's TypeScript support.
 */
import type { IllustrationKey } from "./illustrations";

/** One site to capture. */
export interface ScreenshotTarget {
  /** Project's illustration key; also the output file name (public/projects/<key>.webp). */
  project: IllustrationKey;
  url: string;
  /**
   * Must appear (case-insensitive) in the page title or an h1, which rejects
   * redirects, parked domains and error pages.
   */
  expectedKeyword: string;
  /** Extra CSS selectors to hide on this site only, e.g. a site-specific popup. */
  hideSelectors?: readonly string[];
}

/** Capture targets. Keywords match each site's real title, checked in October 2026. */
export const screenshotTargets: readonly ScreenshotTarget[] = [
  {
    project: "flatterlab-tech",
    url: "https://flatterlab.tech",
    expectedKeyword: "FlatterLab",
    hideSelectors: ["button[aria-label='Send feedback']"],
  },
  // The title no longer names the brand ("AI Thumbnail Maker: Get Clicked on
  // YouTube"), so it is matched on the product instead, checked November 2026.
  { project: "pikzels", url: "https://pikzels.com", expectedKeyword: "Thumbnail" },
  { project: "yetti-ai", url: "https://yetti.ai", expectedKeyword: "Yetti" },
  {
    project: "vtest",
    url: "https://www.vtestcorp.com/",
    expectedKeyword: "VTEST",
    // "Talk To QA Experts" side tab.
    hideSelectors: ["section.float-container"],
  },
  {
    project: "oneplace-canada",
    url: "https://www.oneplace.ca/",
    expectedKeyword: "OnePlace",
    // Floating "Enquiry Form" callback panel.
    hideSelectors: [".nb-form"],
  },
  {
    project: "tiny-owlets",
    url: "https://tinyowlets.com",
    expectedKeyword: "TinyOwlets",
    // Scrolling delivery notice, WhatsApp button, and the menu link that pushes the menu into the logo.
    hideSelectors: [".top-notification-bar", ".whatsapp-float", "a[href$='/collections/all']"],
  },
  {
    project: "son-of-oak",
    url: "https://sonofoak.com",
    expectedKeyword: "Son of Oak",
    // Seasonal countdown bar and chat button.
    hideSelectors: ["#shopify-section-custom-announcement-bar", "shopify-chat"],
  },
  {
    project: "themcshop",
    url: "https://themc.shop",
    expectedKeyword: "Maasai",
    // Chat button.
    hideSelectors: ["shopify-chat", "inbox-online-store-chat", "#shopify-chat"],
  },
];

/**
 * Projects with no public site. Apps were run locally with sample data and
 * captured by hand at 1440 x 900; JAIB shows two phone screens on a plain
 * background. Hoodays is the brand's own logo file, cropped to the same size.
 */
export const localCaptures: readonly IllustrationKey[] = [
  "talentminer",
  "city-pulse",
  "jaib-expense-tracker",
  "hoodays-streetwear",
];
