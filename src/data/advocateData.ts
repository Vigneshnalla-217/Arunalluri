import {
  BilingualText,
  GalleryPhoto,
  InsightArticle,
  PracticeArea,
  QuizQuestion,
  SocialLinks,
  TemplateItem,
} from '../types/legal';
import { EDITORIAL_IMAGES } from './editorialAssets';

/**
 * SINGLE EDITABLE DATA SOURCE
 * Update advocate details, practice areas, Telugu translations,
 * insights, and chamber gallery entries here without editing page components.
 */

export const ADVOCATE_PROFILE = {
  name: {
    en: 'Arun Alluri',
    te: 'అరుణ్ అల్లూరి',
  },
  designation: {
    en: 'Advocate',
    te: 'న్యాయవాది (అడ్వకేట్)',
  },
  fullTitle: {
    en: 'Arun Alluri, Advocate',
    te: 'అరుణ్ అల్లూరి, న్యాయవాది',
  },
  barNumber: 'TS/2834/2026',
  courts: {
    en: 'High Court for the State of Telangana, with matters across Telangana and Andhra Pradesh',
    te: 'తెలంగాణ రాష్ట్ర హైకోర్టు మరియు తెలంగాణ, ఆంధ్రప్రదేశ్ రాష్ట్రాలలోని న్యాయస్థానాలు',
  },
  primaryCourtShort: {
    en: 'High Court for the State of Telangana',
    te: 'తెలంగాణ రాష్ట్ర హైకోర్టు',
  },
  jurisdictionShort: {
    en: 'Telangana & Andhra Pradesh',
    te: 'తెలంగాణ & ఆంధ్రప్రదేశ్',
  },
  experienceLabel: {
    en: '3 Years',
    te: '3 సంవత్సరాలు',
  },
  experienceDetail: {
    en: '3 years of legal experience gained during internship and practice under the guidance of a senior advocate',
    te: 'సీనియర్ న్యాయవాది మార్గదర్శకత్వంలో ఇంటర్న్‌షిప్ మరియు ప్రాక్టీస్ ద్వారా పొందిన 3 సంవత్సరాల న్యాయ అనుభవం',
  },
  officeAddress: {
    en: '10-12, Saradhanagar, Saroor Nagar, Hyderabad',
    te: '10-12, శారదానగర్, సరూర్‌నగర్, హైదరాబాద్',
  },
  phoneDisplay: '8790274174',
  phoneHref: 'tel:+918790274174',
  whatsappHref: 'https://wa.me/918790274174',
  email: 'arunalluri14@gmail.com',
  instagramHandle: '@voice.of.arun',
  instagramUrl:
    'https://www.instagram.com/voice.of.arun?utm_source=ig_web_button_share_sheet&fqnt=ZDNlZDc0MzIxNw==',
  socialLinks: {
    instagram:
      'https://www.instagram.com/voice.of.arun?utm_source=ig_web_button_share_sheet&fqnt=ZDNlZDc0MzIxNw==',
    instagramHandle: '@voice.of.arun',
  } satisfies SocialLinks,
  languages: {
    en: 'English & Telugu',
    te: 'ఇంగ్లీష్ & తెలుగు',
  },
  photos: {
    aboutFull: '/assets/chambers/arun-chambers-full.webp',
    heroPortrait: '/arun-alluri-advocate-hyderabad.jpg',
    heroPortraitFallback: EDITORIAL_IMAGES.heroPortrait,
    studioPortrait: '/assets/chambers/arun-studio.webp',
  },
  bciDisclaimer: {
    en: 'This website provides general information only. It is not legal advice and does not solicit work. A lawyer-client relationship begins only after written confirmation.',
    te: 'ఈ వెబ్‌సైట్ కేవలం సాధారణ సమాచారం మాత్రమే అందిస్తుంది. ఇది న్యాయ సలహా కాదు మరియు పనిని ఆకర్షించే ప్రకటన కాదు. లిఖితపూర్వక నిర్ధారణ తర్వాత మాత్రమే న్యాయవాది–క్లయింట్ సంబంధం ప్రారంభమవుతుంది.',
  },
};

