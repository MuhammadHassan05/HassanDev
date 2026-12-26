/**
 * Open source section of the engineer page: fixes sent to projects maintained
 * by other people. The status is stated as it is on GitHub, so an entry says
 * "In review" until its pull request is merged.
 */
import type { LinkAction, SectionIntro } from "./types";

/** Where a pull request stands. */
export type ContributionStatus = "In review" | "Merged";

/** One pull request. */
export interface Contribution {
  project: string;
  title: string;
  /** Month it was opened, e.g. "Dec 2026". */
  date: string;
  status: ContributionStatus;
  detail: string;
  link: LinkAction;
}

/** The whole open source section. */
export interface OpenSourceSection {
  section: SectionIntro;
  contributions: readonly Contribution[];
}

/** Contributions, newest first. */
export const openSource: OpenSourceSection = {
  section: {
    title: "Open source",
    description: "Fixes I have submitted to projects other developers build on.",
  },
  contributions: [
    {
      project: "Chart.js",
      title: "Logarithmic axis labels",
      date: "Dec 2026",
      status: "In review",
      detail:
        "Some custom ticks on a logarithmic axis, such as 0.3, lost their label. Traced it to a floating point rounding error, fixed the comparison and added regression tests.",
      link: {
        label: "View pull request",
        href: "https://github.com/chartjs/Chart.js/pull/12770",
        newTab: true,
      },
    },
    {
      project: "Hono",
      title: "Swagger Editor middleware",
      date: "Dec 2026",
      status: "In review",
      detail:
        "The editor page stayed blank when an option was written as a method. Traced it to invalid JavaScript in the generated page, fixed the output and added regression tests.",
      link: {
        label: "View pull request",
        href: "https://github.com/honojs/middleware/pull/2423",
        newTab: true,
      },
    },
  ],
};
