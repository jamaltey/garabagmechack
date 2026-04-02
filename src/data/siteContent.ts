import type {
  ContactFormValues,
  CounterItem,
  FaqItem,
  FooterLink,
  GallerySlot,
  NavItem,
  RoleItem,
  SponsorItem,
  SpecItem,
  StatItem,
  TickerItem,
  TimelineItem,
  ValueCard,
} from '../types/site';

export const defaultEmblem = `data:image/svg+xml,${encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
    <defs>
      <linearGradient id="ring" x1="24" x2="176" y1="20" y2="180" gradientUnits="userSpaceOnUse">
        <stop stop-color="#1e90ff" />
        <stop offset="1" stop-color="#00c3ff" />
      </linearGradient>
      <linearGradient id="digits" x1="52" x2="144" y1="68" y2="122" gradientUnits="userSpaceOnUse">
        <stop stop-color="#ffffff" />
        <stop offset="1" stop-color="#d0e8ff" />
      </linearGradient>
    </defs>
    <circle cx="100" cy="100" r="96" fill="#020810" stroke="url(#ring)" stroke-width="4"/>
    <circle cx="100" cy="100" r="76" fill="#0a1628" stroke="#17315a" stroke-width="2"/>
    <text x="100" y="54" fill="#f0a500" font-family="Arial, sans-serif" font-size="15" font-weight="700" letter-spacing="4" text-anchor="middle">
      MECHACK
    </text>
    <text x="100" y="116" fill="url(#digits)" font-family="Arial, sans-serif" font-size="44" font-weight="900" letter-spacing="2" text-anchor="middle">
      9030
    </text>
    <text x="100" y="145" fill="#1e90ff" font-family="Arial, sans-serif" font-size="14" font-weight="700" letter-spacing="4" text-anchor="middle">
      BAKU FRC
    </text>
  </svg>
`)}`.trim();

export const navigableSectionIds = ['about', 'specs', 'season', 'gallery', 'faq', 'join'] as const;

export const navItems: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Robot', href: '#specs' },
  { label: 'Season', href: '#season' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Join', href: '#join', cta: true },
];

export const tickerItems: TickerItem[] = [
  { text: 'FRC Team 9030' },
  { text: 'Mechack Robotics' },
  { text: 'FIRST Robotics Competition' },
  { text: 'Engineering Excellence' },
  { text: 'Gracious Professionalism' },
  { text: 'Baku Azerbaijan' },
];

export const aboutParagraphs = [
  "Mechack 9030 is a student-led FIRST Robotics Competition team from Baku, Azerbaijan. We design, build, program, and compete within the FRC season's demanding timeline.",
  'Our team brings together students passionate about mechanics, programming, electronics, design, and strategy. No prior experience is needed, only curiosity and a drive to learn.',
  "We believe robotics is more than competition. It's a launchpad for the next generation of engineers, innovators, and leaders.",
];

export const aboutStats: StatItem[] = [
  { value: '9030', label: 'Team #' },
  { value: 'FRC', label: 'Program' },
  { value: '4', label: 'Subteams' },
  { value: 'AZ', label: 'Azerbaijan' },
];

export const counterItems: CounterItem[] = [
  { value: 30, label: 'Team Members' },
  { value: 125, label: 'Max Weight (lbs)' },
  { value: 2026, label: 'Season' },
];

export const specItems: SpecItem[] = [
  { icon: '⚖️', value: '~125 lbs', label: 'Max Weight' },
  { icon: '📐', value: '28" x 28"', label: 'Frame Size' },
  { icon: '⚡', value: '12V', label: 'Power' },
  { icon: '🧠', value: 'Java', label: 'Language' },
  { icon: '🎮', value: 'RoboRIO', label: 'Controller' },
  { icon: '🔧', value: 'FRC', label: 'Build' },
];

export const valueCards: ValueCard[] = [
  {
    icon: '⚙️',
    title: 'Engineering Excellence',
    description:
      'We design, prototype, and iterate while chasing the best solution we can deliver inside hard constraints.',
  },
  {
    icon: '🤝',
    title: 'Gracious Professionalism',
    description:
      'We compete intensely and support generously. Respect, humility, and teamwork are part of every build session.',
  },
  {
    icon: '💡',
    title: 'Innovation',
    description:
      'Creative thinking is one of our strongest tools. Bold ideas and rapid learning are part of our process.',
  },
  {
    icon: '🌱',
    title: 'Growth Mindset',
    description:
      'Every student grows here technically and personally. We teach, document, and raise the standard together.',
  },
  {
    icon: '🌍',
    title: 'Community Impact',
    description:
      'Our outreach work brings STEM into classrooms, workshops, and events that invite others into robotics.',
  },
  {
    icon: '🏆',
    title: 'Victory Together',
    description:
      'Strategy, resilience, and trust turn a capable robot into a team that can win under pressure.',
  },
];

export const timelineItems: TimelineItem[] = [
  {
    date: 'January  Kickoff',
    title: 'Game Reveal',
    description:
      'FIRST announces the challenge and our team immediately breaks down rules, scoring, and match strategy.',
  },
  {
    date: 'January  February  Build',
    title: 'Build Season',
    description:
      'Design, fabrication, assembly, and programming move in parallel while prototypes are tested and refined.',
  },
  {
    date: 'February  Ship Day',
    title: 'Robot Shipment',
    description:
      "The robot is packed and shipped to competition. What we've built is what we bring to the field.",
  },
  {
    date: 'March  April  Competitions',
    title: 'Regional Events',
    description:
      'Qualification matches, alliance selection, and playoffs push the robot, drivers, and pit crew to perform.',
  },
  {
    date: 'April  Championship',
    title: 'FIRST Championship',
    description:
      'Top teams advance to the global stage to compete for the highest level of FRC recognition.',
  },
];

export const gallerySlots: GallerySlot[] = [
  { id: 0, label: 'Emblem', icon: '🏅', featured: true },
  { id: 1, label: 'Build', icon: '🔧', featured: false },
  { id: 2, label: 'Presentation', icon: '🤖', featured: false },
  { id: 3, label: 'Competition', icon: '🏆', featured: false },
  { id: 4, label: 'Programming', icon: '💻', featured: false },
  { id: 5, label: 'Team', icon: '🌟', featured: false },
];

export const sponsorItems: SponsorItem[] = [
  { label: 'Qarabagh FC', href: 'https://www.instagram.com/qarabagfootball/' },
  { label: 'Your Logo' },
  { label: 'Your Logo' },
  { label: 'Your Logo' },
  { label: 'Become a Sponsor' },
];

export const faqItems: FaqItem[] = [
  {
    question: 'Do I need experience to join?',
    answer:
      'Not at all. We accept students at any level. Curiosity and willingness to learn matter more than prior experience.',
  },
  {
    question: 'What age or grade is suitable?',
    answer:
      "FRC is designed for high school students, roughly ages 14 to 18. Reach out and we'll help figure out the right fit.",
  },
  {
    question: 'What subteams do you have?',
    answer:
      'We have four main tracks: Mechanics, Electronics, Programmers, and Marketing. Many students contribute across more than one.',
  },
  {
    question: 'How much time does this take?',
    answer:
      'During build season it can be several intense days each week. Off-season is lighter and focuses on workshops, training, and planning.',
  },
  {
    question: 'Is there an entry fee?',
    answer:
      'We work hard to reduce costs through sponsorship. Contact us for the current season details.',
  },
];

export const roleItems: RoleItem[] = [
  { icon: '🔧', label: 'Mechanics', description: 'Design, fabrication, and assembly' },
  { icon: '⚡', label: 'Electronics', description: 'Power systems, controls, and sensors' },
  { icon: '💻', label: 'Programmers', description: 'Autonomous code, controls, and strategy' },
  { icon: '📣', label: 'Marketing', description: 'Media, community, and sponsorship' },
];

export const formDefaults: ContactFormValues = {
  name: '',
  email: '',
  subteam: '',
  message: '',
};

export const subteamOptions = [
  'Mechanics',
  'Electronics',
  'Programmers',
  'Marketing',
  'Not sure yet',
];

export const footerNavigationLinks: FooterLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Robot', href: '#specs' },
  { label: 'Season', href: '#season' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Join', href: '#join' },
];

export const footerConnectLinks: FooterLink[] = [
  {
    label: 'Instagram Team',
    href: 'https://www.instagram.com/qarabaghmechackteam/',
    external: true,
  },
  {
    label: 'Instagram Fan',
    href: 'https://www.instagram.com/lifeatfrcteam9030/',
    external: true,
  },
  {
    label: 'Office Instagram',
    href: 'https://www.instagram.com/train_brain_center/',
    external: true,
  },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@train.brain.center',
    external: true,
  },
  { label: 'Get in Touch', href: '#join' },
];