export const UI_COPY = {
  nav: {
    practiceAreas: { en: 'Practice Areas', te: 'న్యాయ సేవలు' },
    about: { en: 'About', te: 'పరిచయం' },
    gallery: { en: 'Gallery', te: 'గ్యాలరీ' },
    helpTools: { en: 'Client Utilities', te: 'సహాయ సాధనాలు' },
    articles: { en: 'Legal Insights', te: 'వ్యాసాలు' },
    bookConsultation: { en: 'Book Consultation', te: 'సంప్రదింపు బుక్ చేయండి' },
    contact: { en: 'Contact', te: 'సంప్రదించండి' },
  },
  utility: {
    urgentShortcut: {
      en: 'Urgent matter? Call now',
      te: 'అత్యవసర విషయమా? ఇప్పుడే కాల్ చేయండి',
    },
    urgentContext: {
      en: 'For arrest risk, police notice, or urgent stay applications',
      te: 'అరెస్టు భయం, పోలీసు నోటీసు లేదా అత్యవసర స్టే పిటిషన్ల కోసం',
    },
    languageLabel: {
      en: 'తెలుగు',
      te: 'English',
    },
  },
  hero: {
    kicker: {
      en: 'High Court for the State of Telangana · Bar Enrolment TS/2834/2026',
      te: 'తెలంగాణ రాష్ట్ర హైకోర్టు · బార్ నమోదు సంఖ్య TS/2834/2026',
    },
    headline: {
      en: 'Clear, structured representation before the High Court and trial courts.',
      te: 'హైకోర్టు మరియు దిగువ కోర్టులలో స్పష్టమైన, క్రమబద్ధమైన న్యాయ ప్రాతినిధ్యం.',
    },
    subhead: {
      en: 'Arun Alluri, Advocate assists individuals, families, and businesses across Telangana and Andhra Pradesh in criminal, writ, civil, family, motor accident, commercial, and election matters.',
      te: 'అరుణ్ అల్లూరి, న్యాయవాది తెలంగాణ మరియు ఆంధ్రప్రదేశ్ వ్యాప్తంగా క్రిమినల్, రిట్, సివిల్, కుటుంబ, మోటార్ యాక్సిడెంట్, వాణిజ్య మరియు ఎన్నికల సంబంధిత కేసులలో వ్యక్తులు, కుటుంబాలు మరియు సంస్థలకు న్యాయ సహాయం అందిస్తున్నారు.',
    },
    primaryCta: {
      en: 'Book a consultation',
      te: 'సంప్రదింపు బుక్ చేయండి',
    },
    secondaryCta: {
      en: 'WhatsApp now',
      te: 'వాట్సాప్ చేయండి',
    },
    imageCaption: {
      en: 'High Court for the State of Telangana, Hyderabad',
      te: 'తెలంగాణ రాష్ట్ర హైకోర్టు, హైదరాబాద్',
    },
  },
  trustStrip: {
    barLabel: { en: 'Bar Enrolment', te: 'బార్ నమోదు సంఖ్య' },
    courtLabel: { en: 'Primary Forum', te: 'ప్రధాన న్యాయస్థానం' },
    experienceLabel: { en: 'Practice & Training', te: 'అనుభవం' },
    regionLabel: { en: 'Jurisdiction', te: 'ప్రాంత పరిధి' },
  },
  sections: {
    practiceAreasTitle: {
      en: 'Areas of Practice',
      te: 'న్యాయ సేవా విభాగాలు',
    },
    practiceAreasSubtitle: {
      en: 'Seven focused practice groups informed by three years of internship and practice under senior guidance.',
      te: 'సీనియర్ న్యాయవాది మార్గదర్శకత్వంలో మూడు సంవత్సరాల ఇంటర్న్‌షిప్ మరియు ప్రాక్టీస్ అనుభవంతో కూడిన ఏడు ప్రధాన న్యాయ విభాగాలు.',
    },
    howItWorksTitle: {
      en: 'How Consultation Works',
      te: 'సంప్రదింపు ప్రక్రియ ఎలా పనిచేస్తుంది',
    },
    howItWorksSubtitle: {
      en: 'A transparent four-step workflow from your initial brief to scheduled court appearances.',
      te: 'మీ ప్రాథమిక సమాచారం నుండి కోర్టు విచారణల వరకు పారదర్శకమైన నాలుగు దశల విధానం.',
    },
    aboutTitle: {
      en: 'About Arun Alluri',
      te: 'అరుణ్ అల్లూరి గురించి',
    },
    intakeTitle: {
      en: 'Guided Matter Intake Assistant',
      te: 'ప్రాథమిక కేసు అవగాహన సహాయకుడు',
    },
    insightsTitle: {
      en: 'Plain-Language Legal Insights',
      te: 'సులభమైన భాషలో న్యాయ సమాచారం',
    },
    contactTitle: {
      en: 'Contact & Consultation Booking',
      te: 'సంప్రదింపు & అపాయింట్‌మెంట్ బుకింగ్',
    },
  },
  howItWorksSteps: [
    {
      step: '01',
      title: {
        en: 'Submit your brief summary',
        te: 'మీ విషయాన్ని వివరించండి',
      },
      description: {
        en: 'Share a brief summary of your notice, FIR, dispute, or court order via the intake form or WhatsApp.',
        te: 'మీ నోటీసు, ఎఫ్‌ఐఆర్, వివాదం లేదా కోర్టు ఉత్తర్వు వివరాలను ఫారమ్ లేదా వాట్సాప్ ద్వారా క్లుప్తంగా తెలియజేయండి.',
      },
    },
    {
      step: '02',
      title: {
        en: 'Speak to the advocate',
        te: 'న్యాయవాదితో మాట్లాడండి',
      },
      description: {
        en: 'Attend an in-person chamber meeting in Saroor Nagar or a scheduled phone/video review to examine documents.',
        te: 'సరూర్‌నగర్ ఛాంబర్‌లో నేరుగా లేదా ఫోన్/వీడియో కాల్ ద్వారా మీ పత్రాలను పరిశీలించి చర్చించండి.',
      },
    },
    {
      step: '03',
      title: {
        en: 'Get a written plan and fee estimate',
        te: 'లిఖితపూర్వక ప్రణాళిక మరియు ఫీజు అంచనా పొందండి',
      },
      description: {
        en: 'Receive a clear procedural roadmap, court forum assessment, and written fee confirmation before engagement begins.',
        te: 'కేసు ప్రారంభించే ముందు స్పష్టమైన న్యాయ ప్రక్రియ, కోర్టు వివరాలు మరియు లిఖితపూర్వక ఫీజు అంచనాను పొందండి.',
      },
    },
    {
      step: '04',
      title: {
        en: 'Follow every update',
        te: 'ప్రతి పురోగతిని తెలుసుకోండి',
      },
      description: {
        en: 'Stay informed on filing numbers, listing dates, orders, and upcoming hearings across every stage.',
        te: 'ఫైలింగ్ నంబర్లు, విచారణ తేదీలు మరియు కోర్టు ఉత్తర్వుల వివరాలను ప్రతి దశలో క్రమంగా తెలుసుకోండి.',
      },
    },
  ],
  aboutBio: {
    heading: {
      en: 'Disciplined preparation grounded in High Court and trial court practice.',
      te: 'హైకోర్టు మరియు దిగువ కోర్టుల అనుభవంతో క్రమబద్ధమైన న్యాయ సిద్ధత.',
    },
    paragraphs: [
      {
        en: 'Arun Alluri is an enrolled Advocate (Bar Enrolment No. TS/2834/2026) practising before the High Court for the State of Telangana in Hyderabad, and appearing in matters across Telangana and Andhra Pradesh.',
        te: 'అరుణ్ అల్లూరి తెలంగాణ రాష్ట్ర హైకోర్టు (హైదరాబాద్) మరియు తెలంగాణ, ఆంధ్రప్రదేశ్ రాష్ట్రాలలోని ఇతర న్యాయస్థానాలలో ప్రాక్టీస్ చేస్తున్న న్యాయవాది (బార్ నమోదు సంఖ్య TS/2834/2026).',
      },
      {
        en: 'Over 3 years of legal training and practice—gained during internship and active work under the guidance of a senior advocate—he has worked on drafting petitions, preparing legal research, assisting in High Court hearings, and managing trial and appellate records across diverse branches of law.',
        te: 'సీనియర్ న్యాయవాది మార్గదర్శకత్వంలో ఇంటర్న్‌షిప్ మరియు ప్రాక్టీస్ ద్వారా పొందిన 3 సంవత్సరాల అనుభవంలో పిటిషన్ల తయారీ, న్యాయ పరిశోధన, హైకోర్టు విచారణలలో సహాయం మరియు వివిధ విభాగాల రికార్డుల నిర్వహణలో పనిచేశారు.',
      },
      {
        en: 'Clients receive clear explanations in English or Telugu, realistic procedural timelines, and careful attention to paperwork before any filing is initiated.',
        te: 'క్లయింట్లకు ఇంగ్లీష్ లేదా తెలుగులో స్పష్టమైన వివరణలు, వాస్తవిక కాలపరిమితి మరియు ప్రతి దరఖాస్తుకు ముందు పత్రాల సమగ్ర పరిశీలన అందించబడతాయి.',
      },
    ],
  },
  labels: {
    viewDetails: { en: 'View practice area', te: 'వివరాలు చూడండి' },
    bookThisMatter: { en: 'Book a consultation', te: 'సంప్రదింపు బుక్ చేయండి' },
    subMattersHeading: { en: 'Matters Worked On', te: 'పనిచేసిన ప్రధాన అంశాలు' },
    commonQuestionsHeading: { en: 'Common Questions', te: 'సాధారణ ప్రశ్నలు' },
    documentsHeading: { en: 'Documents usually needed', te: 'సాధారణంగా అవసరమైన పత్రాలు' },
    courtForumLabel: { en: 'Primary Forum', te: 'ప్రధాన కోర్టు పరిధి' },
    confidentialityBadge: { en: 'Strict Confidentiality Notice', te: 'అత్యంత గోప్యతా గమనిక' },
    generalInfoNote: {
      en: 'General information only — not legal advice.',
      te: 'సాధారణ సమాచారం మాత్రమే — ఇది న్యాయ సలహా కాదు.',
    },
  },
  stickyBar: {
    call: { en: 'Call', te: 'కాల్' },
    whatsapp: { en: 'WhatsApp', te: 'వాట్సాప్' },
    book: { en: 'Book', te: 'బుక్' },
  },
};

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'criminal',
    slug: 'criminal-lawyer-hyderabad',
    indexLabel: '01',
    seoTitle: {
      en: 'Criminal Law & Bail Petitions | Arun Alluri, Advocate Hyderabad',
      te: 'క్రిమినల్ లా & బెయిల్ పిటిషన్లు | అరుణ్ అల్లూరి, న్యాయవాది హైదరాబాద్',
    },
    seoDescription: {
      en: 'Information on criminal petitions, quash petitions, anticipatory bail, POCSO, and PMLA matters with Arun Alluri, Advocate at High Court Telangana, Hyderabad.',
      te: 'తెలంగాణ హైకోర్టులో క్రిమినల్ పిటిషన్లు, క్వాష్ పిటిషన్లు, ముందస్తు బెయిల్, పోక్సో మరియు PMLA కేసుల గురించి సాధారణ సమాచారం.',
    },
    title: {
      en: 'Criminal Law',
      te: 'క్రిమినల్ లా (నేర న్యాయశాస్త్రం)',
    },
    shortSummary: {
      en: 'Criminal petitions, quash petitions, anticipatory bail, POCSO matters, and PMLA proceedings.',
      te: 'క్రిమినల్ పిటిషన్లు, క్వాష్ పిటిషన్లు, ముందస్తు బెయిల్, పోక్సో మరియు మనీలాండరింగ్ (PMLA) కేసులు.',
    },
    plainExplanation: {
      en: 'Criminal proceedings carry immediate personal liberty implications and strict statutory timelines across Telangana and Andhra Pradesh. Through three years of internship and active practice under senior guidance, Arun Alluri, Advocate has worked on drafting pleadings, verifying charge-sheet records, and assisting in hearings before Magistrate Courts, Sessions Courts, Special Courts, and the High Court for the State of Telangana.\n\nWork in this area covers regular and anticipatory bail applications under Section 482 BNSS (formerly Section 438 CrPC), criminal petitions and FIR quash petitions under Section 528 BNSS (formerly Section 482 CrPC), criminal revisions and appeals, statutory notice compliance under Section 35 BNSS, sensitive matters under the POCSO Act, and proceedings under the Prevention of Money Laundering Act (PMLA). Each brief begins with a structured reading of the First Information Report, remand report, witness statements, and documentary timeline before filing any application.',
      te: 'క్రిమినల్ కేసులు వ్యక్తిగత స్వేచ్ఛపై తక్షణ ప్రభావం చూపుతాయి మరియు తెలంగాణ, ఆంధ్రప్రదేశ్ న్యాయస్థానాలలో కఠినమైన కాలపరిమితులను కలిగి ఉంటాయి. సీనియర్ న్యాయవాది మార్గదర్శకత్వంలో మూడు సంవత్సరాల ఇంటర్న్‌షిప్ మరియు ప్రాక్టీస్ ద్వారా, అరుణ్ అల్లూరి మేజిస్ట్రేట్ కోర్టులు, సెషన్స్ కోర్టులు, ప్రత్యేక కోర్టులు మరియు తెలంగాణ రాష్ట్ర హైకోర్టు ముందు పిటిషన్ల తయారీ, చార్జిషీట్ రికార్డుల పరిశీలన మరియు విచారణలలో పనిచేశారు.\n\nఈ విభాగంలో BNSS సెక్షన్ 482 (పాత CrPC 438) కింద ముందస్తు బెయిల్ మరియు సాధారణ బెయిల్ దరఖాస్తులు, BNSS సెక్షన్ 528 (పాత CrPC 482) కింద ఎఫ్‌ఐఆర్ క్వాష్ పిటిషన్లు, క్రిమినల్ రివిజన్లు, సెక్షన్ 35 BNSS నోటీసు అంశాలు, పోక్సో (POCSO) కేసులు మరియు PMLA విచారణలు ఉంటాయి. ఏ దరఖాస్తు దాఖలు చేసే ముందైనా ఎఫ్‌ఐఆర్, రిమాండ్ రిపోర్టు మరియు సంబంధిత పత్రాలను క్రమపద్ధతిలో పరిశీలిస్తారు.',
    },
    subMatters: [
      { en: 'Criminal petitions and FIR / charge-sheet quash petitions (Section 528 BNSS / 482 CrPC)', te: 'క్రిమినల్ పిటిషన్లు మరియు ఎఫ్‌ఐఆర్ క్వాష్ పిటిషన్లు (528 BNSS / 482 CrPC)' },
      { en: 'Anticipatory bail and regular bail applications before Sessions & High Court', te: 'సెషన్స్ మరియు హైకోర్టులలో ముందస్తు బెయిల్ మరియు సాధారణ బెయిల్ దరఖాస్తులు' },
      { en: 'Criminal revision petitions, criminal appeals, and stay of proceedings', te: 'క్రిమినల్ రివిజన్ పిటిషన్లు, అప్పీళ్లు మరియు విచారణ స్టే దరఖాస్తులు' },
      { en: 'POCSO matters before designated Special Courts with statutory confidentiality', te: 'ప్రత్యేక కోర్టులలో గోప్యతా నిబంధనలతో కూడిన పోక్సో (POCSO) కేసులు' },
      { en: 'Prevention of Money Laundering Act (PMLA) bail and attachment proceedings', te: 'మనీలాండరింగ్ నిరోధక చట్టం (PMLA) బెయిల్ మరియు అటాచ్‌మెంట్ కేసులు' },
    ],
    confidentialityNotice: {
      en: 'For POCSO and sensitive criminal matters, client identity, family details, and case records are kept strictly confidential in accordance with statutory protections.',
      te: 'పోక్సో మరియు సున్నితమైన క్రిమినల్ కేసులలో క్లయింట్ గుర్తింపు, కుటుంబ వివరాలు మరియు కేసు పత్రాలు చట్టపరమైన నిబంధనల ప్రకారం అత్యంత గోప్యంగా ఉంచబడతాయి.',
    },
    courtForum: {
      en: 'High Court for the State of Telangana & Sessions / Special Courts',
      te: 'తెలంగాణ రాష్ట్ర హైకోర్టు & సెషన్స్ / ప్రత్యేక కోర్టులు',
    },
    commonQuestions: [
      {
        question: {
          en: 'When can an anticipatory bail application be filed?',
          te: 'ముందస్తు బెయిల్ దరఖాస్తు ఎప్పుడు దాఖలు చేయవచ్చు?',
        },
        answer: {
          en: 'When a person has a reasonable apprehension of arrest in connection with a non-bailable offence, an application may be moved before the Sessions Court or the High Court depending on the stage and facts of the matter.',
          te: 'బెయిల్ లేని నేరారోపణలో అరెస్టు అయ్యే అవకాశం ఉందని సహేతుకమైన ఆందోళన ఉన్నప్పుడు, కేసు పరిస్థితిని బట్టి సెషన్స్ కోర్టు లేదా హైకోర్టులో ముందస్తు బెయిల్ కోసం దరఖాస్తు చేయవచ్చు.',
        },
      },
      {
        question: {
          en: 'What is a quash petition before the High Court?',
          te: 'హైకోర్టులో క్వాష్ పిటిషన్ అంటే ఏమిటి?',
        },
        answer: {
          en: 'A quash petition seeks the High Court’s intervention to set aside an FIR or criminal proceedings where the allegations on their face do not disclose an offence, are barred by law, or represent a civil dispute given a criminal colour.',
          te: 'ఎఫ్‌ఐఆర్ లేదా క్రిమినల్ చర్యలలో ప్రాథమికంగా నేరం రుజువు కానప్పుడు, చట్టపరంగా చెల్లనప్పుడు లేదా సివిల్ వివాదాన్ని క్రిమినల్ కేసుగా మార్చినప్పుడు వాటిని రద్దు చేయాలని కోరుతూ హైకోర్టులో వేసే పిటిషన్‌ను క్వాష్ పిటిషన్ అంటారు.',
        },
      },
      {
        question: {
          en: 'How are PMLA and special statute bail matters handled?',
          te: 'PMLA మరియు ప్రత్యేక చట్టాల బెయిల్ అంశాలు ఎలా పరిశీలించబడతాయి?',
        },
        answer: {
          en: 'Special statutes such as PMLA and POCSO contain specific statutory conditions and designated Special Courts. Thorough review of the ECIR, complaint, remand report, and documentary trail is essential before preparing pleadings.',
          te: 'PMLA మరియు పోక్సో వంటి ప్రత్యేక చట్టాలకు ప్రత్యేక నిబంధనలు మరియు ప్రత్యేక కోర్టులు ఉంటాయి. పిటిషన్ సిద్ధం చేసే ముందు ECIR, ఫిర్యాదు, రిమాండ్ రిపోర్టు మరియు సంబంధిత పత్రాలను లోతుగా పరిశీలించడం అవసరం.',
        },
      },
    ],
    documentsToBring: [
      { en: 'Copy of FIR, Private Complaint, or ECIR / Summons issued by the court or agency', te: 'ఎఫ్‌ఐఆర్, ప్రైవేట్ ఫిర్యాదు లేదా ECIR / సమన్ల కాపీ' },
      { en: 'Police notice (Section 41A CrPC / Section 35 BNSS), if issued by the station', te: 'పోలీసు నోటీసు (41A CrPC / 35 BNSS), జారీ అయినట్లయితే' },
      { en: 'Charge sheet, witness statements, or Remand Case Diary, if filed', te: 'చార్జిషీట్, సాక్షుల వాంగ్మూలాలు లేదా రిమాండ్ కేస్ డైరీ (దాఖలైతే)' },
      { en: 'Earlier bail rejection orders or docket orders from Trial or Sessions Court', te: 'దిగువ కోర్టు లేదా సెషన్స్ కోర్టు బెయిల్ తిరస్కరణ ఉత్తర్వులు' },
      { en: 'Supporting agreements, messages, or medical and bank records relevant to the defence', te: 'వివాదానికి సంబంధించిన ఒప్పందాలు, సందేశాలు లేదా బ్యాంకు/వైద్య రికార్డులు' },
    ],
  },
  {
    id: 'constitutional-writ',
    slug: 'writ-petitions-telangana-high-court',
    indexLabel: '02',
    seoTitle: {
      en: 'Writ Petitions & Writ Appeals | Telangana High Court Advocate',
      te: 'రిట్ పిటిషన్లు & రిట్ అప్పీళ్లు | తెలంగాణ హైకోర్టు న్యాయవాది',
    },
    seoDescription: {
      en: 'Information on Article 226 writ petitions and writ appeals before the High Court for Telangana in Hyderabad by Arun Alluri, Advocate (TS/2834/2026).',
      te: 'తెలంగాణ రాష్ట్ర హైకోర్టులో ఆర్టికల్ 226 రిట్ పిటిషన్లు మరియు రిట్ అప్పీళ్ల గురించి సమాచారం.',
    },
    title: {
      en: 'Constitutional & Writ Jurisdiction',
      te: 'రాజ్యాంగ & రిట్ న్యాయ పరిధి',
    },
    shortSummary: {
      en: 'Writ petitions under Article 226 and intra-court writ appeals challenging arbitrary administrative action.',
      te: 'ప్రభుత్వ లేదా చట్టబద్ధ సంస్థల ఉత్తర్వులను సవాలు చేసే ఆర్టికల్ 226 రిట్ పిటిషన్లు మరియు రిట్ అప్పీళ్లు.',
    },
    plainExplanation: {
      en: 'When a government department, municipal corporation, revenue officer, police authority, or statutory body acts without jurisdiction, ignores principles of natural justice, or fails to decide a pending statutory application, affected citizens may approach the High Court under Article 226 of the Constitution of India. Chambers assist with preparing sworn writ affidavits, compiling material papers, and addressing submissions before the Single Judge and Division Bench of the High Court for the State of Telangana.\n\nCommon areas include challenges to demolition or eviction notices without prior show-cause hearing, revenue mutation or Dharani / land record grievances, police inaction or interference in purely civil disputes, municipal and licensing permissions, public employment and service matters, and intra-court Writ Appeals under Clause 15 of the Letters Patent. Care is taken to verify prior written representations, statutory appeal remedies, and limitation before filing.',
      te: 'ప్రభుత్వ శాఖ, మున్సిపల్ కార్పొరేషన్, రెవెన్యూ అధికారి, పోలీసు అధికారి లేదా చట్టబద్ధ సంస్థ అధికారం లేకుండా వ్యవహరించినప్పుడు, సహజ న్యాయ సూత్రాలను ఉల్లంఘించినప్పుడు లేదా పెండింగ్ దరఖాస్తుపై స్పందించనప్పుడు పౌరులు భారత రాజ్యాంగంలోని ఆర్టికల్ 226 కింద హైకోర్టును ఆశ్రయించవచ్చు. తెలంగాణ రాష్ట్ర హైకోర్టులో సింగిల్ జడ్జి మరియు డివిజన్ బెంచ్ ముందు రిట్ అఫిడవిట్లు మరియు మెటీరియల్ పేపర్ల తయారీలో ఛాంబర్ సహాయం అందిస్తుంది.\n\nషో-కాజ్ నోటీసు లేకుండా కూల్చివేత నోటీసులు, రెవెన్యూ రికార్డుల అభ్యంతరాలు, సివిల్ వివాదాలలో పోలీసు జోక్యం, మున్సిపల్ అనుమతులు, ఉద్యోగ సర్వీస్ అంశాలు మరియు లెటర్స్ పేటెంట్ క్లాజ్ 15 కింద రిట్ అప్పీళ్లు ఇందులో ఉంటాయి. దరఖాస్తుకు ముందు మునుపటి వినతిపత్రాలు మరియు ప్రత్యామ్నాయ అప్పీల్ మార్గాలను సరిచూస్తారు.',
    },
    subMatters: [
      { en: 'Writ petitions (Mandamus, Certiorari, Habeas Corpus, Prohibition, Quo Warranto)', te: 'రిట్ పిటిషన్లు (మాండమస్, సెర్టియోరరి, హెబియస్ కార్పస్ మొదలైనవి)' },
      { en: 'Intra-court Writ Appeals before the Division Bench (Clause 15 Letters Patent)', te: 'డివిజన్ బెంచ్ ముందు రిట్ అప్పీళ్లు (క్లాజ్ 15 లెటర్స్ పేటెంట్)' },
      { en: 'Revenue, municipal, licensing, and statutory inaction challenges under Article 226', te: 'రెవెన్యూ, మున్సిపల్, లైసెన్సింగ్ మరియు చట్టబద్ధ అధికారుల నిర్లక్ష్యంపై రిట్లు' },
      { en: 'Contempt cases arising from non-compliance with High Court writ directions', te: 'హైకోర్టు రిట్ ఆదేశాలు అమలు చేయని పక్షంలో కంటెంప్ట్ పిటిషన్లు' },
    ],
    courtForum: {
      en: 'High Court for the State of Telangana (Single Judge & Division Bench)',
      te: 'తెలంగాణ రాష్ట్ర హైకోర్టు (సింగిల్ జడ్జి & డివిజన్ బెంచ్)',
    },
    commonQuestions: [
      {
        question: {
          en: 'Should I approach a civil court or file a writ petition?',
          te: 'సివిల్ కోర్టుకు వెళ్లాలా లేదా రిట్ పిటిషన్ వేయాలా?',
        },
        answer: {
          en: 'A writ petition is generally directed against the State or public authorities for violation of fundamental or statutory rights, or denial of natural justice. Purely private disputes or disputed questions of title usually belong in civil court.',
          te: 'ప్రభుత్వం లేదా ప్రభుత్వ సంస్థల చర్యల వల్ల ప్రాథమిక లేదా చట్టబద్ధ హక్కులకు భంగం కలిగినప్పుడు రిట్ పిటిషన్ వేస్తారు. ప్రైవేట్ వ్యక్తుల మధ్య ఆస్తి హక్కుల వివాదాలకు సాధారణంగా సివిల్ కోర్టును ఆశ్రయించాలి.',
        },
      },
      {
        question: {
          en: 'What is a Writ Appeal?',
          te: 'రిట్ అప్పీల్ అంటే ఏమిటి?',
        },
        answer: {
          en: 'Under Clause 15 of the Letters Patent, a party aggrieved by an order passed by a Single Judge in a writ petition may file a Writ Appeal before a two-judge Division Bench of the High Court within the limitation period.',
          te: 'రిట్ పిటిషన్‌పై సింగిల్ జడ్జి ఇచ్చిన ఉత్తర్వుతో సంతృప్తి చెందని పక్షం, నిర్ణీత గడువులోగా హైకోర్టు డివిజన్ బెంచ్ (ఇద్దరు న్యాయమూర్తుల ధర్మాసనం) ముందు రిట్ అప్పీల్ దాఖలు చేయవచ్చు.',
        },
      },
      {
        question: {
          en: 'Why are prior written representations important before filing a Mandamus?',
          te: 'మాండమస్ రిట్ దాఖలుకు ముందు రాతపూర్వక వినతిపత్రం ఎందుకు అవసరం?',
        },
        answer: {
          en: 'Courts normally look for proof that the petitioner first demanded performance from the competent authority in writing and allowed reasonable time before seeking a Writ of Mandamus.',
          te: 'హైకోర్టులో మాండమస్ ఆదేశాలు కోరే ముందు, సంబంధిత అధికారికి లిఖితపూర్వకంగా దరఖాస్తు ఇచ్చి తగిన సమయం ఇచ్చిన ఆధారాలను కోర్టు పరిశీలిస్తుంది.',
        },
      },
    ],
    documentsToBring: [
      { en: 'Impugned order, show-cause notice, memo, or proceeding challenged', te: 'సవాలు చేయదలిచిన ప్రభుత్వ ఉత్తర్వు, షో-కాజ్ నోటీసు లేదా మెమో' },
      { en: 'Copies of written representations submitted to authorities with acknowledgement or postal receipt', te: 'అధికారులకు సమర్పించిన వినతిపత్రాలు మరియు రశీదులు / పోస్టల్ రశీదు' },
      { en: 'Title deeds, patta passbooks, building permissions, or service records (as applicable)', te: 'ఆస్తి పత్రాలు, పట్టాదార్ పాస్‌బుక్, భవన అనుమతులు లేదా సర్వీస్ రికార్డులు' },
      { en: 'Chronological list of dates, earlier court orders, and statutory notices', te: 'తేదీల వారీగా సంఘటనల క్రమ పట్టిక మరియు మునుపటి కోర్టు ఉత్తర్వులు' },
    ],
  },
  {
    id: 'civil',
    slug: 'civil-lawyer-hyderabad',
    indexLabel: '03',
    seoTitle: {
      en: 'Civil Suits, Appeals & Land Acquisition | Arun Alluri, Advocate',
      te: 'సివిల్ దావాలు, అప్పీళ్లు & భూసేకరణ | అరుణ్ అల్లూరి, న్యాయవాది',
    },
    seoDescription: {
      en: 'Information on civil suits, first appeals, review petitions, execution petitions, and land acquisition with Arun Alluri, Advocate in Hyderabad courts.',
      te: 'తెలంగాణ మరియు ఆంధ్రప్రదేశ్‌లలో సివిల్ వివాదాలు, ఫస్ట్ అప్పీళ్లు, రివ్యూ పిటిషన్లు, ఎగ్జిక్యూషన్ పిటిషన్లు మరియు భూసేకరణ కేసులు.',
    },
    title: {
      en: 'Civil Law',
      te: 'సివిల్ లా (పౌర న్యాయశాస్త్రం)',
    },
    shortSummary: {
      en: 'Civil suits, first appeals, review petitions, execution proceedings, original petitions, and land acquisition.',
      te: 'సివిల్ దావాలు, ఫస్ట్ అప్పీళ్లు, రివ్యూ పిటిషన్లు, ఎగ్జిక్యూషన్ పిటిషన్లు, ఒరిజినల్ పిటిషన్లు మరియు భూసేకరణ కేసులు.',
    },
    plainExplanation: {
      en: 'Civil litigation addresses immovable property rights, title declarations, perpetual and temporary injunctions, specific performance of agreements of sale, partition suits among co-owners, money recovery, and statutory land compensation across Telangana and Andhra Pradesh. Experience gained under senior guidance covers trial-stage drafting in City Civil and District Courts alongside appellate and revisional work in the High Court.\n\nParticular care is given to verifying chain of title documents, registration entries, limitation under the Limitation Act, pecuniary jurisdiction, and interlocutory preservation orders before instituting a suit or defending one. Chambers also work on First Appeals (A.S.), Civil Revision Petitions (C.R.P.), Review Petitions, Original Petitions, Execution Petitions (E.P.) to enforce court decrees, and land acquisition compensation reference and enhancement proceedings.',
      te: 'సివిల్ వ్యాజ్యాలు స్థిరాస్తి హక్కులు, టైటిల్ డిక్లరేషన్, తాత్కాలిక మరియు శాశ్వత నిషేధాజ్ఞలు (ఇంజంక్షన్స్), విక్రయ ఒప్పందాల అమలు (Specific Performance), ఉమ్మడి ఆస్తి వాటాల పంపిణీ, డబ్బు వసూలు మరియు భూసేకరణ నష్టపరిహార అంశాలను కవర్ చేస్తాయి. సీనియర్ మార్గదర్శకత్వంలో పొందిన అనుభవంతో సిటీ సివిల్ కోర్టులు, జిల్లా కోర్టులు మరియు హైకోర్టులో డ్రాఫ్టింగ్ మరియు వాదనలలో సహాయం అందిస్తారు.\n\nదావా దాఖలు లేదా కౌంటర్‌కు ముందు లింక్ డాక్యుమెంట్లు, ఈసీ, కాలపరిమితి (Limitation Act) మరియు కోర్టు పరిధిని జాగ్రత్తగా పరిశీలిస్తారు. ఫస్ట్ అప్పీళ్లు (A.S.), సివిల్ రివిజన్ పిటిషన్లు (C.R.P.), రివ్యూ పిటిషన్లు, ఎగ్జిక్యూషన్ పిటిషన్లు (E.P.) మరియు భూసేకరణ పరిహార పెంపు పిటిషన్లు ఈ విభాగంలో భాగంగా ఉంటాయి.',
    },
    subMatters: [
      { en: 'Civil disputes and original civil suits (declaration, injunction, partition, recovery)', te: 'సివిల్ వివాదాలు మరియు అసలు దావాలు (డిక్లరేషన్, ఇంజంక్షన్, పంపిణీ, వసూలు)' },
      { en: 'First appeals (A.S.) and Civil Miscellaneous Appeals (C.M.A.)', te: 'ఫస్ట్ అప్పీళ్లు (A.S.) మరియు సివిల్ మిసెలేనియస్ అప్పీళ్లు (C.M.A.)' },
      { en: 'Review petitions and Civil Revision Petitions (Article 227 / Sec. 115 CPC)', te: 'రివ్యూ పిటిషన్లు మరియు సివిల్ రివిజన్ పిటిషన్లు (Art. 227 / Sec. 115 CPC)' },
      { en: 'Execution petitions (E.P.) and decree enforcement appeals', te: 'ఎగ్జిక్యూషన్ పిటిషన్లు (E.P.) మరియు డిక్రీ అమలు అప్పీళ్లు' },
      { en: 'Original petitions and land acquisition compensation reference matters', te: 'ఒరిజినల్ పిటిషన్లు మరియు భూసేకరణ నష్టపరిహార కేసులు' },
    ],
    courtForum: {
      en: 'City Civil Courts, District Courts & High Court for the State of Telangana / AP',
      te: 'సిటీ సివిల్ కోర్టులు, జిల్లా కోర్టులు & తెలంగాణ / ఆంధ్రప్రదేశ్ హైకోర్టులు',
    },
    commonQuestions: [
      {
        question: {
          en: 'Why do limitation periods matter in civil suits and first appeals?',
          te: 'సివిల్ దావాలు మరియు అప్పీళ్లలో కాలపరిమితి (Limitation) ఎందుకు ముఖ్యం?',
        },
        answer: {
          en: 'Under the Limitation Act, every suit, first appeal, review petition, or execution petition has a strict statutory deadline. Bringing certified copies promptly helps assess limitation accurately.',
          te: 'లిమిటేషన్ చట్టం ప్రకారం ప్రతి సివిల్ దావా, ఫస్ట్ అప్పీల్, రివ్యూ లేదా ఎగ్జిక్యూషన్ పిటిషన్‌కు నిర్ణీత గడువు ఉంటుంది. సర్టిఫైడ్ కాపీలను త్వరగా తీసుకురావడం వల్ల గడువును సరిగ్గా అంచనా వేయవచ్చు.',
        },
      },
      {
        question: {
          en: 'What happens in an Execution Petition (E.P.)?',
          te: 'ఎగ్జిక్యూషన్ పిటిషన్ (E.P.) లో ఏం జరుగుతుంది?',
        },
        answer: {
          en: 'Once a civil court passes a decree, if the losing party does not comply voluntarily, the decree-holder files an Execution Petition to enforce delivery of possession, attachment, or recovery through the court.',
          te: 'సివిల్ కోర్టు డిక్రీ ఇచ్చిన తర్వాత అవతలి పక్షం స్వచ్ఛందంగా అమలు చేయకపోతే, ఆస్తి స్వాధీనం లేదా డబ్బు వసూలు కోసం కోర్టు ద్వారా అమలు చేయడానికి ఎగ్జిక్యూషన్ పిటిషన్ దాఖలు చేస్తారు.',
        },
      },
      {
        question: {
          en: 'How are land acquisition compensation enhancement claims initiated?',
          te: 'భూసేకరణ పరిహార పెంపు పిటిషన్లు ఎలా ప్రారంభమవుతాయి?',
        },
        answer: {
          en: 'Where a landowner accepts an award under protest and seeks higher market value compensation, a written reference application must be submitted within statutory time limits before the Land Acquisition Collector or designated Authority.',
          te: 'భూ యజమాని అభ్యంతరంతో అవార్డును స్వీకరించి అధిక మార్కెట్ విలువను కోరితే, నిర్ణీత గడువులోపు సంబంధిత అధికారికి రాతపూర్వక రెఫరెన్స్ దరఖాస్తు ఇవ్వాలి.',
        },
      },
    ],
    documentsToBring: [
      { en: 'Registered sale deeds, link documents, patta passbooks, and encumbrance certificates (EC)', te: 'రిజిస్టర్డ్ సేల్ డీడ్లు, లింక్ డాక్యుమెంట్లు మరియు ఈసీ (EC)' },
      { en: 'Plaint, Written Statement, Issues, Judgment, and Decree (for appeals or execution)', te: 'ప్లెయింట్, రిటన్ స్టేట్‌మెంట్, తీర్పు మరియు డిక్రీ సర్టిఫైడ్ కాపీలు' },
      { en: 'Land acquisition award notice and Section 18 / Section 64 reference records', te: 'భూసేకరణ అవార్డు నోటీసు మరియు సంబంధిత రెఫరెన్స్ పత్రాలు' },
      { en: 'Sale agreements, payment receipts, legal notices exchanged, and municipal tax receipts', te: 'ఒప్పంద పత్రాలు, చెల్లింపు రశీదులు, లీగల్ నోటీసులు మరియు పన్ను రశీదులు' },
    ],
  },
  {
    id: 'family',
    slug: 'family-divorce-lawyer-hyderabad',
    indexLabel: '04',
    seoTitle: {
      en: 'Family Law & Divorce Matters | Arun Alluri, Advocate Hyderabad',
      te: 'కుటుంబ న్యాయశాస్త్రం & విడాకుల కేసులు | అరుణ్ అల్లూరి, న్యాయవాది',
    },
    seoDescription: {
      en: 'General information on mutual consent divorce, contested petitions, maintenance, and child custody with Arun Alluri, Advocate at Family Courts, Hyderabad.',
      te: 'హైదరాబాద్ కుటుంబ న్యాయస్థానాలలో పరస్పర అంగీకార విడాకులు, వివాదాస్పద విడాకులు, మెయింటెనెన్స్ మరియు కస్టడీ కేసుల సమాచారం.',
    },
    title: {
      en: 'Family Law',
      te: 'కుటుంబ న్యాయశాస్త్రం (ఫ్యామిలీ లా)',
    },
    shortSummary: {
      en: 'Divorce proceedings, mutual consent petitions, maintenance, and Family Court matters.',
      te: 'విడాకుల కేసులు, పరస్పర అంగీకార విడాకులు, భరణం మరియు కుటుంబ న్యాయస్థాన అంశాలు.',
    },
    plainExplanation: {
      en: 'Matrimonial and family disputes affect households deeply and require calm, dignified preparation along with strict personal privacy. Practice in this branch covers Family Courts across Hyderabad, District Courts in Telangana and Andhra Pradesh, and appellate proceedings before the High Court in relation to personal and statutory family laws.\n\nMatters handled under senior guidance include joint petitions for divorce by mutual consent, contested divorce petitions, restitution of conjugal rights, interim and permanent maintenance claims under applicable personal laws or Section 144 BNSS, child custody and visitation arrangements, and transfer petitions between courts. Every matter is evaluated with careful attention to statutory waiting periods, settlement feasibility, and complete confidentiality of family records.',
      te: 'కుటుంబ మరియు వైవాహిక వివాదాలు కుటుంబాలపై లోతైన ప్రభావం చూపుతాయి; అందువల్ల ప్రశాంతమైన, గౌరవప్రదమైన మరియు గోప్యమైన నిర్వహణ అవసరం. హైదరాబాద్‌లోని ఫ్యామిలీ కోర్టులు, తెలంగాణ మరియు ఆంధ్రప్రదేశ్ జిల్లా కోర్టులు మరియు హైకోర్టులో కుటుంబ న్యాయ అంశాలపై ఈ విభాగంలో పనిచేస్తారు.\n\nపరస్పర అంగీకార విడాకుల ఉమ్మడి పిటిషన్లు, వివాదాస్పద విడాకులు, వైవాహిక హక్కుల పునరుద్ధరణ, సెక్షన్ 144 BNSS లేదా వ్యక్తిగత చట్టాల కింద భరణం (Maintenance), పిల్లల కస్టడీ మరియు సందర్శన హక్కులు మరియు కేసు బదిలీ పిటిషన్లు ఇందులో ఉంటాయి. ప్రతి కేసులో చట్టపరమైన కాలపరిమితులు, రాజీ అవకాశాలు మరియు కుటుంబ వివరాల గోప్యతకు ప్రాధాన్యత ఇస్తారు.',
    },
    subMatters: [
      { en: 'Mutual consent divorce petitions (first motion, second motion & waiver applications)', te: 'పరస్పర అంగీకార విడాకుల పిటిషన్లు (మొదటి & రెండవ మోషన్)' },
      { en: 'Contested divorce, judicial separation, and restitution of conjugal rights', te: 'వివాదాస్పద విడాకులు మరియు వైవాహిక హక్కుల పునరుద్ధరణ పిటిషన్లు' },
      { en: 'Maintenance and alimony claims before Family Courts & Magistrate Courts', te: 'ఫ్యామిలీ కోర్టులు & మేజిస్ట్రేట్ కోర్టులలో భరణం మరియు అలిమొనీ కేసులు' },
      { en: 'Child custody, guardianship, and visitation scheduling matters', te: 'పిల్లల కస్టడీ, గార్డియన్‌షిప్ మరియు సందర్శన హక్కుల పిటిషన్లు' },
    ],
    confidentialityNotice: {
      en: 'Client identity, personal correspondence, and family records are kept strictly confidential at every stage of consultation and court proceedings.',
      te: 'సంప్రదింపు మరియు కోర్టు ప్రక్రియలోని ప్రతి దశలోనూ క్లయింట్ గుర్తింపు, వ్యక్తిగత సమాచారం మరియు కుటుంబ పత్రాలు అత్యంత గోప్యంగా ఉంచబడతాయి.',
    },
    courtForum: {
      en: 'Family Courts in Hyderabad / Districts & High Court',
      te: 'హైదరాబాద్ / జిల్లా ఫ్యామిలీ కోర్టులు & హైకోర్టు',
    },
    commonQuestions: [
      {
        question: {
          en: 'What is the difference between mutual consent and contested divorce?',
          te: 'పరస్పర అంగీకార విడాకులు మరియు వివాదాస్పద విడాకుల మధ్య తేడా ఏమిటి?',
        },
        answer: {
          en: 'In a mutual consent divorce, both spouses jointly petition the Family Court after living separately for the statutory period and agreeing on terms such as alimony and custody. In a contested divorce, one spouse files on specific statutory grounds.',
          te: 'పరస్పర అంగీకార విడాకులలో భార్యాభర్తలు ఇద్దరూ షరతులపై ఏకాభిప్రాయంతో ఉమ్మడి పిటిషన్ వేస్తారు. వివాదాస్పద విడాకులలో ఒక పక్షం చట్టబద్ధమైన కారణాలతో పిటిషన్ దాఖలు చేస్తుంది.',
        },
      },
      {
        question: {
          en: 'Is mediation encouraged in Family Court matters?',
          te: 'ఫ్యామిలీ కోర్టు కేసులలో మధ్యవర్తిత్వం (Mediation) ఉంటుందా?',
        },
        answer: {
          en: 'Yes. Family Courts routinely refer parties to court-annexed counselling or mediation to explore amicable settlement or structured separation terms before proceeding to trial.',
          te: 'అవును. విచారణకు ముందు సామరస్యపూర్వక పరిష్కారం లేదా అంగీకార షరతుల కోసం ఫ్యామిలీ కోర్టులు సాధారణంగా కౌన్సెలింగ్ లేదా మీడియేషన్‌కు పంపిస్తాయి.',
        },
      },
      {
        question: {
          en: 'Can child custody and visitation arrangements be modified later?',
          te: 'పిల్లల కస్టడీ లేదా సందర్శన ఉత్తర్వులను తర్వాత మార్చవచ్చా?',
        },
        answer: {
          en: 'Custody and visitation orders are guided by the welfare of the child and may be reconsidered by the Family Court if material circumstances change.',
          te: 'పిల్లల సంక్షేమం ఆధారంగా కస్టడీ ఉత్తర్వులు ఉంటాయి; పరిస్థితులలో ముఖ్యమైన మార్పులు వస్తే కోర్టు ద్వారా పునఃపరిశీలన కోరవచ్చు.',
        },
      },
    ],
    documentsToBring: [
      { en: 'Marriage certificate, wedding photographs, and marriage invitation card', te: 'వివాహ ధృవీకరణ పత్రం, వివాహ ఫోటోలు మరియు శుభలేఖ' },
      { en: 'Address proof, Aadhaar/identity records, and current residence details of spouses', te: 'భార్యాభర్తల చిరునామా మరియు గుర్తింపు పత్రాలు' },
      { en: 'Proof of separate living period, prior notices, or prior mediation agreements', te: 'వేరుగా ఉంటున్న కాలానికి ఆధారాలు, నోటీసులు లేదా మునుపటి ఒప్పందాలు' },
      { en: 'Income statements, bank statements, and child school records (where relevant)', te: 'ఆదాయ వివరాలు, బ్యాంకు స్టేట్‌మెంట్లు మరియు పిల్లల విద్యా వివరాలు' },
    ],
  },
  {
    id: 'motor-accident',
    slug: 'motor-accident-claims-hyderabad',
    indexLabel: '05',
    seoTitle: {
      en: 'Motor Accident Claims & MV Act | Arun Alluri, Advocate',
      te: 'మోటార్ యాక్సిడెంట్ క్లెయిమ్స్ & MV చట్టం | అరుణ్ అల్లూరి, న్యాయవాది',
    },
    seoDescription: {
      en: 'Information on Motor Accident Claims Tribunal (MACT) petitions and High Court MACMA compensation appeals with Arun Alluri, Advocate in Hyderabad.',
      te: 'తెలంగాణ మరియు ఆంధ్రప్రదేశ్‌లలో మోటార్ యాక్సిడెంట్ క్లెయిమ్స్ ట్రిబ్యునల్ (MACT) పిటిషన్లు మరియు MV చట్టం అప్పీళ్ల గురించి సమాచారం.',
    },
    title: {
      en: 'Motor Accident & Insurance',
      te: 'మోటార్ యాక్సిడెంట్ & ఇన్సూరెన్స్',
    },
    shortSummary: {
      en: 'Motor accident compensation claims (MACT), insurance liability disputes, and High Court appeals.',
      te: 'మోటార్ యాక్సిడెంట్ నష్టపరిహార క్లెయిమ్స్ (MACT), బీమా సంస్థల వివాదాలు మరియు హైకోర్టు అప్పీళ్లు.',
    },
    plainExplanation: {
      en: 'Road accidents often leave injured claimants and bereaved families managing hospital bills, loss of livelihood, long-term disability assessment, and technical defences raised by insurers under the Motor Vehicles Act. Practice in this area—developed through internship and work under senior guidance—covers Motor Vehicle Original Petitions (MVOP) before Motor Accident Claims Tribunals (MACT) as well as Motor Accident Civil Miscellaneous Appeals (MACMA) before the High Court for the State of Telangana.\n\nPreparation focuses on aligning the criminal investigation record (FIR, charge sheet, scene panchanama, and Motor Vehicle Inspector report) with verified medical treatment summaries, disability certificates, salary or occupation records, multiplier computation, and vehicle insurance particulars. Where Tribunal awards require enhancement or raise contributory negligence, policy breach, or pay-and-recover questions, appellate pleadings are prepared for review under Section 173 of the Motor Vehicles Act.',
      te: 'రోడ్డు ప్రమాదాలు జరిగినప్పుడు గాయపడినవారు మరియు బాధిత కుటుంబాలు ఆసుపత్రి ఖర్చులు, ఆదాయ నష్టం, శాశ్వత వైకల్యం మరియు బీమా సంస్థల అభ్యంతరాలను ఎదుర్కోవాల్సి ఉంటుంది. సీనియర్ న్యాయవాది మార్గదర్శకత్వంలో పొందిన అనుభవంతో మోటార్ వాహనాల చట్టం కింద ట్రిబ్యునల్స్‌లో MVOP పిటిషన్లు మరియు తెలంగాణ రాష్ట్ర హైకోర్టులో MACMA అప్పీళ్లపై ఈ విభాగంలో పనిచేస్తారు.\n\nదర్యాప్తు పత్రాలు (ఎఫ్‌ఐఆర్, చార్జిషీట్, పంచనామా, MVI నివేదిక) మరియు ఆసుపత్రి బిల్లులు, వైకల్య ధృవీకరణ పత్రం, ఆదాయ ఆధారాలు మరియు బీమా పాలసీ వివరాలను సమగ్రంగా జతపరచడంపై దృష్టి పెడతారు. ట్రిబ్యునల్ అవార్డుల పెంపు లేదా బాధ్యత అప్పీళ్ల కోసం మోటార్ వాహనాల చట్టం సెక్షన్ 173 కింద హైకోర్టులో MACMA అప్పీళ్లను సిద్ధం చేస్తారు.',
    },
    subMatters: [
      { en: 'Injury and fatal motor accident compensation claims (MVOP) before MACT Tribunals', te: 'MACT ట్రిబ్యునల్స్‌లో గాయాలు మరియు మరణ నష్టపరిహార క్లెయిమ్స్ (MVOP)' },
      { en: 'High Court compensation enhancement and insurer appeals (MACMA under Sec. 173 MV Act)', te: 'మోటార్ వాహనాల చట్టం సెక్షన్ 173 కింద హైకోర్టు MACMA అప్పీళ్లు' },
      { en: 'Insurance policy coverage, driving licence, and pay-and-recover liability issues', te: 'బీమా పాలసీ, డ్రైవింగ్ లైసెన్స్ మరియు బాధ్యత నిర్ధారణ వివాదాలు' },
    ],
    courtForum: {
      en: 'Motor Accident Claims Tribunals (MACT) & High Court (MACMA)',
      te: 'మోటార్ యాక్సిడెంట్ క్లెయిమ్స్ ట్రిబ్యునల్ (MACT) & హైకోర్టు (MACMA)',
    },
    commonQuestions: [
      {
        question: {
          en: 'What documents establish an accident claim before MACT?',
          te: 'MACT ముందు ప్రమాద నష్టపరిహారం కోసం ఏ పత్రాలు అవసరం?',
        },
        answer: {
          en: 'The police FIR, scene panchanama, MVI (Motor Vehicle Inspector) report, charge sheet, hospital discharge summary, medical bills, disability certificate (if any), and income proof form the evidentiary backbone.',
          te: 'పోలీసు ఎఫ్‌ఐఆర్, పంచనామా, MVI నివేదిక, చార్జిషీట్, ఆసుపత్రి డిశ్చార్జ్ సమ్మరీ, వైద్య బిల్లులు, వైకల్య ధృవీకరణ పత్రం మరియు ఆదాయ ఆధారాలు కీలకం.',
        },
      },
      {
        question: {
          en: 'Can compensation awarded by a Tribunal be appealed in the High Court?',
          te: 'ట్రిబ్యునల్ ఇచ్చిన నష్టపరిహారంపై హైకోర్టులో అప్పీల్ చేయవచ్చా?',
        },
        answer: {
          en: 'Yes. Claimants seeking enhancement of compensation or insurers contesting liability/quantum may file a Civil Miscellaneous Appeal (MACMA) before the High Court under Section 173 of the Motor Vehicles Act.',
          te: 'అవును. నష్టపరిహారాన్ని పెంచాలని కోరుతూ బాధితులు లేదా బాధ్యతను సవాలు చేస్తూ బీమా సంస్థలు మోటార్ వాహనాల చట్టం సెక్షన్ 173 కింద హైకోర్టులో MACMA అప్పీల్ దాఖలు చేయవచ్చు.',
        },
      },
      {
        question: {
          en: 'How is disability assessed in personal injury claims?',
          te: 'వ్యక్తిగత గాయాల క్లెయిమ్స్‌లో వైకల్యాన్ని ఎలా లెక్కిస్తారు?',
        },
        answer: {
          en: 'Tribunals examine medical evidence from treating orthopaedic or neurological doctors alongside Medical Board disability certificates to distinguish physical disability from functional loss of earning capacity.',
          te: 'చికిత్స అందించిన వైద్యుల సాక్ష్యం మరియు మెడికల్ బోర్డు వైకల్య ధృవీకరణ పత్రం ఆధారంగా శారీరక వైకల్యం మరియు సంపాదన సామర్థ్య నష్టాన్ని ట్రిబ్యునల్ అంచనా వేస్తుంది.',
        },
      },
    ],
    documentsToBring: [
      { en: 'FIR, Charge Sheet, Scene Panchanama, and Motor Vehicle Inspector (MVI) report', te: 'ఎఫ్‌ఐఆర్, చార్జిషీట్, పంచనామా మరియు MVI నివేదిక' },
      { en: 'Vehicle insurance policy copy, registration certificate (RC), and driving licence details', te: 'బీమా పాలసీ కాపీ, RC మరియు డ్రైవింగ్ లైసెన్స్ వివరాలు' },
      { en: 'Hospital discharge summaries, bills, prescriptions, and Medical Board disability certificate', te: 'ఆసుపత్రి రికార్డులు, బిల్లులు మరియు వైకల్య ధృవీకరణ పత్రం' },
      { en: 'Salary slips, IT returns, or occupation proof and family legal heir / Aadhaar records', te: 'జీతం/ఆదాయ ఆధారాలు మరియు కుటుంబ ఆధార్/వారసత్వ వివరాలు' },
    ],
  },
  {
    id: 'commercial-arbitration',
    slug: 'commercial-arbitration-lawyer-hyderabad',
    indexLabel: '06',
    seoTitle: {
      en: 'Commercial Appeals, Arbitration & Company Law | Arun Alluri',
      te: 'వాణిజ్య అప్పీళ్లు, ఆర్బిట్రేషన్ & కంపెనీ లా | అరుణ్ అల్లూరి',
    },
    seoDescription: {
      en: 'General information on commercial court appeals, Section 34 arbitration challenges, and company law appeals with Arun Alluri, Advocate in Hyderabad.',
      te: 'హైదరాబాద్‌లో వాణిజ్య కోర్టు అప్పీళ్లు, ఆర్బిట్రేషన్ సెటిల్‌మెంట్లు మరియు కంపెనీ లా అప్పీళ్ల గురించి సమాచారం.',
    },
    title: {
      en: 'Commercial, Corporate & Arbitration',
      te: 'వాణిజ్య, కార్పొరేట్ & ఆర్బిట్రేషన్',
    },
    shortSummary: {
      en: 'Commercial appeals, arbitration settlements and challenges, and company law appeals.',
      te: 'వాణిజ్య కోర్టు అప్పీళ్లు, ఆర్బిట్రేషన్ ఒప్పందాలు/అప్పీళ్లు మరియు కంపెనీ లా అప్పీళ్లు.',
    },
    plainExplanation: {
      en: 'Commercial and corporate disputes turn on precise contract clauses, documented correspondence, ledger reconciliations, and strict statutory timelines under the Commercial Courts Act, 2015 and the Arbitration and Conciliation Act, 1996. Chambers assist businesses, partnerships, contractors, and corporate directors in Hyderabad and across Telangana and Andhra Pradesh with commercial pleadings, High Court commercial appeals, arbitral proceedings, and corporate appellate records.\n\nMatters worked on under senior supervision include commercial recovery and breach of contract suits, Section 9 interim protection applications before courts, Section 11 appointment petitions, structured settlement agreements in arbitration, Section 34 applications to set aside arbitral awards within the strict three-month statutory period, Section 37 statutory appeals, pre-institution mediation compliance under Section 12A, execution of arbitral awards, and company law appellate proceedings before NCLT, NCLAT, and the High Court.',
      te: 'వాణిజ్య మరియు కార్పొరేట్ వివాదాలు ఒప్పంద నిబంధనలు, అధికారిక ఉత్తరప్రత్యుత్తరాలు, ఖాతాల వివరాలు మరియు కమర్షియల్ కోర్ట్స్ చట్టం (2015), ఆర్బిట్రేషన్ చట్టం (1996) లోని కఠినమైన కాలపరిమితులపై ఆధారపడి ఉంటాయి. హైదరాబాద్ మరియు తెలంగాణ, ఆంధ్రప్రదేశ్‌లలో వ్యాపార సంస్థలు, భాగస్వామ్యాలు మరియు డైరెక్టర్లకు వాణిజ్య పిటిషన్లు, హైకోర్టు కమర్షియల్ అప్పీళ్లు మరియు కార్పొరేట్ రికార్డులలో ఛాంబర్ సహాయం అందిస్తుంది.\n\nసీనియర్ న్యాయవాది పర్యవేక్షణలో సెక్షన్ 9 తాత్కాలిక రక్షణ దరఖాస్తులు, సెక్షన్ 11 మధ్యవర్తి నియామక పిటిషన్లు, ఆర్బిట్రేషన్ పరిష్కార ఒప్పందాలు, సెక్షన్ 34 అవార్డు సవాలు పిటిషన్లు, సెక్షన్ 37 అప్పీళ్లు, సెక్షన్ 12A మీడియేషన్, అవార్డు అమలు మరియు NCLT/NCLAT/హైకోర్టు కంపెనీ లా అప్పీళ్లు ఈ విభాగంలో భాగంగా ఉంటాయి.',
    },
    subMatters: [
      { en: 'Commercial Court suits and High Court Commercial Appeals under Commercial Courts Act', te: 'కమర్షియల్ కోర్ట్స్ చట్టం కింద వాణిజ్య దావాలు మరియు హైకోర్టు కమర్షియల్ అప్పీళ్లు' },
      { en: 'Arbitration interim measures, appointment, settlements, and Section 34 / 37 appeals', te: 'ఆర్బిట్రేషన్ తాత్కాలిక ఆదేశాలు, సెటిల్‌మెంట్లు మరియు సెక్షన్ 34 / 37 అప్పీళ్లు' },
      { en: 'Company law petitions and appellate proceedings before NCLT / NCLAT and High Court', te: 'NCLT / NCLAT మరియు హైకోర్టు ముందు కంపెనీ లా పిటిషన్లు మరియు అప్పీళ్లు' },
    ],
    courtForum: {
      en: 'Commercial Courts, Arbitral Tribunals, NCLT / NCLAT & High Court',
      te: 'కమర్షియల్ కోర్టులు, ఆర్బిట్రల్ ట్రిబ్యునల్స్, NCLT / NCLAT & హైకోర్టు',
    },
    commonQuestions: [
      {
        question: {
          en: 'Is pre-institution mediation required before filing a commercial suit?',
          te: 'కమర్షియల్ దావాకు ముందు మీడియేషన్ తప్పనిసరా?',
        },
        answer: {
          en: 'Under Section 12A of the Commercial Courts Act, pre-institution mediation is mandatory unless urgent interim relief is contemplated.',
          te: 'కమర్షియల్ కోర్ట్స్ చట్టం సెక్షన్ 12A ప్రకారం, అత్యవసర తాత్కాలిక ఉపశమనం అవసరం లేని కేసులలో దావాకు ముందు మీడియేషన్ తప్పనిసరి.',
        },
      },
      {
        question: {
          en: 'What is the time limit to challenge an arbitral award?',
          te: 'ఆర్బిట్రేషన్ అవార్డును సవాలు చేయడానికి గడువు ఎంత?',
        },
        answer: {
          en: 'An application under Section 34 of the Arbitration and Conciliation Act must be filed within three months of receiving the signed award (extendable by at most 30 days only on sufficient cause).',
          te: 'ఆర్బిట్రేషన్ చట్టం సెక్షన్ 34 కింద అవార్డు అందిన మూడు నెలలలోపు సవాలు చేయాలి (సరైన కారణం చూపితే గరిష్టంగా 30 రోజుల పొడిగింపు మాత్రమే సాధ్యం).',
        },
      },
      {
        question: {
          en: 'Can interim protection be sought before an arbitral tribunal is constituted?',
          te: 'ఆర్బిట్రల్ ట్రిబ్యునల్ ఏర్పడకముందే తాత్కాలిక రక్షణ కోరవచ్చా?',
        },
        answer: {
          en: 'Yes. A party to an arbitration agreement may apply to a Commercial Court or High Court under Section 9 of the Arbitration and Conciliation Act for interim preservation measures.',
          te: 'అవును. ఆర్బిట్రేషన్ ఒప్పందం ఉన్న పక్షం ట్రిబ్యునల్ ఏర్పడకముందు తాత్కాలిక రక్షణ కోసం సెక్షన్ 9 కింద కోర్టును ఆశ్రయించవచ్చు.',
        },
      },
    ],
    documentsToBring: [
      { en: 'Executed contracts, MOUs, work orders, and arbitration clauses', te: 'సంతకం చేసిన ఒప్పందాలు, MOUలు మరియు ఆర్బిట్రేషన్ నిబంధనలు' },
      { en: 'Invoices, purchase orders, ledger statements, and formal email correspondence', te: 'ఇన్‌వాయిస్‌లు, పర్చేజ్ ఆర్డర్లు, లెడ్జర్ స్టేట్‌మెంట్లు మరియు ఇమెయిల్స్' },
      { en: 'Impugned Commercial Court order, signed Arbitral Award, or NCLT order', te: 'కమర్షియల్ కోర్టు ఉత్తర్వు, సంతకం చేసిన ఆర్బిట్రేషన్ అవార్డు లేదా NCLT ఉత్తర్వు' },
      { en: 'Board resolution, partnership deed, or authorisation letter for entities', te: 'కంపెనీ తరపున బోర్డు తీర్మానం, భాగస్వామ్య ఒప్పందం లేదా అధికార పత్రం' },
    ],
  },
  {
    id: 'election',
    slug: 'election-petitions-telangana',
    indexLabel: '07',
    seoTitle: {
      en: 'Election Petitions & Election Law | Arun Alluri, Advocate',
      te: 'ఎన్నికల పిటిషన్లు & ఎన్నికల చట్టం | అరుణ్ అల్లూరి, న్యాయవాది',
    },
    seoDescription: {
      en: 'General information on election petitions under the Representation of the People Act and local body laws with Arun Alluri, Advocate in Hyderabad.',
      te: 'తెలంగాణ మరియు ఆంధ్రప్రదేశ్‌లలో ప్రజా ప్రాతినిధ్య చట్టం మరియు స్థానిక సంస్థల ఎన్నికల పిటిషన్ల గురించి సమాచారం.',
    },
    title: {
      en: 'Election Law',
      te: 'ఎన్నికల చట్టం (ఎలక్షన్ లా)',
    },
    shortSummary: {
      en: 'Election petitions before designated Election Tribunals and the High Court.',
      te: 'ఎన్నికల ట్రిబ్యునల్స్ మరియు హైకోర్టు ముందు దాఖలు చేసే ఎన్నికల పిటిషన్లు.',
    },
    plainExplanation: {
      en: 'Election challenges are governed by strict statutory frameworks under the Representation of the People Act, 1951 as well as state municipal, cooperative, and panchayat election statutes across Telangana and Andhra Pradesh. Unlike ordinary civil litigation, election petitions carry strict rules on verification of material facts, personal affidavits under Sections 81 to 83, mandatory security deposits, arraying of every necessary candidate, and non-extendable limitation periods such as 45 days from declaration of results.\n\nWork in this practice group—developed during internship and practice under senior counsel—covers reviewing Returning Officer rejection or acceptance orders, Form 26 asset, educational, and criminal antecedent disclosures, postal ballot and recount objections, statutory voter roll disputes, corrupt practice allegations, and preparing election petitions or interlocutory applications before designated High Court Election Benches and local body Election Tribunals.',
      te: 'ఎన్నికల వివాదాలు ప్రజా ప్రాతినిధ్య చట్టం, 1951 మరియు తెలంగాణ, ఆంధ్రప్రదేశ్ రాష్ట్ర మున్సిపల్, సహకార, పంచాయతీ ఎన్నికల చట్టాల ప్రకారం కఠినమైన నియమాలకు లోబడి ఉంటాయి. సాధారణ సివిల్ కేసుల కంటే భిన్నంగా, ఎన్నికల పిటిషన్లలో అఫిడవిట్ ధృవీకరణ, సెక్షన్లు 81–83 నిబంధనలు, సెక్యూరిటీ డిపాజిట్, అవసరమైన ప్రతివాదులను చేర్చడం మరియు ఫలితాల ప్రకటన నుండి 45 రోజుల వంటి కఠిన కాలపరిమితులు ఉంటాయి.\n\nసీనియర్ న్యాయవాది మార్గదర్శకత్వంలో పొందిన అనుభవంతో రిటర్నింగ్ ఆఫీసర్ ఉత్తర్వుల పరిశీలన, ఫారమ్ 26 అఫిడవిట్ తనిఖీ, ఓటర్ల జాబితా వివాదాలు, ఓట్ల లెక్కింపు అభ్యంతరాలు మరియు హైకోర్టు ఎన్నికల ధర్మాసనం లేదా స్థానిక సంస్థల ఎన్నికల ట్రిబ్యునల్స్ ముందు పిటిషన్ల తయారీలో సహాయం అందిస్తారు.',
    },
    subMatters: [
      { en: 'Assembly and Parliamentary election petitions before High Court Election Benches', te: 'హైకోర్టు ఎన్నికల ధర్మాసనం ముందు అసెంబ్లీ మరియు పార్లమెంటు ఎన్నికల పిటిషన్లు' },
      { en: 'Municipal, ZPTC / MPTC, and Gram Panchayat election challenges before Tribunals', te: 'ఎన్నికల ట్రిబ్యునల్స్ ముందు మున్సిపల్ మరియు పంచాయతీ ఎన్నికల వివాదాలు' },
      { en: 'Nomination scrutiny objections, Form 26 affidavit checks, and interlocutory applications', te: 'నామినేషన్ పరిశీలన అభ్యంతరాలు మరియు ఫారమ్ 26 అఫిడవిట్ చట్టపరమైన అంశాలు' },
    ],
    courtForum: {
      en: 'High Court (Designated Election Bench) & Election Tribunals',
      te: 'హైకోర్టు (ఎన్నికల ధర్మాసనం) & ఎన్నికల ట్రిబ్యునల్స్',
    },
    commonQuestions: [
      {
        question: {
          en: 'Why are technical defects fatal in an election petition?',
          te: 'ఎన్నికల పిటిషన్‌లో సాంకేతిక లోపాలు ఎందుకు కీలకంగా మారతాయి?',
        },
        answer: {
          en: 'Courts enforce Sections 81–83 of the Representation of the People Act strictly—missing annexure verifications, improper affidavits, or late filing beyond the statutory limitation window cannot usually be cured later.',
          te: 'ప్రజా ప్రాతినిధ్య చట్టం సెక్షన్లు 81–83 నిబంధనలను కోర్టులు కఠినంగా అమలు చేస్తాయి. అఫిడవిట్ లోపాలు, సంతకాల లోపాలు లేదా గడువు దాటిన తర్వాత ఫైలింగ్‌ను సాధారణంగా తర్వాత సరిదిద్దలేరు.',
        },
      },
      {
        question: {
          en: 'What is the limitation period to challenge an Assembly or Parliamentary election?',
          te: 'అసెంబ్లీ లేదా పార్లమెంటు ఎన్నికల ఫలితాన్ని సవాలు చేయడానికి గడువు ఎంత?',
        },
        answer: {
          en: 'Under Section 81 of the Representation of the People Act, 1951, an election petition must be presented within 45 days from the date of election of the returned candidate.',
          te: 'ప్రజా ప్రాతినిధ్య చట్టం, 1951 సెక్షన్ 81 ప్రకారం విజేత అభ్యర్థి ఎన్నిక తేదీ నుండి 45 రోజులలోపు ఎన్నికల పిటిషన్ దాఖలు చేయాలి.',
        },
      },
      {
        question: {
          en: 'Can rejected nomination papers be challenged during or after the election?',
          te: 'తిరస్కరించబడిన నామినేషన్ పత్రాలను ఎప్పుడు సవాలు చేయవచ్చు?',
        },
        answer: {
          en: 'Under Article 329(b) of the Constitution, once the election process begins, improper rejection or acceptance of a nomination paper is ordinarily questioned through an election petition after the declaration of results.',
          te: 'రాజ్యాంగంలోని ఆర్టికల్ 329(b) ప్రకారం, ఎన్నికల ప్రక్రియ ప్రారంభమైన తర్వాత నామినేషన్ అంశాలను సాధారణంగా ఫలితాల ప్రకటన అనంతరం ఎన్నికల పిటిషన్ ద్వారా సవాలు చేస్తారు.',
        },
      },
    ],
    documentsToBring: [
      { en: 'Official Gazette notification of election result and Form 21C / 21E declaration', te: 'ఎన్నికల ఫలితాల గెజిట్ నోటిఫికేషన్ మరియు డిక్లరేషన్ ఫారమ్' },
      { en: 'Copies of nomination papers, Form 26 affidavit, and Returning Officer orders', te: 'నామినేషన్ పత్రాలు, ఫారమ్ 26 అఫిడవిట్ మరియు రిటర్నింగ్ ఆఫీసర్ ఉత్తర్వులు' },
      { en: 'Contemporaneous written objections and postal / counting agent records', te: 'రిటర్నింగ్ ఆఫీసర్ ముందు దాఖలు చేసిన రాతపూర్వక అభ్యంతరాలు మరియు కౌంటింగ్ రికార్డులు' },
    ],
  },
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: 'what-is-anticipatory-bail',
    category: { en: 'Criminal Law', te: 'క్రిమినల్ లా' },
    publishedLabel: { en: 'Legal Explainer', te: 'న్యాయ వివరణ' },
    readTime: { en: '4 min read', te: '4 నిమిషాల చదువు' },
    title: {
      en: 'What is anticipatory bail and when can someone apply for it?',
      te: 'ముందస్తు బెయిల్ (Anticipatory Bail) అంటే ఏమిటి మరియు ఎప్పుడు దరఖాస్తు చేయవచ్చు?',
    },
    summary: {
      en: 'A plain-language overview of pre-arrest bail under Indian criminal procedure, what courts consider, and why documents matter early.',
      te: 'భారతీయ క్రిమినల్ ప్రక్రియలో అరెస్టుకు ముందు బెయిల్ ఎలా పనిచేస్తుంది, కోర్టు ఏ అంశాలను పరిశీలిస్తుంది మరియు పత్రాల ప్రాముఖ్యత ఏమిటో సులభమైన వివరణ.',
    },
    seoDescription: {
      en: 'Plain-language explainer by Arun Alluri, Advocate in Hyderabad on anticipatory bail under BNSS Section 482, court factors, and required documents.',
      te: 'ముందస్తు బెయిల్ గురించి హైదరాబాద్ న్యాయవాది అరుణ్ అల్లూరి అందించే సాధారణ సమాచార వివరణ.',
    },
    paragraphs: [
      {
        en: 'Anticipatory bail is a legal safeguard that allows a person who fears arrest in a non-bailable offence to seek a direction from a Sessions Court or High Court for release on bail in the event of arrest. Under the Bharatiya Nagarik Suraksha Sanhita (BNSS Section 482, corresponding to Section 438 of the former CrPC), the protection operates prior to arrest rather than after custody begins.',
        te: 'బెయిల్ లేని నేరారోపణలో అరెస్టు అయ్యే అవకాశం ఉందని భావించే వ్యక్తి, అరెస్టుకు ముందే సెషన్స్ కోర్టు లేదా హైకోర్టు నుండి బెయిల్ రక్షణ కోరడాన్ని ముందస్తు బెయిల్ అంటారు. ఇది BNSS సెక్షన్ 482 (పాత CrPC సెక్షన్ 438) కింద అరెస్టుకు ముందే లభించే న్యాయ రక్షణ.',
      },
      {
        en: 'Courts do not grant anticipatory bail automatically. While hearing the application, the judge examines the nature and gravity of the accusation, whether custodial interrogation is necessary, the applicant’s antecedents, any prior civil or commercial dispute behind the complaint, and the likelihood of the applicant cooperating with investigation without tampering with evidence.',
        te: 'కోర్టులు ముందస్తు బెయిల్‌ను యాంత్రికంగా మంజూరు చేయవు. ఆరోపణల తీవ్రత, కస్టోడియల్ విచారణ అవసరమా లేదా, దరఖాస్తుదారుడి పూర్వాపరాలు, ఫిర్యాదు వెనుక ఏదైనా సివిల్ వివాదం ఉందా మరియు దర్యాప్తుకు సహకరిస్తారా అనే అంశాలను న్యాయమూర్తి పరిశీలిస్తారు.',
      },
      {
        en: 'For offences carrying punishment up to seven years, police officers are also bound by statutory notice requirements before effecting an arrest unless recorded reasons justify custody. Bringing the FIR copy, any police notice, and relevant supporting documents quickly allows an advocate to evaluate whether an anticipatory bail petition or a Section 528 BNSS / 482 CrPC quash petition is procedurally appropriate.',
        te: 'ఏడేళ్ల లోపు శిక్ష ఉన్న కేసులలో అరెస్టుకు ముందు పోలీసు నోటీసు ఇచ్చే నిబంధన ఉంటుంది. ఎఫ్‌ఐఆర్ కాపీ, పోలీసు నోటీసు మరియు సంబంధిత పత్రాలను త్వరగా పరిశీలించడం ద్వారా ముందస్తు బెయిల్ లేదా క్వాష్ పిటిషన్‌లో ఏది సరైనదో న్యాయవాది అంచనా వేయగలరు.',
      },
    ],
    keyTakeaways: [
      {
        en: 'Anticipatory bail applies only to non-bailable offences when there is a real, concrete apprehension of arrest.',
        te: 'బెయిల్ లేని కేసులలో అరెస్టుకు స్పష్టమైన ఆందోళన ఉన్నప్పుడు మాత్రమే ముందస్తు బెయిల్ వర్తిస్తుంది.',
      },
      {
        en: 'Certain special statutes contain specific statutory restrictions that must be reviewed carefully before filing.',
        te: 'కొన్ని ప్రత్యేక చట్టాలలో ముందస్తు బెయిల్‌పై పరిమితులు ఉంటాయి; దరఖాస్తుకు ముందు వాటిని పరిశీలించాలి.',
      },
      {
        en: 'General information only: every bail application depends strictly on the FIR allegations and case record.',
        te: 'సాధారణ సమాచారం మాత్రమే: ప్రతి బెయిల్ దరఖాస్తు ఎఫ్‌ఐఆర్ వివరాలు మరియు కేసు రికార్డుపై ఆధారపడి ఉంటుంది.',
      },
    ],
  },
  {
    slug: 'how-long-does-divorce-take',
    category: { en: 'Family Law', te: 'కుటుంబ న్యాయశాస్త్రం' },
    publishedLabel: { en: 'Legal Explainer', te: 'న్యాయ వివరణ' },
    readTime: { en: '4 min read', te: '4 నిమిషాల చదువు' },
    title: {
      en: 'How long does a divorce proceeding typically take?',
      te: 'విడాకుల ప్రక్రియకు సాధారణంగా ఎంత సమయం పడుతుంది?',
    },
    summary: {
      en: 'Understanding the procedural stages in Family Courts for mutual consent petitions versus contested divorce cases.',
      te: 'ఫ్యామిలీ కోర్టులలో పరస్పర అంగీకార విడాకులు మరియు వివాదాస్పద విడాకుల దశలు, సమయ వ్యవధిని అర్థం చేసుకోవడం.',
    },
    seoDescription: {
      en: 'Overview by Arun Alluri, Advocate in Hyderabad explaining Family Court stages for mutual consent divorce and contested matrimonial cases in India.',
      te: 'ఫ్యామిలీ కోర్టు విడాకుల ప్రక్రియ దశల గురించి హైదరాబాద్ న్యాయవాది అరుణ్ అల్లూరి అందించే సాధారణ సమాచారం.',
    },
    paragraphs: [
      {
        en: 'The duration of a divorce proceeding depends primarily on whether both spouses agree to separate amicably (mutual consent) or whether one spouse files a contested petition on statutory grounds. No advocate can promise a fixed completion date, because timelines depend on court dockets, mediation outcomes, and service of notice.',
        te: 'విడాకుల ప్రక్రియకు పట్టే సమయం ప్రధానంగా భార్యాభర్తలు ఇద్దరూ పరస్పర అంగీకారంతో విడిపోతున్నారా లేక ఒకరు వివాదాస్పద పిటిషన్ వేశారా అనే దానిపై ఆధారపడి ఉంటుంది. కోర్టు విచారణ తేదీలు మరియు మీడియేషన్ ప్రక్రియను బట్టి సమయం మారుతుంది కాబట్టి కచ్చితమైన గడువు హామీ ఎవరూ ఇవ్వలేరు.',
      },
      {
        en: 'In a mutual consent petition (such as under Section 13B of the Hindu Marriage Act or Section 28 of the Special Marriage Act), the law normally contemplates a six-month cooling-off period between the first motion and the second motion. In appropriate cases—where reconciliation has failed and all terms regarding alimony and custody are settled—courts have discretion to consider waiving this cooling-off period based on Supreme Court guidelines.',
        te: 'పరస్పర అంగీకార విడాకులలో మొదటి మోషన్ మరియు రెండో మోషన్ మధ్య సాధారణంగా ఆరు నెలల విరామ కాలం (cooling-off period) ఉంటుంది. అన్ని అంశాలు పరిష్కారమై, రాజీకి అవకాశం లేదని నిర్ధారణ అయిన ప్రత్యేక సందర్భాలలో సుప్రీంకోర్టు మార్గదర్శకాల ప్రకారం కోర్టు ఆ కాలాన్ని మినహాయించవచ్చు.',
      },
      {
        en: 'Contested divorce proceedings involve notice to the respondent, mandatory counselling or mediation attempts, filing of counter-statements, recording of oral and documentary evidence, and final arguments. Because evidence and cross-examination take time, contested cases naturally span a longer period across multiple hearings.',
        te: 'వివాదాస్పద విడాకులలో నోటీసుల జారీ, కౌన్సెలింగ్/మీడియేషన్, కౌంటర్ దాఖలు, సాక్ష్యాల నమోదు మరియు తుది వాదనలు ఉంటాయి. అందువల్ల వీటికి సహజంగా ఎక్కువ విచారణలు మరియు సమయం పడుతుంది.',
      },
    ],
    keyTakeaways: [
      {
        en: 'Mutual consent petitions are structured around two motions and settled terms on maintenance and custody.',
        te: 'పరస్పర అంగీకార విడాకులు రెండు దశల్లో మరియు ముందస్తుగా కుదిరిన షరతులపై నడుస్తాయి.',
      },
      {
        en: 'Contested matters involve pleadings, mediation, evidence, and cross-examination.',
        te: 'వివాదాస్పద కేసులలో మీడియేషన్, సాక్ష్యాలు మరియు క్రాస్-ఎగ్జామినేషన్ ప్రక్రియ ఉంటుంది.',
      },
      {
        en: 'Client identity and family records remain strictly confidential throughout consultation.',
        te: 'సంప్రదింపు అంతటా క్లయింట్ గుర్తింపు మరియు కుటుంబ రికార్డులు అత్యంత గోప్యంగా ఉంచబడతాయి.',
      },
    ],
  },
  {
    slug: 'what-is-a-writ-petition',
    category: { en: 'Constitutional & Writ', te: 'రాజ్యాంగ & రిట్' },
    publishedLabel: { en: 'Legal Explainer', te: 'న్యాయ వివరణ' },
    readTime: { en: '3 min read', te: '3 నిమిషాల చదువు' },
    title: {
      en: 'What is a Writ Petition and when do citizens approach the High Court?',
      te: 'రిట్ పిటిషన్ అంటే ఏమిటి మరియు పౌరులు హైకోర్టును ఎప్పుడు ఆశ్రయిస్తారు?',
    },
    summary: {
      en: 'How Article 226 authorizes the High Court to review unlawful government actions, inaction on representations, and denial of fair hearing.',
      te: 'ప్రభుత్వ లేదా అధికారుల చట్టవిరుద్ధమైన చర్యలపై ఆర్టికల్ 226 కింద హైకోర్టు ఎలా సమీక్షిస్తుందో సులభమైన అవగాహన.',
    },
    seoDescription: {
      en: 'Informational guide by Arun Alluri, Advocate in Hyderabad explaining Article 226 writ petitions, Mandamus, Certiorari, and High Court procedures.',
      te: 'ఆర్టికల్ 226 రిట్ పిటిషన్ల గురించి హైదరాబాద్ న్యాయవాది అరుణ్ అల్లూరి అందించే సాధారణ సమాచారం.',
    },
    paragraphs: [
      {
        en: 'Article 226 of the Constitution of India gives every High Court the power to issue writs—directions or orders—to any person or government authority within its territorial jurisdiction to enforce fundamental rights or any other legal right.',
        te: 'భారత రాజ్యాంగంలోని ఆర్టికల్ 226 ప్రకారం, తమ పరిధిలోని ఏ వ్యక్తికి లేదా ప్రభుత్వ సంస్థకైనా ప్రాథమిక లేదా చట్టబద్ధ హక్కుల అమలు కోసం ఆదేశాలు (రిట్లు) జారీ చేసే అధికారం హైకోర్టుకు ఉంది.',
      },
      {
        en: 'Common situations include challenging an order passed without giving a show-cause notice or personal hearing (violation of natural justice), seeking a direction to consider a pending statutory application (Writ of Mandamus), or challenging unlawful interference with property by state authorities without following due process of law.',
        te: 'షో-కాజ్ నోటీసు లేదా విచారణ అవకాశం ఇవ్వకుండా ఉత్తర్వు జారీ చేసినప్పుడు, చట్టబద్ధ దరఖాస్తుపై అధికారులు స్పందించనప్పుడు (మాండమస్), లేదా చట్టపరమైన ప్రక్రియ లేకుండా ఆస్తి విషయంలో అధికారులు జోక్యం చేసుకున్నప్పుడు సాధారణంగా రిట్ పిటిషన్లు దాఖలు చేస్తారు.',
      },
      {
        en: 'Because writ jurisdiction is discretionary, courts generally check whether an effective alternative statutory appeal exists and whether the petitioner has approached the court promptly with clean records and complete facts.',
        te: 'రిట్ అధికారం హైకోర్టు విచక్షణపై ఆధారపడి ఉంటుంది కాబట్టి, ప్రత్యామ్నాయ అప్పీల్ అవకాశం ఉందా లేదా మరియు పిటిషనర్ పూర్తి వాస్తవాలతో సమయానికి వచ్చారా లేదా అనేది కోర్టు పరిశీలిస్తుంది.',
      },
    ],
    keyTakeaways: [
      {
        en: 'Article 226 primarily addresses actions or inaction of State authorities and public bodies.',
        te: 'ఆర్టికల్ 226 ప్రధానంగా ప్రభుత్వ అధికారులు మరియు ప్రభుత్వ సంస్థల చర్యలపై వర్తిస్తుంది.',
      },
      {
        en: 'Complete copies of challenged orders and prior representations are critical before filing.',
        te: 'సవాలు చేసే ఉత్తర్వు కాపీలు మరియు మునుపటి వినతిపత్రాలు తప్పనిసరిగా ఉండాలి.',
      },
      {
        en: 'General information only — not legal advice.',
        te: 'సాధారణ సమాచారం మాత్రమే — ఇది న్యాయ సలహా కాదు.',
      },
    ],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'situation',
    question: {
      en: '1. Which description best matches your current legal situation?',
      te: '1. మీ ప్రస్తుత న్యాయపరమైన పరిస్థితిని ఏది బాగా వివరిస్తుంది?',
    },
    options: [
      {
        id: 'fir_arrest',
        label: {
          en: 'FIR registered, police notice received, or fear of arrest / bail needed',
          te: 'ఎఫ్‌ఐఆర్ నమోదైంది, పోలీసు నోటీసు వచ్చింది లేదా బెయిల్ అవసరం',
        },
        suggestedAreaId: 'criminal',
        urgencyHint: 'immediate',
      },
      {
        id: 'govt_order',
        label: {
          en: 'Government, municipal, or revenue authority order / inaction',
          te: 'ప్రభుత్వ, మున్సిపల్ లేదా రెవెన్యూ అధికారి ఉత్తర్వు / స్పందన లేకపోవడం',
        },
        suggestedAreaId: 'constitutional-writ',
        urgencyHint: 'soon',
      },
      {
        id: 'property_civil',
        label: {
          en: 'Land, property boundary, contract, recovery, or land acquisition dispute',
          te: 'భూమి, ఆస్తి, ఒప్పందం, డబ్బు వసూలు లేదా భూసేకరణ వివాదం',
        },
        suggestedAreaId: 'civil',
        urgencyHint: 'general',
      },
      {
        id: 'family_matter',
        label: {
          en: 'Marriage, divorce, maintenance, or child custody matter',
          te: 'వివాహం, విడాకులు, భరణం లేదా పిల్లల కస్టడీ విషయం',
        },
        suggestedAreaId: 'family',
        urgencyHint: 'general',
      },
      {
        id: 'accident_claim',
        label: {
          en: 'Road accident injury / fatal claim or insurance tribunal appeal',
          te: 'రోడ్డు ప్రమాద నష్టపరిహారం (MACT) లేదా బీమా అప్పీల్',
        },
        suggestedAreaId: 'motor-accident',
        urgencyHint: 'soon',
      },
      {
        id: 'business_arb',
        label: {
          en: 'Business dispute, arbitration award, or company law appeal',
          te: 'వ్యాపార వివాదం, ఆర్బిట్రేషన్ అవార్డు లేదా కంపెనీ లా అప్పీల్',
        },
        suggestedAreaId: 'commercial-arbitration',
        urgencyHint: 'soon',
      },
      {
        id: 'election_issue',
        label: {
          en: 'Election result, nomination rejection, or electoral compliance challenge',
          te: 'ఎన్నికల ఫలితం, నామినేషన్ లేదా ఎన్నికల నిబంధనల వివాదం',
        },
        suggestedAreaId: 'election',
        urgencyHint: 'immediate',
      },
    ],
  },
  {
    id: 'paperwork',
    question: {
      en: '2. Do you have any written notice, FIR, agreement, or court order in hand?',
      te: '2. మీ వద్ద లిఖితపూర్వక నోటీసు, ఎఫ్‌ఐఆర్, ఒప్పందం లేదా కోర్టు ఉత్తర్వు కాపీ ఉందా?',
    },
    options: [
      {
        id: 'has_docs',
        label: {
          en: 'Yes, I have copies of the main documents / notices',
          te: 'అవును, నా వద్ద ప్రధాన పత్రాలు / నోటీసుల కాపీలు ఉన్నాయి',
        },
      },
      {
        id: 'partial_docs',
        label: {
          en: 'I have partial details (e.g., case number or photo of notice)',
          te: 'కొన్ని వివరాలు మాత్రమే ఉన్నాయి (కేసు నంబర్ లేదా ఫోటో)',
        },
      },
      {
        id: 'no_docs',
        label: {
          en: 'No documents yet — seeking guidance on next steps',
          te: 'ఇంకా పత్రాలు లేవు — తదుపరి దశలపై మార్గదర్శకత్వం కావాలి',
        },
      },
    ],
  },
  {
    id: 'timeline',
    question: {
      en: '3. Is there an upcoming deadline, summons date, or limitation concern?',
      te: '3. త్వరలో కోర్టు విచారణ తేదీ, సమన్లు లేదా గడువు ఉందా?',
    },
    options: [
      {
        id: 'within_48h',
        label: {
          en: 'Urgent — within 48 hours or threat of arrest / demolition',
          te: 'అత్యవసరం — 48 గంటల్లోపు లేదా అరెస్టు / కూల్చివేత ముప్పు',
        },
        urgencyHint: 'immediate',
      },
      {
        id: 'within_2_weeks',
        label: {
          en: 'Notice period or appeal deadline within 2–4 weeks',
          te: '2–4 వారాల్లో నోటీసు లేదా అప్పీల్ గడువు ఉంది',
        },
        urgencyHint: 'soon',
      },
      {
        id: 'planning',
        label: {
          en: 'No immediate deadline — planning a consultation',
          te: 'తక్షణ గడువు లేదు — సంప్రదింపు కోసం సిద్ధమవుతున్నాను',
        },
        urgencyHint: 'general',
      },
    ],
  },
];

