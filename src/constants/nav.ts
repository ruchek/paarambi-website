/** Primary navigation + footer IA + brand/compliance constants for Paarambi AI. */

export interface NavLink {
  label: string;
  to: string;
}

export const PRIMARY_NAV: NavLink[] = [
  { label: 'Services', to: '/services' },
  { label: 'Insights', to: '/insights' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export interface FooterColumn {
  heading: string;
  links: NavLink[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'Services',
    links: [
      { label: 'Generative AI & LLM Apps', to: '/services/genai-ml#generative-ai' },
      { label: 'Machine Learning', to: '/services/genai-ml#machine-learning' },
      { label: 'Data & Analytics', to: '/services/data-automation#data-analytics' },
      { label: 'Intelligent Automation', to: '/services/data-automation#intelligent-automation' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'Insights', to: '/insights' },
      { label: 'About Us', to: '/about' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms of Service', to: '/terms' },
      { label: 'Cookies & Data', to: '/privacy#cookies' },
    ],
  },
];

export const BRAND = {
  name: 'Paarambi AI',
  tagline: 'Applied AI, beautifully delivered.',
  blurb:
    'Applied-AI studio in Pune, India — a turnkey technology partner that turns AI from idea to impact, for clients across India and worldwide.',
  copyright: '© 2026 Paarambi AI. All rights reserved. Applied AI, beautifully delivered.',
  ctaLabel: 'Start a conversation',
} as const;

/**
 * DPDP (Digital Personal Data Protection Act, 2023 — India) + global compliance
 * details. Confirm the registered legal entity, full office address, and a real
 * Grievance Officer + monitored mailbox before going live (have counsel review).
 */
export const COMPLIANCE = {
  legalEntity: 'Paarambi AI', // TODO: confirm registered legal entity name
  registeredOffice: 'Pune, Maharashtra, India', // TODO: add full street address + PIN
  jurisdiction: 'India',
  governingLawCity: 'Pune, Maharashtra',
  grievanceOfficer: 'Grievance Officer',
  grievanceEmail: 'privacy@paarambi.ai',
  privacyEmail: 'privacy@paarambi.ai',
  effectiveDate: '16 June 2026',
  responseDays: 30,
} as const;
