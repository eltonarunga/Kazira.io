export interface NavItem {
  name: string;
  href: string;
  isPageLink?: boolean;
}

export interface VentureItem {
  name: string;
  footerLabel: string;
  category: string;
  description: string;
  href: string;
}

export interface DivisionLink {
  label: string;
  sectionId: string;
}