export const CLIENT_TEMPLATES: TemplateItem[] = [
  {
    id: 'legal-notice',
    title: {
      en: 'Sample Legal Notice Outline (Money / Breach)',
      te: 'నమూనా లీగల్ నోటీసు ఫార్మాట్ (డబ్బు / ఒప్పంద ఉల్లంఘన)',
    },
    description: {
      en: 'Plain-text structural template showing standard particulars required before sending a legal notice. Review with an advocate before dispatch.',
      te: 'లీగల్ నోటీసు పంపే ముందు అవసరమైన సాధారణ వివరాలను చూపే నమూనా పత్రం. పంపే ముందు న్యాయవాదితో సరిచూసుకోండి.',
    },
    filename: 'sample-legal-notice-template.txt',
    content: `GENERAL INFORMATION TEMPLATE ONLY — NOT LEGAL ADVICE
Consult an Advocate before customising or dispatching any formal legal notice.

------------------------------------------------------------
LEGAL NOTICE (WITHOUT PREJUDICE)
------------------------------------------------------------
Date: __________ (DD/MM/YYYY)
Mode: Registered Post with Acknowledgement Due (RPAD)

To,
Recipient Full Name: __________________________________
Recipient Address:   __________________________________

Subject: Notice calling upon you to ____________________ (state demand / obligation)

Sir / Madam,

Under instructions from and on behalf of my client, ____________________, resident of ____________________, I hereby issue the following notice:

1. Background of Transaction:
   State date of agreement, invoice, or transaction and key agreed terms.

2. Breach / Default:
   State clearly how the agreed obligation was breached and the relevant dates.

3. Prior Reminders:
   Mention dates of earlier written reminders, calls, or notices sent.

4. Demand & Time Limit:
   You are hereby called upon to settle Rs. __________ / comply within 15 days from receipt of this notice, failing which my client shall initiate appropriate civil/legal proceedings before the competent court at your risk as to costs and consequences.

Yours faithfully,
Advocate Name & Signature: ____________________________
Office Address & Bar Enrolment No.: ____________________
`,
  },
  {
    id: 'rent-agreement',
    title: {
      en: 'Sample Residential Rent Agreement Outline',
      te: 'నమూనా ఇంటి అద్దె ఒప్పందం (రెంట్ అగ్రిమెంట్) ఫార్మాట్',
    },
    description: {
      en: 'Illustrative residential tenancy checklist & draft structure covering deposit, rent escalation, notice period, and maintenance clauses.',
      te: 'అద్దె, డిపాజిట్, నోటీసు కాలపరిమితి మరియు నిర్వహణ నిబంధనలతో కూడిన నమూనా అద్దె ఒప్పందం.',
    },
    filename: 'sample-rent-agreement-template.txt',
    content: `GENERAL INFORMATION TEMPLATE ONLY — NOT LEGAL ADVICE
Stamp duty and registration rules apply based on lease duration (11 months vs. 12+ months).

------------------------------------------------------------
RESIDENTIAL RENTAL AGREEMENT (ILLUSTRATIVE DRAFT)
------------------------------------------------------------
This Rental Agreement is made at Hyderabad on this ____ day of __________, ____:

BETWEEN:
Lessor Name: ________________________, S/o or D/o ______________________,
residing at ____________________________________ (hereinafter called the "LESSOR")

AND:
Lessee Name: ________________________, S/o or D/o ______________________,
permanent resident of __________________________, ID Last 4 digits: ________
(hereinafter called the "LESSEE")

1. Premises: Residential portion bearing House/Flat No. __________, situated at __________________________.
2. Term: 11 Months commencing from __________ to __________.
3. Monthly Rent: Rs. __________ payable on or before the 5th day of each calendar month via Bank Transfer or UPI.
4. Security Deposit: Interest-free refundable security deposit of Rs. __________, refundable upon handing over vacant possession after deducting verified unpaid utilities or damages beyond normal wear and tear.
5. Utilities & Maintenance: Electricity, water, and society maintenance charges shall be borne by Lessee / Lessor as mutually agreed.
6. Purpose & Sub-letting: Strictly residential use; no sub-letting without prior written consent of the Lessor.
7. Notice Period: Either party may terminate by giving one or two month(s) prior written notice.

IN WITNESS WHEREOF both parties have signed below:

Lessor Signature: __________________     Lessee Signature: __________________
Witness 1: _________________________     Witness 2: _________________________
`,
  },
];

