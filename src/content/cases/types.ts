import type { Text } from "@/i18n/text";

/** A choice that shaped the work, and its reason. It goes next to the work it explains. */
export type Decision = { title: Text; why: Text };

/** What every case study page has: the intro, the summary and the before / now table */
export type CaseContent = {
  /** Client and kind of work, above the title. The title itself is in src/lib/caseStudies.ts */
  eyebrow: Text;
  intro: Text;
  role: Text;
  scope: Text;
  coverAlt: Text;
  summary: { start: Text; contribution: Text; result: Text; detail: Text };
  changes: {
    title: Text;
    rows: { label: Text; before: Text; now: Text }[];
    note?: Text;
  };
};

type Picture = { src: string; width: number; height: number; caption: Text; ratio: string };

export type Figure =
  /** A long page inside a browser window */
  | (Picture & {
      kind: "screenshot";
      label: Text;
      /** Shows all of it, without scroll, and a version made for phones */
      whole?: { phone: { src: string; width: number; height: number } };
    })
  | (Picture & { kind: "photo" })
  /** A product shot on white, placed on the same gray as the others */
  | (Picture & { kind: "product" })
  | (Picture & {
      kind: "logo";
      on: "dark" | "light";
      logoWidth?: string;
      logoHeight?: string;
      wide?: boolean;
    })
  | { kind: "video"; src: string; poster: string; caption: Text; ratio: string };

/** Three parts of an email or a quiz, up close. All the pictures have the same size. */
export type CloseUpContent = {
  title: Text;
  width: number;
  height: number;
  parts: { src: string; alt: Text; title: Text; text: Text }[];
};

export type Chapter = {
  title: Text;
  text: Text[];
  decision?: Decision;
  /** "text": a chapter with no pictures */
  layout: "one" | "beside" | "two" | "three" | "gallery" | "logos" | "swatches" | "text";
  figures?: Figure[];
  swatches?: { hex: string; ink: string; name: Text; use: Text }[];
  /** Where the page puts its own piece (the subscription, the wines) */
  special?: boolean;
  closeUp?: CloseUpContent;
};

/** Paw Royalty, Folkways, B-WAY and Elevate Local: the same page with different content */
export type StandardCase = CaseContent & { chapters: Chapter[] };

/** The old brand next to the new one, one piece at a time. Every picture is 16:9. */
export type ComparisonContent = {
  title: Text;
  text: Text;
  decision?: Decision;
  before: Text;
  after: Text;
  /** Name of the group of buttons, for screen readers */
  choose: Text;
  pairs: { name: Text; note: Text; before: string; after: string }[];
};
