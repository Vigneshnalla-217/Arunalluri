export interface RouteSeoEntry {
  path: string;
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  paragraphs: string[];
  bullets?: string[];
  changefreq?: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority?: string;
  includeInSitemap?: boolean;
}

export const BUILTIN_PRACTICE_AREA_ROUTES: RouteSeoEntry[] = [
  {
    path: '/criminal-lawyer-hyderabad',
    title: 'Criminal Defence & Bail Advocate in Hyderabad | Arun Alluri',
    description:
      'Information on criminal petitions, quash petitions, anticipatory bail, POCSO, and PMLA matters with Arun Alluri, Advocate at High Court Telangana, Hyderabad.',
    h1: 'Criminal Law — High Court & Trial Courts, Hyderabad',
    subtitle: 'Criminal petitions, quash petitions, anticipatory bail, POCSO matters, and PMLA proceedings.',
    paragraphs: [
      'Criminal proceedings carry immediate personal liberty implications and strict procedural timelines. Through internship and practice under senior guidance, Arun Alluri, Advocate (TS/2834/2026) assists in High Court criminal petitions, quash petitions under Section 482 CrPC / Section 528 BNSS, anticipatory bail applications, sensitive POCSO matters, and proceedings under the Prevention of Money Laundering Act (PMLA).',
      'Primary forum: High Court for the State of Telangana and Sessions / Special Courts. For POCSO and sensitive criminal matters, client identity, family details, and case records are kept strictly confidential in accordance with statutory protections.',
    ],
    bullets: [
      'Criminal petitions and quash petitions (Section 482 CrPC / Section 528 BNSS)',
      'Anticipatory bail and regular bail applications',
      'POCSO matters and Special Court proceedings',
      'Money laundering matters (PMLA)',
    ],
    changefreq: 'monthly',
    priority: '0.85',
    includeInSitemap: true,
  },
  {
    path: '/writ-petitions-telangana-high-court',
    title: 'Writ Petitions (Article 226) High Court Advocate | Arun Alluri',
    description:
      'Information on Article 226 writ petitions and writ appeals before the High Court for Telangana in Hyderabad by Arun Alluri, Advocate (TS/2834/2026).',
    h1: 'Constitutional & Writ Jurisdiction — High Court for the State of Telangana',
    subtitle: 'Writ petitions under Article 226 and intra-court writ appeals before the Division Bench.',
    paragraphs: [
      'When a government department, municipal authority, revenue office, police official, or public body acts without jurisdiction, ignores principles of natural justice, or fails to perform a statutory duty, citizens may approach the High Court under Article 226 of the Constitution of India.',
      'Chambers assist with writ petitions and division-bench writ appeals involving administrative, revenue, service, and regulatory orders before the Single Judge and Division Bench of the High Court for the State of Telangana.',
    ],
    bullets: [
      'Writ petitions (Mandamus, Certiorari, Habeas Corpus, Prohibition, Quo Warranto)',
      'Writ appeals before the Division Bench under Clause 15 of the Letters Patent',
      'Revenue, municipal, administrative, and statutory representation directions',
    ],
    changefreq: 'monthly',
    priority: '0.85',
    includeInSitemap: true,
  },
  {
    path: '/civil-lawyer-hyderabad',
    title: 'Civil Litigation & Property Disputes Advocate Hyderabad | Arun Alluri',
    description:
      'Information on civil suits, first appeals, review petitions, execution petitions, and land acquisition with Arun Alluri, Advocate in Hyderabad courts.',
    h1: 'Civil Law — Suits, First Appeals & Land Acquisition',
    subtitle: 'Civil suits, first appeals, review petitions, execution proceedings, original petitions, and land acquisition.',
    paragraphs: [
      'Civil litigation involves property rights, injunctions, specific performance, recovery of money, partition, and statutory compensation across City Civil Courts, District Courts, and the High Court for the State of Telangana and Andhra Pradesh.',
      'Matters handled cover trial-stage pleadings as well as first appeals, review petitions, execution petitions, original petitions, and land acquisition compensation reference and enhancement proceedings.',
    ],
    bullets: [
      'Civil disputes and civil suits (title, injunction, partition, recovery)',
      'First appeals and review petitions before District Courts and the High Court',
      'Execution petitions (E.P.) and appeals',
      'Original petitions and land acquisition matters',
    ],
    changefreq: 'monthly',
    priority: '0.85',
    includeInSitemap: true,
  },
  {
    path: '/family-divorce-lawyer-hyderabad',
    title: 'Family & Matrimonial Law Advocate Hyderabad | Arun Alluri',
    description:
      'General information on mutual consent divorce, contested petitions, maintenance, and child custody with Arun Alluri, Advocate at Family Courts, Hyderabad.',
    h1: 'Family Law — Matrimonial & Family Court Matters',
    subtitle: 'Divorce proceedings, mutual consent petitions, maintenance, child custody, and Family Court matters.',
    paragraphs: [
      'Family disputes require calm, respectful handling and strict privacy. Chambers assist in matters before Family Courts in Hyderabad, District Courts, and the High Court involving mutual consent divorce, contested matrimonial petitions, restitution of conjugal rights, maintenance, and child custody arrangements.',
      'Client identity, personal correspondence, and family records are kept strictly confidential at every stage of consultation and court proceedings.',
    ],
    bullets: [
      'Divorce cases (Mutual Consent & Contested)',
      'Maintenance, alimony, and child custody proceedings',
      'Restitution of conjugal rights and mediation support',
    ],
    changefreq: 'monthly',
    priority: '0.85',
    includeInSitemap: true,
  },
  {
    path: '/motor-accident-claims-hyderabad',
    title: 'Motor Accident Claims (MACT) Advocate Hyderabad | Arun Alluri',
    description:
      'Information on Motor Accident Claims Tribunal (MACT) petitions and High Court MACMA compensation appeals with Arun Alluri, Advocate in Hyderabad.',
    h1: 'Motor Accident & Insurance Claims (MACT & MACMA)',
    subtitle: 'Motor accident compensation claims before MACT and High Court appeals under the Motor Vehicles Act.',
    paragraphs: [
      'Road accidents often leave injured persons and families dealing with medical costs, loss of earnings, and insurer objections. Chambers assist with Motor Vehicle Original Petitions (MVOP) before Motor Accident Claims Tribunals (MACT) and Motor Accident Civil Miscellaneous Appeals (MACMA) before the High Court under Section 173 of the Motor Vehicles Act.',
      'Key supporting records include the FIR, scene panchanama, Motor Vehicle Inspector (MVI) report, charge sheet, hospital discharge summaries, medical bills, and income proof.',
    ],
    bullets: [
      'Injury and fatal motor accident compensation petitions (MVOP) before MACT',
      'High Court compensation enhancement and insurer liability appeals (MACMA)',
    ],
    changefreq: 'monthly',
    priority: '0.80',
    includeInSitemap: true,
  },
  {
    path: '/commercial-arbitration-lawyer-hyderabad',
    title: 'Commercial Disputes & Arbitration Advocate Hyderabad | Arun Alluri',
    description:
      'General information on commercial court appeals, Section 34 arbitration challenges, and company law appeals with Arun Alluri, Advocate in Hyderabad.',
    h1: 'Commercial, Corporate & Arbitration Matters',
    subtitle: 'Commercial court appeals, arbitration proceedings under Sections 9, 11, 34, and 37, and company law appeals.',
    paragraphs: [
      'Commercial disputes require careful attention to contract wording, invoices, limitation timelines, and statutory remedies under the Commercial Courts Act and the Arbitration and Conciliation Act.',
      'Appearance and drafting cover Commercial Court appeals, arbitration settlements and award challenges before Arbitral Tribunals and the High Court, as well as company law appellate proceedings before NCLT / NCLAT.',
    ],
    bullets: [
      'Commercial appeals under the Commercial Courts Act',
      'Arbitration settlements and Section 9 / 11 / 34 / 37 proceedings',
      'Company law appeals before NCLT / NCLAT and the High Court',
    ],
    changefreq: 'monthly',
    priority: '0.80',
    includeInSitemap: true,
  },
  {
    path: '/election-petitions-telangana',
    title: 'Election Petitions & Municipal Law Advocate Telangana | Arun Alluri',
    description:
      'General information on election petitions under the Representation of the People Act and local body laws with Arun Alluri, Advocate in Hyderabad.',
    h1: 'Election Law & Election Petitions — Telangana',
    subtitle: 'Election petitions before designated Election Tribunals and the High Court.',
    paragraphs: [
      'Election challenges are governed by strict statutory rules on pleading, verification, security deposits, and tight limitation timelines (such as 45 days under the Representation of the People Act, 1951).',
      'Chambers assist in election petitions and interlocutory applications concerning nomination scrutiny, electoral rolls, and statutory compliance across Assembly, Parliamentary, and local body matters.',
    ],
    bullets: [
      'Assembly and Parliamentary election petitions before designated High Court Election Benches',
      'Municipal and local body election petitions before Election Tribunals',
    ],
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
      'Plain-language explainer by Arun Alluri, Advocate in Hyderabad on anticipatory bail under BNSS Section 482, court factors, and required documents.',
    h1: 'What Is Anticipatory Bail and When Can Someone Apply for It?',
    subtitle: 'A plain-language overview of pre-arrest bail under BNSS Section 482 / CrPC Section 438.',
    paragraphs: [
      'Anticipatory bail is a legal safeguard allowing a person who fears arrest in a non-bailable offence to seek a direction from a Sessions Court or High Court for release on bail in the event of arrest under Section 482 of the Bharatiya Nagarik Suraksha Sanhita (BNSS), corresponding to Section 438 of the former CrPC.',
      'Courts examine the nature and gravity of the accusation, whether custodial interrogation is necessary, prior civil or commercial disputes behind the complaint, and cooperation with investigation. General information only — not legal advice.',
    ],
    bullets: [
      'Applies only to non-bailable offences with reasonable apprehension of arrest.',
      'Special statutes may contain specific statutory conditions that must be verified first.',
      'FIR copy, police notices, and relevant records should be reviewed before filing.',
    ],
    changefreq: 'monthly',
    priority: '0.75',
    includeInSitemap: true,
  },
  {
    path: '/insights/how-long-does-divorce-take',
    title: 'How Mutual Consent & Contested Divorce Proceed in Family Court | Arun Alluri, Advocate',
    description:
      'Overview by Arun Alluri, Advocate in Hyderabad explaining Family Court stages for mutual consent divorce and contested matrimonial cases in India.',
    h1: 'How Long Does a Divorce Proceeding Typically Take?',
    subtitle: 'Understanding procedural stages in Family Courts for mutual consent versus contested divorce petitions.',
    paragraphs: [
      'The duration of a divorce proceeding depends primarily on whether both spouses petition jointly by mutual consent or whether one spouse files a contested petition on statutory grounds. Timelines depend on court dockets, mediation outcomes, and service of notice.',
      'Mutual consent petitions generally involve two motions and settled terms regarding maintenance and custody, whereas contested proceedings involve service of notice, mandatory counselling or mediation, pleadings, oral and documentary evidence, and final arguments.',
    ],
    bullets: [
      'Mutual consent petitions proceed on two motions with agreed settlement terms.',
      'Contested matters involve pleadings, mediation, evidence, and cross-examination.',
      'Client identity and family records remain strictly confidential.',
    ],
    changefreq: 'monthly',
    priority: '0.75',
    includeInSitemap: true,
  },
  {
    path: '/insights/what-is-a-writ-petition',
    title: 'Understanding Article 226 Writ Petitions in the High Court | Arun Alluri, Advocate',
    description:
      'Informational guide by Arun Alluri, Advocate in Hyderabad explaining Article 226 writ petitions, Mandamus, Certiorari, and High Court procedures.',
    h1: 'What Is a Writ Petition and When Do Citizens Approach the High Court?',
    subtitle: 'How Article 226 authorizes the High Court to review unlawful administrative action or inaction.',
    paragraphs: [
      'Article 226 of the Constitution of India authorizes every High Court to issue writs—including Mandamus, Certiorari, Habeas Corpus, Prohibition, and Quo Warranto—to any person or government authority within its territorial jurisdiction to enforce fundamental or legal rights.',
      'Common situations include challenging orders passed without notice or fair hearing, seeking directions to decide pending statutory applications, or restraining unlawful interference without due process of law. General information only — not legal advice.',
    ],
    bullets: [
      'Directed against State authorities and public bodies performing statutory duties.',
      'Challenged orders and acknowledged representations should be compiled prior to filing.',
    ],
    changefreq: 'monthly',
    priority: '0.75',
    includeInSitemap: true,
  },
];

