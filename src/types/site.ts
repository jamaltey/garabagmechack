export type NavItem = {
  label: string;
  href: `#${string}`;
  cta?: boolean;
};

export type TickerItem = {
  text: string;
};

export type StatItem = {
  value: string;
  label: string;
};

export type CounterItem = {
  value: number;
  label: string;
};

export type SpecItem = {
  icon: string;
  value: string;
  label: string;
};

export type ValueCard = {
  icon: string;
  title: string;
  description: string;
};

export type TimelineItem = {
  date: string;
  title: string;
  description: string;
};

export type GallerySlot = {
  id: number;
  label: string;
  icon: string;
  featured: boolean;
};

export type GalleryImageMap = Partial<Record<number, string>>;

export type SponsorItem = {
  label: string;
  href?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type RoleItem = {
  icon: string;
  label: string;
  description: string;
};

export type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type ContactFormValues = {
  name: string;
  email: string;
  subteam: string;
  message: string;
};

export type ContactFormStatus = {
  type: 'idle' | 'loading' | 'success' | 'error';
  message: string;
};

export type StoredMessage = {
  id: number;
  name: string;
  email: string;
  subteam: string;
  message: string;
  date: string;
  source: 'client';
};