export const LEGAL_DOCUMENTS = {
  privacyPolicy: {
    title: { en: 'Privacy Policy', te: 'గోప్యతా విధానం (Privacy Policy)' },
    updated: { en: 'Effective: December 2026', te: 'అమలు తేదీ: డిసెంబర్ 2026' },
    sections: [
      {
        heading: { en: '1. Information You Provide', te: '1. మీరు అందించే సమాచారం' },
        body: {
          en: 'When you submit a consultation inquiry, booking form, or WhatsApp message, chambers collect only the details you voluntarily provide—such as your name, phone number, preferred language, and a brief summary of your matter—solely to respond to your request and schedule a consultation.',
          te: 'మీరు సంప్రదింపు ఫారమ్ లేదా వాట్సాప్ ద్వారా వివరాలను పంపినప్పుడు, మీ పేరు, ఫోన్ నంబర్ మరియు మీ విషయానికి సంబంధించిన క్లుప్త సమాచారం మాత్రమే మేము స్వీకరిస్తాము. ఇది మీకు స్పందించడానికి మరియు అపాయింట్‌మెంట్ ఏర్పాటు చేయడానికి మాత్రమే ఉపయోగించబడుతుంది.',
        },
      },
      {
        heading: { en: '2. Confidentiality & Privilege', te: '2. గోప్యత & న్యాయపరమైన రక్షణ' },
        body: {
          en: 'Do not transmit highly sensitive documents or confidential evidence through unencrypted web forms before an advocate-client relationship is formally confirmed. Once formally engaged, client identity and records—especially in POCSO and Family Court matters—are maintained in strict confidence.',
          te: 'న్యాయవాది-క్లయింట్ సంబంధం లిఖితపూర్వకంగా నిర్ధారణ కాకముందే అత్యంత సున్నితమైన పత్రాలను వెబ్ ఫారమ్ ద్వారా పంపవద్దు. ఒకసారి బాధ్యత స్వీకరించిన తర్వాత, ముఖ్యంగా పోక్సో మరియు కుటుంబ కేసులలో క్లయింట్ వివరాలు అత్యంత గోప్యంగా ఉంచబడతాయి.',
        },
      },
      {
        heading: { en: '3. Data Storage & Third-Party Services', te: '3. డేటా భద్రత' },
        body: {
          en: 'This informational website does not sell or share personal details with advertisers or third-party marketers. External messaging links (such as WhatsApp) are governed by the respective platform’s privacy terms when you choose to initiate contact there.',
          te: 'ఈ వెబ్‌సైట్ మీ వ్యక్తిగత సమాచారాన్ని ప్రకటనకర్తలకు లేదా మూడవ పక్షాలకు విక్రయించదు లేదా పంచుకోదు.',
        },
      },
      {
        heading: { en: '4. Contact for Privacy Queries', te: '4. గోప్యతా ప్రశ్నల కోసం సంప్రదింపు' },
        body: {
          en: 'To request deletion or correction of inquiry details, email arunalluri14@gmail.com or write to 10-12, Saradhanagar, Saroor Nagar, Hyderabad.',
          te: 'మీ సమాచారాన్ని సవరించడానికి లేదా తొలగించడానికి arunalluri14@gmail.com కు ఇమెయిల్ చేయండి లేదా 10-12, శారదానగర్, సరూర్‌నగర్, హైదరాబాద్ చిరునామాకు సంప్రదించండి.',
        },
      },
    ],
  },
  terms: {
    title: { en: 'Terms of Use & Bar Council Disclaimer', te: 'వినియోగ నిబంధనలు & బార్ కౌన్సిల్ ప్రకటన' },
    updated: { en: 'Effective: December 2026', te: 'అమలు తేదీ: డిసెంబర్ 2026' },
    sections: [
      {
        heading: { en: '1. No Solicitation or Advertisement', te: '1. ప్రకటన లేదా ఆకర్షణ కాదు' },
        body: {
          en: 'In compliance with the rules of the Bar Council of India, this website is solely an informational resource for persons seeking basic background about Arun Alluri, Advocate (Bar Enrolment No. TS/2834/2026). By accessing this site, you acknowledge that you are seeking information of your own accord and there has been no solicitation or inducement.',
          te: 'బార్ కౌన్సిల్ ఆఫ్ ఇండియా నిబంధనలకు అనుగుణంగా, ఈ వెబ్‌సైట్ కేవలం సమాచార ప్రయోజనాల కోసం మాత్రమే రూపొందించబడింది. మీరు స్వచ్ఛందంగా సమాచారం కోసం ఈ సైట్‌ను సందర్శిస్తున్నారని అంగీకరిస్తున్నారు.',
        },
      },
      {
        heading: { en: '2. Not Legal Advice', te: '2. ఇది న్యాయ సలహా కాదు' },
        body: {
          en: 'All articles, practice-area summaries, guided tools, checklists, and sample templates are general educational information only. Nothing on this site constitutes formal legal advice or creates a lawyer-client relationship. A formal relationship commences only upon written confirmation and execution of a Vakalatnama or engagement letter.',
          te: 'ఈ సైట్‌లోని వ్యాసాలు, మార్గదర్శకాలు, చెక్‌లిస్టులు మరియు నమూనా పత్రాలు కేవలం సాధారణ అవగాహన కోసం మాత్రమే. లిఖితపూర్వక నిర్ధారణ మరియు వకాలత్నామా తర్వాతే న్యాయవాది-క్లయింట్ సంబంధం ప్రారంభమవుతుంది.',
        },
      },
      {
        heading: { en: '3. No Outcome Guarantees', te: '3. ఫలితాల హామీ ఉండదు' },
        body: {
          en: 'Legal outcomes depend on facts, evidence, applicable statutes, and judicial discretion. Nothing on this website implies or guarantees any specific result in any court or tribunal.',
          te: 'కోర్టు తీర్పులు వాస్తవాలు, సాక్ష్యాలు మరియు చట్టపరమైన అంశాలపై ఆధారపడి ఉంటాయి. ఈ వెబ్‌సైట్ ఎలాంటి ఫలితాలకు హామీ ఇవ్వదు.',
        },
      },
    ],
  },
};

