export type Lang = 'en' | 'ar';

export type SectionId =
  | 'about'
  | 'expertise'
  | 'work'
  | 'labs'
  | 'skills'
  | 'journey'
  | 'certifications'
  | 'research'
  | 'contact';

export type CertCategory = 'sec' | 'net' | 'it';

// Every language file must satisfy this type, so a missing string fails the build of the type check.
export type Content = {
  meta: { title: string; description: string };
  nav: {
    sections: Record<SectionId, string>;
    primary: SectionId[];
    switchLang: string;
    switchLangAria: string;
    skip: string;
    menu: string;
    close: string;
  };
  hero: {
    name: string;
    lede: string;
    primary: string;
    secondary: string;
    statusLabel: string;
    statusValue: string;
    location: string;
    topologyAria: string;
  };
  about: {
    title: string;
    body: string[];
    photoAlt: string;
    facts: { value: string; label: string }[];
  };
  expertise: {
    title: string;
    intro: string;
    items: { key: 'net' | 'it' | 'biz'; title: string; body: string; points: string[] }[];
  };
  work: {
    title: string;
    intro: string;
    items: { title: string; body: string; tags: string[]; badge: string; lead?: boolean }[];
  };
  labs: {
    title: string;
    intro: string;
    items: { title: string; tools: string[]; body: string; status: string }[];
    note: string;
  };
  skills: {
    title: string;
    intro: string;
    groups: { title: string; items: string[] }[];
    languagesTitle: string;
    languages: { name: string; level: string }[];
  };
  journey: {
    title: string;
    items: { date: string; title: string; org?: string; body?: string; points?: string[] }[];
  };
  certs: {
    title: string;
    intro: string;
    filters: { key: 'all' | CertCategory; label: string }[];
    verify: string;
    count: (n: number) => string;
  };
  research: {
    section: string;
    title: string;
    status: string;
    paragraphs: string[];
    questionsTitle: string;
    questions: string[];
    whyTitle: string;
    why: string;
  };
  contact: {
    title: string;
    body: string;
    email: string;
    copy: string;
    copied: string;
    location: string;
    locationValue: string;
  };
  footer: { rights: string; built: string; credit: string };
};
