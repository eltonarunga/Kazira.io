import { DivisionLink, NavItem, VentureItem } from './types';

export const JOTFORM_UPDATES_URL = "https://form.jotform.com/260052273727050";
export const JOTFORM_PRIVACY_URL = "https://www.jotform.com/privacy/";
export const TWITTER_URL = "https://twitter.com/kazira_io";
export const JOB_SCANNER_URL = "https://share.gemini.google/DZzb5JCWqmlS";
export const KAZIRA_LEARN_URL = "https://opal.google/app/1RS_gONM_N73fAQy3u_mtelYIjJHNtfN8";
export const KAARB_URL = "https://kaarb.vercel.app/";
export const CLINICAL_INTELLIGENCE_URL = "https://kazira-io-clinical-intelligence-mvp.vercel.app/";
export const DENTMATCH_KE_URL = "https://dent-match-ke.vercel.app/";
export const KAZIX_URL = "https://kazixfrontend.vercel.app/";
export const DENTSIDE_REMOTE_URL = "https://dentside-remote.onrender.com/";
export const JINOX_URL = "https://jino-x.vercel.app/";

export const NAV_ITEMS: NavItem[] = [
  { name: "Home", href: "/", isPageLink: true },
  { name: "Systems & Intelligence", href: "#systems-intelligence", isPageLink: false },
  { name: "Advisory", href: "#advisory", isPageLink: false },
  { name: "Ventures & Learn", href: "#ventures-learn", isPageLink: false },
];

export const DIVISION_LINKS: DivisionLink[] = [
  { label: "Systems & Intelligence", sectionId: "systems-intelligence" },
  { label: "Advisory · NanoStrategyKE", sectionId: "advisory" },
  { label: "Ventures & Learn", sectionId: "ventures-learn" },
];

export const VENTURES: VentureItem[] = [
  {
    name: "KaziX",
    footerLabel: "KaziX marketplace",
    category: "Skilled labour marketplace",
    description: "A marketplace that connects customers and businesses with skilled workers.",
    href: KAZIX_URL,
  },
  {
    name: "Dentside Remote",
    footerLabel: "Dentside Remote",
    category: "Remote dental care",
    description: "Remote dental care that connects patients with dentists for consultations and support.",
    href: DENTSIDE_REMOTE_URL,
  },
  {
    name: "JinoX AI",
    footerLabel: "JinoX AI",
    category: "Healthcare AI",
    description: "A healthcare AI product we are developing.",
    href: JINOX_URL,
  },
  {
    name: "DentMatch KE",
    footerLabel: "DentMatch KE",
    category: "Dental jobs marketplace",
    description: "A platform connecting dental professionals with career opportunities.",
    href: DENTMATCH_KE_URL,
  },
];