export const BCI_MODAL_COPY = {
  title: {
    en: 'Bar Council of India Rule 36 — Informational Notice',
    te: 'బార్ కౌన్సిల్ ఆఫ్ ఇండియా నియమం 36 — సమాచార ప్రకటన',
  },
  points: [
    {
      en: 'Under the Rules of the Bar Council of India, advocates are prohibited from soliciting work or advertising. By proceeding to view this website, you confirm that you are seeking information about Arun Alluri, Advocate (Bar Enrolment No. TS/2834/2026) of your own volition.',
      te: 'బార్ కౌన్సిల్ ఆఫ్ ఇండియా నిబంధనల ప్రకారం న్యాయవాదులు ప్రకటనలు చేయడం లేదా పనిని ఆకర్షించడం నిషేధించబడింది. మీరు స్వచ్ఛందంగా అరుణ్ అల్లూరి, న్యాయవాది (బార్ నమోదు సంఖ్య TS/2834/2026) గురించి సాధారణ సమాచారం తెలుసుకోవడానికి ఈ వెబ్‌సైట్‌ను సందర్శిస్తున్నారని నిర్ధారిస్తున్నారు.',
    },
    {
      en: 'The contents of this website are for general informational and procedural awareness purposes only, do not constitute legal advice, and do not create an advocate-client relationship unless confirmed in writing.',
      te: 'ఈ వెబ్‌సైట్‌లోని సమాచారం కేవలం సాధారణ అవగాహన కోసం మాత్రమే. ఇది న్యాయ సలహా కాదు మరియు లిఖితపూర్వక నిర్ధారణ లేకుండా న్యాయవాది–క్లయింట్ సంబంధాన్ని ఏర్పరచదు.',
    },
  ],
  acknowledgeButton: {
    en: 'I Acknowledge & Proceed',
    te: 'నేను అంగీకరిస్తున్నాను & ముందుకు వెళ్తాను',
  },
};