export const STATIC_PUBLIC_ROUTES: RouteSeoEntry[] = [
  {
    path: '/',
    title: 'Arun Alluri, Advocate | High Court Telangana | Hyderabad',
    description:
      'Arun Alluri, Advocate (TS/2834/2026) in Hyderabad. General legal information across High Court Telangana, criminal, civil, writ, family, MACT, and arbitration.',
    h1: 'Arun Alluri, Advocate — High Court for the State of Telangana',
    subtitle: 'Bar Enrolment No. TS/2834/2026 · Chambers at 10-12, Saradhanagar, Saroor Nagar, Hyderabad · English & Telugu.',
    paragraphs: [
      'Arun Alluri, Advocate practises before the High Court for the State of Telangana in Hyderabad and appears in matters across Telangana and Andhra Pradesh.',
      'With 3 years of legal experience gained during internship and practice under the guidance of a senior advocate, chambers assist individuals, families, and businesses across seven practice areas: Criminal Law, Constitutional & Writ Jurisdiction, Civil Law, Family Law, Motor Accident & Insurance Claims, Commercial & Arbitration Matters, and Election Law.',
      'This website provides general information only in accordance with Bar Council of India Rule 36. It does not advertise, solicit work, or constitute legal advice. Consultation requests may be submitted online or via +91 8790274174.',
    ],
    bullets: [
      'Bar Enrolment: TS/2834/2026 (Bar Council of Telangana)',
      'Primary Forum: High Court for the State of Telangana & Trial Courts across Telangana and Andhra Pradesh',
      'Office Address: 10-12, Saradhanagar, Saroor Nagar, Hyderabad',
      'Languages: English & Telugu · Phone & WhatsApp: +91 8790274174',
    ],
    changefreq: 'weekly',
    priority: '1.0',
    includeInSitemap: true,
  },
  {
    path: '/about',
    title: 'About Arun Alluri, Advocate | TS/2834/2026 Hyderabad',
    description:
      'Profile of Arun Alluri, Advocate (TS/2834/2026), High Court for the State of Telangana, Hyderabad, with 3 years of experience across Telangana and AP courts.',
    h1: 'About Arun Alluri, Advocate (TS/2834/2026)',
    subtitle: 'High Court for the State of Telangana · Hyderabad Chambers · English & Telugu.',
    paragraphs: [
      'Arun Alluri is an enrolled Advocate (Bar Enrolment No. TS/2834/2026) practising before the High Court for the State of Telangana in Hyderabad and appearing in matters across Telangana and Andhra Pradesh.',
      'Over 3 years of legal training and practice—gained during internship and active work under the guidance of a senior advocate—he has worked on drafting petitions, preparing legal research, assisting in High Court hearings, and managing trial and appellate records across Criminal, Writ, Civil, Family, Motor Accident, Commercial, and Election matters.',
      'Clients receive clear explanations in English or Telugu, realistic procedural timelines, and careful attention to paperwork before any filing is initiated.',
    ],
    bullets: [
      'Enrolment Number: TS/2834/2026',
      'Office: 10-12, Saradhanagar, Saroor Nagar, Hyderabad',
      'Consultation Languages: English & Telugu',
    ],
    changefreq: 'monthly',
    priority: '0.9',
    includeInSitemap: true,
  },
  {
    path: '/practice-areas',
    title: 'Practice Areas | Arun Alluri, Advocate Hyderabad',
    description:
      'Overview of seven practice areas handled by Arun Alluri, Advocate in Hyderabad: criminal, constitutional writ, civil, family, MACT, commercial, and election.',
    h1: 'Areas of Practice — Telangana & Andhra Pradesh Courts',
    subtitle: 'Seven focused practice groups before the High Court for the State of Telangana and trial courts.',
    paragraphs: [
      'Informed by three years of internship and practice under senior guidance, chambers handle drafting, research, and representation across Criminal Law, Constitutional & Writ Jurisdiction, Civil Law, Family Law, Motor Accident Claims, Commercial & Arbitration Disputes, and Election Law.',
      'Each practice section outlines court forums, common procedural questions, and documents to assemble prior to a formal consultation.',
    ],
    bullets: [
      'Criminal Law (Bail, Anticipatory Bail, Quash Petitions, POCSO, PMLA)',
      'Constitutional & Writ Jurisdiction (Article 226 Writ Petitions & Writ Appeals)',
      'Civil Law (Suits, First Appeals, Execution Petitions, Land Acquisition)',
      'Family Law (Mutual & Contested Divorce, Maintenance, Custody)',
      'Motor Accident & Insurance Claims (MACT & MACMA Appeals)',
      'Commercial, Corporate & Arbitration (Commercial Appeals, Arbitration, NCLT/NCLAT)',
      'Election Law (Assembly, Parliamentary & Local Body Election Petitions)',
    ],
    changefreq: 'monthly',
    priority: '0.9',
    includeInSitemap: true,
  },
  {
    path: '/help-tools',
    title: 'Client Utilities & Checklists | Arun Alluri, Advocate Hyderabad',
    description:
      'Client utilities by Arun Alluri, Advocate in Hyderabad: 3-question matter guide, document checklists, court timelines, citation formatter, and status lookup.',
    h1: 'Client Utilities, Document Checklists & Booking Status',
    subtitle: 'Interactive matter triage guide, printable checklists, High Court citation helper, and booking reference lookup.',
    paragraphs: [
      'Prepare effectively for a chamber or telephone consultation using structured document checklists for Criminal, Writ, Civil, Family, Motor Accident, Commercial, and Election matters.',
      'Visitors can also review general procedural stages, format Telangana High Court case references, and check the status of an existing consultation request using its reference number.',
    ],
    bullets: [
      'Guided 3-question matter orientation tool',
      'Printable document checklists by court jurisdiction',
      'Consultation request status lookup by reference ID',
    ],
    changefreq: 'monthly',
    priority: '0.8',
    includeInSitemap: true,
  },
  {
    path: '/client-tools',
    title: 'Client Utilities & Checklists | Arun Alluri, Advocate Hyderabad',
    description:
      'Client utilities by Arun Alluri, Advocate in Hyderabad: 3-question matter guide, document checklists, court timelines, citation formatter, and status lookup.',
    h1: 'Client Utilities & Document Preparation Guides',
    subtitle: 'Structured checklists and consultation booking status lookup for Arun Alluri, Advocate.',
    paragraphs: [
      'Assemble FIR copies, impugned orders, sale deeds, marriage certificates, MACT records, or commercial contracts in chronological order prior to consultation.',
      'Check an existing consultation request status or submit a new brief via the consultation booking form.',
    ],
    changefreq: 'monthly',
    priority: '0.7',
    includeInSitemap: false,
  },
  {
    path: '/insights',
    title: 'Legal Insights & Guides | Arun Alluri, Advocate Hyderabad',
    description:
      'Plain-language legal guides by Arun Alluri, Advocate in Hyderabad explaining anticipatory bail, divorce procedures, Article 226 writ petitions, and glossary.',
    h1: 'Plain-Language Legal Insights & Explainers',
    subtitle: 'General procedural overviews in English and Telugu — informational only, not legal advice.',
    paragraphs: [
      'Read factual, plain-language legal explainers covering anticipatory bail under BNSS / CrPC, Family Court divorce stages, and Article 226 writ jurisdiction in the High Court for the State of Telangana.',
      'These notes are prepared strictly for general public awareness in compliance with Bar Council of India guidelines and do not substitute for case-specific legal review.',
    ],
    bullets: [
      'What Is Anticipatory Bail and When Can Someone Apply for It?',
      'How Long Does a Divorce Proceeding Typically Take?',
      'What Is a Writ Petition and When Do Citizens Approach the High Court?',
    ],
    changefreq: 'weekly',
    priority: '0.85',
    includeInSitemap: true,
  },
  {
    path: '/articles',
    title: 'Legal Insights & Guides | Arun Alluri, Advocate Hyderabad',
    description:
      'Plain-language legal guides by Arun Alluri, Advocate in Hyderabad explaining anticipatory bail, divorce procedures, Article 226 writ petitions, and glossary.',
    h1: 'Legal Articles & Procedural Explainers',
    subtitle: 'General informational guides on Indian High Court and trial court procedures.',
    paragraphs: [
      'Explore bilingual legal explainers on bail applications, Family Court procedure, and constitutional writ remedies before the High Court for the State of Telangana.',
    ],
    changefreq: 'weekly',
    priority: '0.7',
    includeInSitemap: false,
  },
  {
    path: '/gallery',
    title: 'Chamber Updates & Photo Gallery | Arun Alluri, Advocate Hyderabad',
    description:
      'Chamber updates and official photo archive of Arun Alluri, Advocate (TS/2834/2026) at Saroor Nagar chambers and High Court for Telangana in Hyderabad.',
    h1: 'Chamber Updates & Official Photo Gallery',
    subtitle: 'Chamber announcements and visual archive from Hyderabad — read-only public gallery.',
    paragraphs: [
      'View verified chamber updates, office premises at Saroor Nagar, Hyderabad, and public archive photographs published directly by the chambers of Advocate Arun Alluri.',
    ],
    changefreq: 'weekly',
    priority: '0.8',
    includeInSitemap: true,
  },
  {
    path: '/updates',
    title: 'Chamber Updates & Photo Gallery | Arun Alluri, Advocate Hyderabad',
    description:
      'Chamber updates and official photo archive of Arun Alluri, Advocate (TS/2834/2026) at Saroor Nagar chambers and High Court for Telangana in Hyderabad.',
    h1: 'Chamber Updates & Public Notices',
    subtitle: 'Verified updates and visual records from the chambers of Arun Alluri, Advocate.',
    paragraphs: [
      'Access published chamber announcements, schedule updates, and archive photographs from Hyderabad.',
    ],
    changefreq: 'weekly',
    priority: '0.7',
    includeInSitemap: false,
  },
  {
    path: '/contact',
    title: 'Contact & Consultation Booking | Arun Alluri, Advocate Hyderabad',
    description:
      'Contact Arun Alluri, Advocate in Saroor Nagar, Hyderabad to book an office, phone, or video consultation or check request status. Call +91 8790274174.',
    h1: 'Contact & Consultation Booking',
    subtitle: '10-12, Saradhanagar, Saroor Nagar, Hyderabad · Phone & WhatsApp: +91 8790274174.',
    paragraphs: [
      'Request an in-person chamber appointment in Saroor Nagar, Hyderabad, or a scheduled telephone consultation in English or Telugu. Submission of a consultation request does not create an advocate-client relationship until confirmed in writing.',
      'Email: arunalluri14@gmail.com · Telephone & WhatsApp: +91 8790274174.',
    ],
    bullets: [
      'Chamber Address: 10-12, Saradhanagar, Saroor Nagar, Hyderabad, Telangana',
      'Telephone & WhatsApp: +91 8790274174',
      'Email: arunalluri14@gmail.com',
    ],
    changefreq: 'monthly',
    priority: '0.9',
    includeInSitemap: true,
  },
  {
    path: '/legal-notice',
    title: 'Legal Notice & BCI Rule 36 Disclaimer | Arun Alluri, Advocate',
    description:
      'Bar Council of India Rule 36 notice and statutory disclaimer for the informational website of Arun Alluri, Advocate (TS/2834/2026), Saroor Nagar, Hyderabad.',
    h1: 'Legal Notice & Bar Council of India Rule 36 Disclaimer',
    subtitle: 'Mandatory regulatory notice under the Rules framed by the Bar Council of India.',
    paragraphs: [
      'Under the rules of the Bar Council of India (Rule 36 of Section IV, Chapter II, Part VI), advocates are prohibited from soliciting work or advertising. This website provides only general, factual information about Arun Alluri, Advocate (Bar Enrolment No. TS/2834/2026), Hyderabad, solely at the visitor’s own request.',
      'No content on this website constitutes legal advice, solicitation, advertisement, or an invitation to establish a lawyer-client relationship. Any personal records shared through consultation forms are treated with strict professional confidentiality.',
    ],
    changefreq: 'yearly',
    priority: '0.5',
    includeInSitemap: true,
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | Arun Alluri, Advocate Hyderabad',
    description:
      'Privacy and confidentiality standards governing consultation requests and visitor inquiries submitted to Arun Alluri, Advocate in Saroor Nagar, Hyderabad.',
    h1: 'Privacy & Client Confidentiality Policy',
    subtitle: 'How consultation inquiries and contact records are safeguarded.',
    paragraphs: [
      'Information submitted via consultation booking forms (name, phone number, email address, practice category, and brief matter summary) is used solely to review scheduling requests and communicate regarding a requested consultation.',
      'Records are treated confidentially and are not sold, published, or shared with third-party marketers. Do not transmit sealed or privileged originals unless specifically requested during an established consultation.',
    ],
    changefreq: 'yearly',
    priority: '0.4',
    includeInSitemap: true,
  },
  {
    path: '/terms',
    title: 'Terms of Use & BCI Disclaimer | Arun Alluri, Advocate Hyderabad',
    description:
      'Terms of use and Bar Council of India Rule 36 informational disclaimer for the chambers website of Arun Alluri, Advocate in Saroor Nagar, Hyderabad.',
    h1: 'Terms of Use & Informational Disclaimer',
    subtitle: 'Conditions governing use of this informational website for Arun Alluri, Advocate.',
    paragraphs: [
      'By accessing this website, the user acknowledges that there has been no advertisement, personal communication, solicitation, or inducement of any sort whatsoever from Arun Alluri, Advocate to solicit work.',
      'All material provided on these pages is for general informational purposes only. No advocate-client relationship is formed merely by reading pages or submitting an online scheduling request.',
    ],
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
