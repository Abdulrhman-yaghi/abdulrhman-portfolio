import type { ReactNode } from "react";
import { ar } from "./content.ar";
import { en } from "./content.en";

/** Every word on the page. English is the default; Arabic lives at /ar/. */
export type Content = {
  /** The other language's page, named in its own language. */
  otherLanguage: {
    lang: Lang;
    dir: "ltr" | "rtl";
    href: string;
    label: string;
  };
  skip: string;
  navLabel: string;
  nav: { services: string; work: string; about: string; contact: string };
  sign: { title: string; text: string; project: string; bug: string };
  services: {
    title: string;
    groups: {
      id: string;
      title: string;
      intro: string;
      items: [name: string, text: string][];
    }[];
  };
  work: {
    title: string;
    summary: string;
    demo: string;
    source: string;
    imageAlt: string;
    caption: string;
    detailsTitle: string;
    details: [term: string, text: string][];
  };
  shelf: {
    title: string;
    text: string;
    statusLabel: string;
    order: string;
    cancel: (id: number) => string;
    cancelAgain: (id: number) => string;
    start: string;
    refused: string;
    confirmed: (id: number, stock: number) => string;
    cancelled: (id: number, stock: number) => string;
    alreadyCancelled: (id: number, stock: number) => string;
  };
  about: {
    title: string;
    paragraphs: string[];
    hire: string;
    tools: [label: string, list: string][];
  };
  contact: {
    title: string;
    steps: [title: string, text: string][];
    waysLabel: string;
    linkedin: string;
    copyEmail: string;
    emailStatusLabel: string;
    emailCopied: string;
    /** Receives the address as a link. */
    emailFailed: (address: ReactNode) => ReactNode;
    reasonsTitle: string;
    reasons: { project: string; bug: string; hello: string };
    projectText: string;
    helloText: string;
    reportLabel: string;
    reportHint: string;
    reportTemplate: string;
    reportSubject: string;
    emailReport: string;
    emailMe: string;
    gmail: string;
    reportNote: string;
    blankNote: string;
    copyReport: string;
    reportStatusLabel: string;
    reportCopied: string;
    reportCopyFailed: string;
  };
  backToTop: string;
};
export type Lang = "en" | "ar";

export const content: Record<Lang, Content> = { en, ar };