export const CASE_TIMELINES = {
  heading: {
    en: 'How a Case Moves — Educational Procedural Timelines',
    te: 'కోర్టులో కేసు ఎలా ముందుకు వెళ్తుంది — ప్రాథమిక అవగాహన',
  },
  disclaimer: {
    en: 'For general procedural awareness only. Actual stages and timelines vary depending on court dockets, statutory urgency, and case complexity.',
    te: 'ఇది కేవలం సాధారణ ప్రక్రియ అవగాహన కోసం మాత్రమే. వాస్తవ దశలు మరియు సమయం కోర్టు విచారణ తేదీలు మరియు కేసు స్వభావంపై ఆధారపడి మారుతాయి.',
  },
  tracks: [
    {
      id: 'writ',
      tabLabel: {
        en: 'High Court Writ Petition',
        te: 'హైకోర్టు రిట్ పిటిషన్',
      },
      summary: {
        en: 'Typical procedural flow of an Article 226 Writ Petition before the High Court for the State of Telangana.',
        te: 'తెలంగాణ రాష్ట్ర హైకోర్టులో ఆర్టికల్ 226 రిట్ పిటిషన్ నడిచే సాధారణ ప్రక్రియ దశలు.',
      },
      stages: [
        {
          stage: '01',
          title: {
            en: 'Impugned Order & Prior Representation',
            te: 'ఉత్తర్వు & మునుపటి వినతిపత్రం పరిశీలన',
          },
          detail: {
            en: 'Reviewing the challenged government or statutory order, checking limitation/laches, and verifying prior written representations.',
            te: 'సవాలు చేసే ప్రభుత్వ ఉత్తర్వును పరిశీలించడం మరియు అధికారులకు సమర్పించిన వినతిపత్రాలను తనిఖీ చేయడం.',
          },
        },
        {
          stage: '02',
          title: {
            en: 'Drafting Affidavit, Grounds & Material Papers',
            te: 'అఫిడవిట్, కారణాలు & పత్రాల సంకలనం',
          },
          detail: {
            en: 'Preparing the sworn writ affidavit, prayer, interim relief application, and indexed annexures signed by the petitioner.',
            te: 'పిటిషనర్ సంతకంతో కూడిన రిట్ అఫిడవిట్, మధ్యంతర అభ్యర్థన మరియు అనుబంధ పత్రాల ఇండెక్స్ తయారీ.',
          },
        },
        {
          stage: '03',
          title: {
            en: 'Filing, Registry Scrutiny & Numbering (W.P. No.)',
            te: 'ఫైలింగ్, రిజిస్ట్రీ పరిశీలన & రిట్ నంబర్ కేటాయింపు',
          },
          detail: {
            en: 'Submitting the bundle at the High Court Registry, clearing procedural objections, and receiving the numbered Writ Petition.',
            te: 'హైకోర్టు రిజిస్ట్రీలో దాఖలు, సాంకేతిక అభ్యంతరాల నివారణ మరియు W.P. నంబర్ పొందడం.',
          },
        },
        {
          stage: '04',
          title: {
            en: 'Admission Hearing & Notice / Interim Orders',
            te: 'అడ్మిషన్ విచారణ & నోటీసు / మధ్యంతర ఉత్తర్వు',
          },
          detail: {
            en: 'Matter is listed before a Single Judge; Government Pleader or Standing Counsel accepts notice or seeks instructions, and interim directions may be considered.',
            te: 'సింగిల్ జడ్జి ముందు మొదటి విచారణ; ప్రభుత్వ న్యాయవాది నోటీసు స్వీకరించడం మరియు అవసరమైతే మధ్యంతర ఆదేశాల పరిశీలన.',
          },
        },
        {
          stage: '05',
          title: {
            en: 'Counter Affidavit & Reply Pleadings',
            te: 'కౌంటర్ అఫిడవిట్ & ప్రత్యుత్తర దాఖలు',
          },
          detail: {
            en: 'Respondent authorities file their counter-affidavit with official records; the petitioner may file a reply affidavit if needed.',
            te: 'ప్రభుత్వ అధికారులు తమ కౌంటర్ అఫిడవిట్ దాఖలు చేయడం మరియు అవసరమైతే పిటిషనర్ రిప్లై అఫిడవిట్ ఇవ్వడం.',
          },
        },
        {
          stage: '06',
          title: {
            en: 'Final Hearing & Pronouncement of Order',
            te: 'తుది వాదనలు & తీర్పు వెలువడటం',
          },
          detail: {
            en: 'Counsel address final legal submissions based on pleadings and precedents, followed by the reasoned High Court order.',
            te: 'పత్రాలు మరియు న్యాయ దృష్టాంతాల ఆధారంగా తుది వాదనలు మరియు హైకోర్టు తుది ఉత్తర్వు.',
          },
        },
      ],
    },
    {
      id: 'trial',
      tabLabel: {
        en: 'District / Trial Court Proceeding',
        te: 'జిల్లా / ట్రయల్ కోర్టు ప్రక్రియ',
      },
      summary: {
        en: 'Standard procedural sequence in Civil Suits, Family Court petitions, and Trial Court proceedings.',
        te: 'సివిల్ దావాలు, ఫ్యామిలీ కోర్టు పిటిషన్లు మరియు ట్రయల్ కోర్టులలో నడిచే సాధారణ దశలు.',
      },
      stages: [
        {
          stage: '01',
          title: {
            en: 'Pre-Suit Notice & Record Verification',
            te: 'దావాకు ముందు నోటీసు & పత్రాల తనిఖీ',
          },
          detail: {
            en: 'Verifying title deeds, contracts, limitation period, territorial jurisdiction, and statutory notices where required.',
            te: 'ఆస్తి పత్రాలు, ఒప్పందాలు, కాలపరిమితి మరియు కోర్టు పరిధిని సరిచూసుకోవడం.',
          },
        },
        {
          stage: '02',
          title: {
            en: 'Filing Plaint / Petition & Interlocutory Applications',
            te: 'ప్లెయింట్ / పిటిషన్ & మధ్యంతర దరఖాస్తు దాఖలు',
          },
          detail: {
            en: 'Drafting pleadings with valuation and court fee, alongside urgent interim applications (such as temporary injunction or maintenance).',
            te: 'కోర్టు ఫీజుతో కూడిన పిటిషన్ మరియు తాత్కాలిక ఉపశమన దరఖాస్తుల దాఖలు.',
          },
        },
        {
          stage: '03',
          title: {
            en: 'Summons Service & Respondent Appearance',
            te: 'సమన్ల జారీ & ప్రతివాది హాజరు',
          },
          detail: {
            en: 'Court issues summons or notice to the opposite party via process server and registered post; counsel files Vakalatnama.',
            te: 'అవతలి పక్షానికి కోర్టు సమన్లు పంపడం మరియు వారు వకాలత్నామా దాఖలు చేయడం.',
          },
        },
        {
          stage: '04',
          title: {
            en: 'Written Statement, Counter & Mediation',
            te: 'రిటన్ స్టేట్‌మెంట్, కౌంటర్ & మీడియేషన్',
          },
          detail: {
            en: 'Opposite party submits written defence; courts may refer suitable civil or family disputes for ADR / mediation settlement.',
            te: 'ప్రతివాది సమాధానం దాఖలు చేయడం; అనువైన సివిల్ లేదా కుటుంబ కేసులను మీడియేషన్‌కు పంపడం.',
          },
        },
        {
          stage: '05',
          title: {
            en: 'Framing of Issues & Trial Evidence',
            te: 'అంశాల నిర్ధారణ & సాక్ష్యాల నమోదు',
          },
          detail: {
            en: 'Court frames points of dispute, marks original documents as exhibits, and records chief-examination and cross-examination of witnesses.',
            te: 'వివాదాంశాల రూపకల్పన, అసలు పత్రాల నమోదు మరియు సాక్షుల క్రాస్-ఎగ్జామినేషన్.',
          },
        },
        {
          stage: '06',
          title: {
            en: 'Final Arguments, Judgment & Decree',
            te: 'తుది వాదనలు, తీర్పు & డిక్రీ',
          },
          detail: {
            en: 'Oral and written arguments conclude the trial, leading to the Court’s reasoned Judgment and executable Decree.',
            te: 'వాదనల అనంతరం కోర్టు తీర్పు మరియు డిక్రీ జారీ చేయడం.',
          },
        },
      ],
    },
  ],
};

