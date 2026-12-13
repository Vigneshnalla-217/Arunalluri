export interface RouteSeoEntry {
  path: string;
  title: string;
  description: string;
  changefreq?: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority?: string;
  includeInSitemap?: boolean;
}

export const BUILTIN_PRACTICE_AREA_ROUTES: RouteSeoEntry[] = [
  {
    path: '/criminal-lawyer-hyderabad',
    title: 'Criminal Defence & Bail Advocate in Hyderabad | Arun Alluri',
    description:
      'General legal information on criminal trial defence, regular and anticipatory bail, and Section 482 BNSS/528 BNSS quash matters before Telangana courts.',
    changefreq: 'monthly',
    priority: '0.85',
    includeInSitemap: true,
  },
  {
    path: '/writ-petitions-telangana-high-court',
    title: 'Writ Petitions (Article 226) High Court Advocate | Arun Alluri',
    description:
      'Procedural guide on Article 226 writ petitions, habeas corpus, mandamus, certiorari, and administrative law matters in the High Court for the State of Telangana.',
    changefreq: 'monthly',
    priority: '0.85',
    includeInSitemap: true,
  },
  {
    path: '/civil-lawyer-hyderabad',
    title: 'Civil Litigation & Property Disputes Advocate Hyderabad | Arun Alluri',
    description:
      'Information on civil suits, declaration of title, perpetual injunctions, partition, and property documentation review in Hyderabad and Telangana courts.',
    changefreq: 'monthly',
    priority: '0.85',
    includeInSitemap: true,
  },
  {
    path: '/family-divorce-lawyer-hyderabad',
    title: 'Family & Matrimonial Law Advocate Hyderabad | Arun Alluri',
    description:
      'Informational overview of mutual consent divorce, maintenance proceedings, child custody, and domestic relations before Family Courts in Telangana.',
    changefreq: 'monthly',
    priority: '0.85',
    includeInSitemap: true,
  },
  {
    path: '/motor-accident-claims-hyderabad',
    title: 'Motor Accident Claims (MACT) Advocate Hyderabad | Arun Alluri',
    description:
      'General procedural details on Motor Accident Claims Tribunal (MACT) compensation petitions, FIR documentation, and insurance tribunal appearances.',
    changefreq: 'monthly',
    priority: '0.80',
    includeInSitemap: true,
  },
  {
    path: '/commercial-arbitration-lawyer-hyderabad',
    title: 'Commercial Disputes & Arbitration Advocate Hyderabad | Arun Alluri',
    description:
      'Information on commercial suits, MSME recovery, contract disputes, Section 11 arbitration petitions, and Section 138 NI Act proceedings.',
    changefreq: 'monthly',
    priority: '0.80',
    includeInSitemap: true,
  },
  {
    path: '/election-petitions-telangana',
    title: 'Election Petitions & Municipal Law Advocate Telangana | Arun Alluri',
    description:
      'Overview of municipal, panchayat, and assembly election petitions and statutory tribunal proceedings across Telangana.',
    changefreq: 'monthly',
    priority: '0.75',
    includeInSitemap: true,
  },
];

export const BUILTIN_INSIGHT_ROUTES: RouteSeoEntry[] = [
  {
    path: '/insights/what-is-anticipatory-bail',
    title: 'What Is Anticipatory Bail & When Is It Sought? | Arun Alluri, Advocate',
    description:
      'Plain-language procedural overview of pre-arrest bail provisions, jurisdiction, and conditions under Indian criminal procedure.',
    changefreq: 'monthly',
    priority: '0.75',
    includeInSitemap: true,
  },
  {
    path: '/insights/how-long-does-divorce-take',
    title: 'How Mutual Consent & Contested Divorce Proceed in Family Court | Arun Alluri, Advocate',
    description:
      'General overview of filing stages, statutory waiting periods, mediation, and evidentiary hearings in Indian Family Courts.',
    changefreq: 'monthly',
    priority: '0.75',
    includeInSitemap: true,
  },
  {
    path: '/insights/what-is-a-writ-petition',
    title: 'Understanding Article 226 Writ Petitions in the High Court | Arun Alluri, Advocate',
    description:
      'Informational guide explaining constitutional writs of Mandamus, Certiorari, Habeas Corpus, Prohibition, and Quo Warranto.',
    changefreq: 'monthly',
    priority: '0.75',
    includeInSitemap: true,
  },
];