export const PUBLIC_LEGAL_RESOURCES = {
  heading: {
    en: 'Official Public Legal Portals',
    te: 'అధికారిక ప్రభుత్వ న్యాయ పోర్టల్‌లు',
  },
  subheading: {
    en: 'Direct links to official government judiciary portals where citizens can independently check cause lists, case status, and public orders.',
    te: 'పౌరులు నేరుగా కాజ్ లిస్ట్‌లు, కేసు స్థితి మరియు కోర్టు ఉత్తర్వులను తనిఖీ చేయగల అధికారిక న్యాయస్థాన వెబ్‌సైట్లు.',
  },
  items: [
    {
      id: 'tshc',
      name: {
        en: 'High Court for the State of Telangana',
        te: 'తెలంగాణ రాష్ట్ర హైకోర్టు పోర్టల్',
      },
      url: 'https://tshc.gov.in/',
      domain: 'tshc.gov.in',
      description: {
        en: 'Check daily High Court cause lists, filing status, case status, and published orders or judgments.',
        te: 'హైకోర్టు రోజువారీ కాజ్ లిస్ట్‌లు, కేసు స్థితి మరియు ప్రచురించిన ఉత్తర్వులను చూడవచ్చు.',
      },
    },
    {
      id: 'ecourts',
      name: {
        en: 'eCourts Services (District & Trial Courts)',
        te: 'ఈ-కోర్ట్స్ సేవలు (జిల్లా & దిగువ కోర్టులు)',
      },
      url: 'https://services.ecourts.gov.in/',
      domain: 'services.ecourts.gov.in',
      description: {
        en: 'Look up CNR numbers, district court hearing dates, case history, and certified order status across Telangana & Andhra Pradesh.',
        te: 'CNR నంబర్ ద్వారా జిల్లా కోర్టు విచారణ తేదీలు, కేసు చరిత్ర మరియు ఉత్తర్వులను తెలుసుకోవచ్చు.',
      },
    },
    {
      id: 'tslsa',
      name: {
        en: 'Telangana State Legal Services Authority',
        te: 'తెలంగాణ రాష్ట్ర న్యాయ సేవాధికార సంస్థ (TSLSA)',
      },
      url: 'https://tslsa.telangana.gov.in/',
      domain: 'tslsa.telangana.gov.in',
      description: {
        en: 'Access Lok Adalat schedules, pre-litigation mediation information, and statutory legal aid resources.',
        te: 'లోక్ అదాలత్ షెడ్యూల్‌లు, మధ్యవర్తిత్వ కేంద్రాలు మరియు ఉచిత న్యాయ సహాయ వివరాలను పొందవచ్చు.',
      },
    },
  ],
};