export const STATIC_PUBLIC_ROUTES: RouteSeoEntry[] = [
  {
    path: '/',
    title: 'Arun Alluri, Advocate | High Court for the State of Telangana',
    description:
      'Practice website of Arun Alluri, Advocate (TS/2834/2026) in Hyderabad. General information on Criminal, Writ, Civil, Family, Motor Accident, Commercial, and Election matters.',
    changefreq: 'weekly',
    priority: '1.0',
    includeInSitemap: true,
  },
  {
    path: '/about',
    title: 'About Arun Alluri, Advocate | TS/2834/2026 Hyderabad',
    description:
      'Profile of Advocate Arun Alluri, Bar Enrolment TS/2834/2026, practising before the High Court for the State of Telangana with chambers in Saroor Nagar, Hyderabad.',
    changefreq: 'monthly',
    priority: '0.9',
    includeInSitemap: true,
  },
  {
    path: '/practice-areas',
    title: 'Practice Areas | Arun Alluri, Advocate Hyderabad',
    description:
      'Overview of seven legal practice groups handled across Telangana and Andhra Pradesh courts, including Criminal, Writ, Civil, Family, Motor Accident, Commercial, and Election matters.',
    changefreq: 'monthly',
    priority: '0.9',
    includeInSitemap: true,
  },
  {
    path: '/help-tools',
    title: 'Help Tools & Document Checklists | Arun Alluri, Advocate',
    description:
      'Interactive 3-question guide, printable document checklists, court timelines, High Court citation helper, and consultation booking status lookup.',
    changefreq: 'monthly',
    priority: '0.8',
    includeInSitemap: true,
  },
  {
    path: '/client-tools',
    title: 'Help Tools & Document Checklists | Arun Alluri, Advocate',
    description:
      'Interactive 3-question guide, printable document checklists, court timelines, High Court citation helper, and consultation booking status lookup.',
    changefreq: 'monthly',
    priority: '0.7',
    includeInSitemap: false,
  },
  {
    path: '/insights',
    title: 'Articles & Legal Guides | Arun Alluri, Advocate',
    description:
      'General-information legal explainers on anticipatory bail, divorce procedures, and Article 226 writ petitions in India.',
    changefreq: 'weekly',
    priority: '0.85',
    includeInSitemap: true,
  },
  {
    path: '/articles',
    title: 'Articles & Legal Guides | Arun Alluri, Advocate',
    description:
      'General-information legal explainers on anticipatory bail, divorce procedures, and Article 226 writ petitions in India.',
    changefreq: 'weekly',
    priority: '0.7',
    includeInSitemap: false,
  },
  {
    path: '/gallery',
    title: 'Chamber Updates & Photo Gallery | Arun Alluri, Advocate',
    description:
      'Official chamber updates, High Court archive photographs, and Saroor Nagar office visual records of Advocate Arun Alluri (TS/2834/2026).',
    changefreq: 'weekly',
    priority: '0.8',
    includeInSitemap: true,
  },
  {
    path: '/updates',
    title: 'Chamber Updates & Photo Gallery | Arun Alluri, Advocate',
    description:
      'Official chamber updates, High Court archive photographs, and Saroor Nagar office visual records of Advocate Arun Alluri (TS/2834/2026).',
    changefreq: 'weekly',
    priority: '0.7',
    includeInSitemap: false,
  },
  {
    path: '/contact',
    title: 'Contact & Consultation Booking | Arun Alluri, Advocate Hyderabad',
    description:
      'Book a legal consultation, check request status, or contact Advocate Arun Alluri at 10-12, Saradhanagar, Saroor Nagar, Hyderabad. Phone & WhatsApp: 8790274174.',
    changefreq: 'monthly',
    priority: '0.9',
    includeInSitemap: true,
  },
  {
    path: '/legal-notice',
    title: 'Legal Notice & BCI Rule 36 Disclaimer | Arun Alluri, Advocate',
    description:
      'Permanent Bar Council of India Rule 36 compliance notice and terms of access for Arun Alluri, Advocate.',
    changefreq: 'yearly',
    priority: '0.5',
    includeInSitemap: true,
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | Arun Alluri, Advocate',
    description:
      'Privacy and client confidentiality standards for consultation inquiries submitted to Arun Alluri, Advocate.',
    changefreq: 'yearly',
    priority: '0.4',
    includeInSitemap: true,
  },
  {
    path: '/terms',
    title: 'Terms of Use & BCI Disclaimer | Arun Alluri, Advocate',
    description:
      'Bar Council of India compliance disclaimer and terms of use for the informational website of Arun Alluri, Advocate.',
    changefreq: 'yearly',
    priority: '0.4',
    includeInSitemap: true,
  },
];

export const ALL_PRERENDER_ROUTES: RouteSeoEntry[] = [
  ...STATIC_PUBLIC_ROUTES,
  ...BUILTIN_PRACTICE_AREA_ROUTES,
  ...BUILTIN_INSIGHT_ROUTES,
];