export const CONSULTATION_MODES = [
  {
    id: 'chamber',
    label: {
      en: 'Chamber Visit (Saroor Nagar, Hyderabad)',
      te: 'ఛాంబర్ సందర్శన (సరూర్‌నగర్, హైదరాబాద్)',
    },
  },
  {
    id: 'phone',
    label: {
      en: 'Scheduled Phone Consultation',
      te: 'షెడ్యూల్డ్ ఫోన్ సంప్రదింపు',
    },
  },
  {
    id: 'video',
    label: {
      en: 'Video Consultation',
      te: 'వీడియో కాల్ సంప్రదింపు',
    },
  },
];

export const HIGH_COURT_CASE_TYPES = [
  { code: 'WP', label: { en: 'WP — Writ Petition', te: 'WP — రిట్ పిటిషన్' } },
  { code: 'CRLP', label: { en: 'CRLP — Criminal Petition', te: 'CRLP — క్రిమినల్ పిటిషన్' } },
  { code: 'CRP', label: { en: 'CRP — Civil Revision Petition', te: 'CRP — సివిల్ రివిజన్ పిటిషన్' } },
  { code: 'AS', label: { en: 'AS — Appeal Suit (First Appeal)', te: 'AS — ఫస్ట్ అప్పీల్' } },
  { code: 'SA', label: { en: 'SA — Second Appeal', te: 'SA — సెకండ్ అప్పీల్' } },
  { code: 'CMA', label: { en: 'CMA — Civil Miscellaneous Appeal', te: 'CMA — సివిల్ మిసెలేనియస్ అప్పీల్' } },
  { code: 'CC', label: { en: 'CC — Contempt Case', te: 'CC — కంటెంప్ట్ కేసు' } },
];

export const INITIAL_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-high-court-portrait',
    title: 'High Court for the State of Telangana',
    caption:
      'Advocate Arun Alluri in court robes outside the High Court premises in Hyderabad.',
    category: 'High Court',
    imageUrl: '/assets/chambers/arun-hero.webp',
    createdAt: '2026-11-18',
    alt: 'Portrait of Advocate Arun Alluri in black advocate gown and white bands before the High Court for the State of Telangana',
    isDefault: true,
  },
  {
    id: 'gal-chamber-portrait',
    title: 'Formal Chambers Portrait (TS/2834/2026)',
    caption:
      'Official enrolment portrait representing practice across Telangana and Andhra Pradesh courts.',
    category: 'Chamber',
    imageUrl: '/assets/chambers/arun-studio.webp',
    createdAt: '2026-11-10',
    alt: 'Formal studio portrait of Advocate Arun Alluri in black advocate gown and white bands',
    isDefault: true,
  },
  {
    id: 'gal-chambers-appearance',
    title: 'Telangana High Court Practice Record',
    caption:
      'Advocate Arun Alluri at the High Court for the State of Telangana in court attire.',
    category: 'High Court',
    imageUrl: '/assets/chambers/arun-chambers-full.webp',
    createdAt: '2026-11-04',
    alt: 'Advocate Arun Alluri standing in court attire at the High Court for the State of Telangana',
    isDefault: true,
  },
];

export interface LegalGlossaryTerm {
  id: string;
  term: BilingualText;
  statuteRef: string;
  definition: BilingualText;
}

export const LEGAL_GLOSSARY: LegalGlossaryTerm[] = [
  {
    id: 'writ-petition',
    term: {
      en: 'Writ Petition',
      te: 'రిట్ పిటిషన్',
    },
    statuteRef: 'Article 226 · Constitution of India',
    definition: {
      en: 'A constitutional petition filed directly before a High Court seeking judicial review of administrative action, inaction, or violation of fundamental or legal rights by public authorities.',
      te: 'ప్రభుత్వ లేదా చట్టబద్ధ అధికారుల చర్యలు, నిర్లక్ష్యం లేదా ప్రాథమిక హక్కుల ఉల్లంఘనపై హైకోర్టులో దాఖలు చేసే రాజ్యాంగ పిటిషన్.',
    },
  },
  {
    id: 'anticipatory-bail',
    term: {
      en: 'Anticipatory Bail',
      te: 'ముందస్తు బెయిల్',
    },
    statuteRef: 'Section 482 BNSS (formerly Sec. 438 CrPC)',
    definition: {
      en: 'A direction sought from the Sessions Court or High Court prior to arrest, requesting bail in the event a person is arrested in connection with a non-bailable offence.',
      te: 'నాన్-బెయిలబుల్ కేసులో అరెస్టు అయ్యే అవకాశం ఉన్నప్పుడు, అరెస్టుకు ముందే సెషన్స్ కోర్టు లేదా హైకోర్టు నుండి కోరే బెయిల్ ఉత్తర్వు.',
    },
  },
  {
    id: 'fir-quash',
    term: {
      en: 'FIR / Proceedings Quashing',
      te: 'ఎఫ్‌ఐఆర్ రద్దు పిటిషన్ (Quash)',
    },
    statuteRef: 'Section 528 BNSS (formerly Sec. 482 CrPC)',
    definition: {
      en: 'A petition invoking the inherent jurisdiction of the High Court to set aside an FIR or criminal proceedings where statutory thresholds or abuse of process are demonstrated.',
      te: 'చట్టపరమైన ఆధారాలు లేనప్పుడు లేదా ప్రక్రియ దుర్వినియోగం జరిగినప్పుడు ఎఫ్‌ఐఆర్ లేదా క్రిమినల్ కేసును రద్దు చేయాలని హైకోర్టులో దాఖలు చేసే పిటిషన్.',
    },
  },
  {
    id: 'caveat',
    term: {
      en: 'Caveat Petition',
      te: 'కేవియట్ పిటిషన్',
    },
    statuteRef: 'Section 148A CPC',
    definition: {
      en: 'A formal notice filed in court requesting that no ex-parte interim order be passed in an expected suit or appeal without first giving notice and hearing to the caveat filer.',
      te: 'ఎదుటిపక్షం దాఖలు చేయబోయే కేసులో తమ వాదన వినకుండా ఏకపక్ష మధ్యంతర ఉత్తర్వులు జారీ చేయవద్దని కోరుతూ కోర్టులో వేసే ముందస్తు నోటీసు.',
    },
  },
  {
    id: 'temporary-injunction',
    term: {
      en: 'Temporary Injunction',
      te: 'తాత్కాలిక నిషేధాజ్ఞ (ఇంజంక్షన్)',
    },
    statuteRef: 'Order XXXIX Rules 1 & 2 CPC',
    definition: {
      en: 'An interim civil court order restraining a party from altering possession, alienating property, or taking disputed action until the civil suit is decided.',
      te: 'సివిల్ దావా తుది తీర్పు వచ్చే వరకు ఆస్తి స్వాధీనం మార్చకుండా లేదా వివాదాస్పద చర్యలు చేయకుండా కోర్టు ఇచ్చే మధ్యంతర నిషేధాజ్ఞ.',
    },
  },
  {
    id: 'vakalatnama',
    term: {
      en: 'Vakalatnama',
      te: 'వకాలత్‌నామా',
    },
    statuteRef: 'Order III CPC · Bar Rules',
    definition: {
      en: 'A written authorization signed by a litigant authorizing a duly enrolled Advocate to appear, plead, and act on their behalf before a specific court or tribunal.',
      te: 'నిర్దిష్ట కోర్టు లేదా ట్రిబ్యునల్ ముందు తమ తరఫున వాదించడానికి మరియు ప్రాతినిధ్యం వహించడానికి న్యాయవాదికి కక్షిదారు ఇచ్చే వ్రాతపూర్వక అధికారం.',
    },
  },
  {
    id: 'charge-sheet',
    term: {
      en: 'Charge Sheet (Police Report)',
      te: 'చార్జిషీట్ (తుది నివేదిక)',
    },
    statuteRef: 'Section 193 BNSS (formerly Sec. 173 CrPC)',
    definition: {
      en: 'The final report submitted by the investigating police officer to the Magistrate after completing investigation of an FIR, detailing witnesses, evidence, and statutory offences.',
      te: 'ఎఫ్‌ఐఆర్ దర్యాప్తు పూర్తయిన తర్వాత సాక్షులు, ఆధారాలు మరియు సెక్షన్లతో పోలీసులు మేజిస్ట్రేట్ కోర్టుకు సమర్పించే తుది నివేదిక.',
    },
  },
  {
    id: 'mact-macma',
    term: {
      en: 'MACT & MACMA Appeal',
      te: 'MACT క్లెయిమ్ & MACMA అప్పీల్',
    },
    statuteRef: 'Motor Vehicles Act',
    definition: {
      en: 'Claims filed before the Motor Accidents Claims Tribunal seeking statutory compensation for injury or fatality, with appellate challenges (MACMA) heard before the High Court.',
      te: 'రోడ్డు ప్రమాద గాయాలు లేదా మరణాల పరిహారం కోసం MACT ట్రిబ్యునల్‌లో దాఖలు చేసే క్లెయిమ్ మరియు హైకోర్టులో దాఖలు చేసే MACMA అప్పీల్.',
    },
  },
];

