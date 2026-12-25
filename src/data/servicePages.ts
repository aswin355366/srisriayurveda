export type ServiceSlug =
  | 'ayurvedic-massage-thrissur'
  | 'panchakarma-treatment-thrissur'
  | 'nadi-pariksha-ayurveda-doctor-thrissur';

export interface ServiceOffering {
  id: string;
  name: string;
  malayalamName: string;
  focus: string;
  duration: string;
  priceLabel: string;
  isStartingPrice?: boolean;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  detail: string;
}

export interface ConsultationMode {
  id: string;
  title: string;
  badge: string;
  duration: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  bookingName: string;
}

export interface ServicePageContent {
  slug: ServiceSlug;
  path: string;
  navLabel: string;
  anchorText: string;
  cardSummary: string;
  shortTag: string;
  seoTitle: string;
  seoDescription: string;
  targetKeywords: string;
  eyebrow: string;
  h1: string;
  malayalamSubtitle: string;
  intro: string;
  heroImage: string;
  heroImageAlt: string;
  keyFacts: { label: string; value: string; note: string }[];
  pricingNote: string;
  primaryCtaLabel: string;
  bookingDefaultName: string;
  benefitsHeading: string;
  benefitsSubheading: string;
  benefits: { title: string; detail: string }[];
  offeringsHeading: string;
  offeringsSubheading: string;
  offerings: ServiceOffering[];
  conditionsHeading?: string;
  conditionsSubheading?: string;
  conditionsSupported?: string[];
  processHeading?: string;
  processSubheading?: string;
  careProcess?: ServiceProcessStep[];
  hygieneHeading?: string;
  hygienePoints?: { title: string; detail: string }[];
  consultationModesHeading?: string;
  consultationModes?: ConsultationMode[];
  doctorHighlightTitle: string;
  doctorHighlightText: string;
  doctorHighlightPoints: string[];
  relatedPackageIds: string[];
  reviewIds: string[];
  faqs: ServiceFAQ[];
}

export const SERVICE_PAGES: Record<ServiceSlug, ServicePageContent> = {
  'ayurvedic-massage-thrissur': {
    slug: 'ayurvedic-massage-thrissur',
    path: '/ayurvedic-massage-thrissur/',
    navLabel: 'Ayurvedic Massage & Uzhichil',
    anchorText: 'Ayurvedic Massage & Uzhichil in Thrissur',
    cardSummary:
      'Authentic Abhyanga, Uzhichil, Kizhi & Shirodhara near Thiruvambady Temple—calm Ayurvedic spa alternative starting at ₹1,200 with female & male therapists.',
    shortTag: 'From ₹1,200',
    seoTitle: 'Ayurvedic Massage & Uzhichil in Thrissur (From ₹1,200) | SriSri Ayurveda',
    seoDescription:
      'Full body Ayurvedic massage, Uzhichil, Kizhi & Shirodhara in Thrissur near Thiruvambady Temple. Starting at ₹1,200 with experienced therapists & doctor guidance.',
    targetKeywords:
      'ayurvedic massage thrissur, ayurvedic massage near me, ayurvedic spa near me, uzhichil near me',
    eyebrow: 'Ayurvedic Massage & Spa Care · Thrissur',
    h1: 'Ayurvedic Massage & Uzhichil in Thrissur',
    malayalamSubtitle: 'പൂർണ്ണശരീര ആയുർവേദ മസാജ് (അഭ്യംഗം) & ഉഴിച്ചിൽ — ₹1,200 മുതൽ',
    intro:
      'Looking for authentic Ayurvedic massage or Uzhichil near Thiruvambady Temple in Thrissur? At Sri Sri Ayurveda Wellness Centre, led by Dr. Anagha Aswin (BAMS), every Abhyanga, Uzhichil, Kizhi, and Shirodhara session uses warm medicated Kerala oils tailored to your body—starting at ₹1,200 with honest clinic pricing instead of luxury spa markups.',
    heroImage: '/assets/aistudio/unnamed__1__09b47520.webp',
    heroImageAlt:
      'Traditional wooden Droni therapy table for Ayurvedic massage and Uzhichil at Sri Sri Ayurveda Wellness Centre, Thrissur',
    keyFacts: [
      {
        label: 'Full Body Massage Price',
        value: 'Starts at ₹1,200',
        note: 'Transparent clinic tariff',
      },
      {
        label: 'Session Duration',
        value: '45 – 60 mins',
        note: '75–90 mins with steam bath',
      },
      {
        label: 'Therapist Pairing',
        value: 'Female / Male',
        note: 'Dedicated trained therapists',
      },
      {
        label: 'Availability',
        value: 'Clinic & Home',
        note: 'Kunnath Ln, Thiruvambady',
      },
    ],
    pricingNote:
      'Full body Ayurvedic massage (Abhyangam) starts at ₹1,200 at our Thrissur clinic. Add-on therapies (medicated steam bath, Uzhichil oil upgrade, Kizhi, or Shirodhara) and home-service visits are quoted clearly during your booking or doctor consultation.',
    primaryCtaLabel: 'Book Massage on WhatsApp',
    bookingDefaultName: 'Full Body Ayurvedic Massage / Uzhichil (Starting ₹1,200)',
    benefitsHeading: 'Benefits of traditional Kerala Ayurvedic massage & Uzhichil',
    benefitsSubheading:
      'Authentic therapeutic care rather than a cosmetic spa rub—supervised by a qualified Ayurvedic doctor for lasting relief.',
    benefits: [
      {
        title: '4 Body Oils + 2 Specialized Formulations',
        detail:
          'We use four warm therapeutic oils suited to your body condition alongside two specialized formulations dedicated to the head and face.',
      },
      {
        title: 'Deep Muscle & Stress Relief',
        detail:
          'Rhythmic Abhyanga and deeper Uzhichil strokes loosen tight shoulders, ease back fatigue, improve circulation, and promote restful sleep.',
      },
      {
        title: 'Doctor-Guided Oil Selection',
        detail:
          'Dr. Anagha Aswin checks your pain points, stiffness, and medical history before selecting the right herbal oil, pressure level, and steam duration.',
      },
      {
        title: 'Neighbourhood Pricing, No Spa Markup',
        detail:
          'Ideal for Thrissur families, working professionals, and seniors seeking an authentic Ayurvedic spa experience with clear rates starting at ₹1,200.',
      },
    ],
    offeringsHeading: 'Traditional Kerala therapies: duration & starting prices',
    offeringsSubheading:
      'Select a single-session Abhyanga, Uzhichil, Kizhi, or Shirodhara—or pair therapies after consulting Dr. Anagha Aswin.',
    offerings: [
      {
        id: 'full-body-abhyangam',
        name: 'Abhyanga (Full Body Ayurvedic Massage)',
        malayalamName: 'അഭ്യംഗം — ഫുൾ ബോഡി മസാജ്',
        focus: 'Relaxation, Circulation & Fatigue Relief',
        duration: '45 – 60 mins',
        priceLabel: 'Starting at ₹1,200',
        isStartingPrice: true,
        description:
          'Classical rhythmic warm herbal oil massage covering head to foot to loosen tight muscles, improve circulation, calm nerves, and support deeper sleep.',
      },
      {
        id: 'uzhichil-therapy',
        name: 'Uzhichil (Traditional Kerala Therapeutic Massage)',
        malayalamName: 'ഉഴിച്ചിൽ',
        focus: 'Pain Relief, Stiffness & Joint Mobility',
        duration: '45 – 60 mins',
        priceLabel: 'Quoted after consultation',
        description:
          'Targeted Kerala therapeutic massage using firmer, rhythmic strokes with medicated oils to relieve back ache, shoulder tightness, and joint stiffness.',
      },
      {
        id: 'elakizhi-podikizhi-massage',
        name: 'Kizhi (Elakizhi / Podikizhi Herbal Poultice)',
        malayalamName: 'ഇലക്കിഴി / പൊടിക്കിഴി',
        focus: 'Muscle Knots, Back & Joint Pain',
        duration: '45 – 60 mins',
        priceLabel: 'Quoted after consultation',
        description:
          'Heated herbal leaf (Elakizhi) or powder (Podikizhi) boluses dipped in warm medicated oils to relieve chronic stiffness, sports strain, and swelling.',
      },
      {
        id: 'shirodhara-massage',
        name: 'Shirodhara (Warm Oil / Kashaya Forehead Stream)',
        malayalamName: 'ശിരോധാര',
        focus: 'Deep Calm, Insomnia & Headache Relief',
        duration: '45 – 60 mins',
        priceLabel: 'Quoted after consultation',
        description:
          'Continuous steady stream of lukewarm medicated oil or herbal decoction poured gently across the forehead to quiet mental stress and restore deep rest.',
      },
      {
        id: 'abhyangam-steam-bath',
        name: 'Full Body Massage + Medicated Steam Bath',
        malayalamName: 'അഭ്യംഗം + മെഡിക്കേറ്റഡ് സ്റ്റീം ബാത്ത്',
        focus: 'Detox, Mobility & Freshness',
        duration: '60 – 75 mins',
        priceLabel: 'From ₹1,200 + Steam add-on',
        description:
          'Warm herbal oil Abhyangam followed by gentle Swedana herbal steam to open pores, ease body heaviness, and flush surface toxins.',
      },
      {
        id: 'head-face-foot-massage',
        name: 'Head, Face & Foot Massage',
        malayalamName: 'ഹെഡ്, ഫെയ്‌സ് & ഫുട്ട് മസാജ്',
        focus: 'Screen Fatigue, Sleep & Lightness',
        duration: '30 – 45 mins',
        priceLabel: 'Enquire on WhatsApp',
        description:
          'Focused soothing oil massage for scalp, marma points on the face, and tired feet—ideal as a quick weekday break or add-on care.',
      },
    ],
    hygieneHeading: 'Clean, peaceful clinic environment & hygiene standards',
    hygienePoints: [
      {
        title: 'Private Therapy Rooms',
        detail: 'Quiet, sanitized treatment rooms with traditional wooden Droni tables and fresh linens for every guest.',
      },
      {
        title: 'Dedicated Swedana Steam Chamber',
        detail: 'Clean, private herbal steam chamber maintained carefully between every session.',
      },
      {
        title: 'Strict Therapist Pairing',
        detail: 'Trained female therapists attend female guests and male therapists attend male guests.',
      },
    ],
    doctorHighlightTitle: 'Safe, supervised Ayurvedic massage for every age group',
    doctorHighlightText:
      'Whether you are looking for an Ayurvedic spa near Thiruvambady Temple, recovering from neck or shoulder stiffness, or arranging gentle home care for elderly parents in Thrissur, Dr. Anagha Aswin tailors every session to your health history.',
    doctorHighlightPoints: [
      'Doctor check-in before every first-time massage or Uzhichil session',
      'Special pressure & oil adjustments for seniors, diabetics, and back/knee pain patients',
      'Doorstep home-service Ayurvedic massage available across Thrissur',
    ],
    relatedPackageIds: ['one-day-break', 'ojasvi-renewal', 'punarjani', 'ayur-glow'],
    reviewIds: ['review-20', 'review-15', 'review-14', 'review-12', 'review-2', 'review-4'],
    faqs: [
      {
        question: 'What is the price of a full body Ayurvedic massage in Thrissur?',
        answer:
          'Our full body Ayurvedic massage (Abhyangam) starts at ₹1,200 at our clinic on Kunnath Lane, near Thiruvambady Temple, Thrissur. Optional add-ons such as medicated steam bath, Uzhichil upgrades, Kizhi, or Shirodhara are quoted transparently before your session.',
      },
      {
        question: 'What is the difference between Abhyanga and Uzhichil?',
        answer:
          'Abhyanga is a soothing full-body warm oil massage focused on relaxation, circulation, and sleep. Uzhichil uses firmer, rhythmic therapeutic strokes with targeted medicated oils to relieve muscle tightness, back pain, and joint stiffness.',
      },
      {
        question: 'How long does an Ayurvedic massage or Uzhichil session take?',
        answer:
          'A standard Abhyanga or Uzhichil session lasts about 45 to 60 minutes. When combined with a medicated steam bath, Mukhalepam herbal face pack, or brief doctor consultation, please allow 75 to 90 minutes.',
      },
      {
        question: 'Are female therapists available for women?',
        answer:
          'Yes. We strictly provide experienced female therapists for female guests and male therapists for male guests in private, hygienic therapy rooms.',
      },
      {
        question: 'Do you offer Ayurvedic massage near me as a home service in Thrissur?',
        answer:
          'Yes. We provide doorstep home-service Ayurvedic massage, senior care, and postnatal Prasavaraksha across Thrissur after a brief doctor consultation.',
      },
    ],
  },
  'panchakarma-treatment-thrissur': {
    slug: 'panchakarma-treatment-thrissur',
    path: '/panchakarma-treatment-thrissur/',
    navLabel: 'Panchakarma & Rejuvenation',
    anchorText: 'Panchakarma & Ayurvedic Rejuvenation Treatment in Thrissur',
    cardSummary:
      'Doctor-guided Kerala Panchakarma, detox & rejuvenation plans (3, 5 & 7 days) led by Dr. Anagha Aswin (ex-Oushadhi & NARIP trained).',
    shortTag: 'Detox & Rejuvenation',
    seoTitle: 'Panchakarma & Ayurvedic Rejuvenation in Thrissur | SriSri Ayurveda',
    seoDescription:
      'Doctor-supervised Panchakarma treatment and Ayurvedic rejuvenation in Thrissur for detox, back pain, knee pain & stress. Outpatient 3, 5 & 7 day plans.',
    targetKeywords:
      'panchakarma treatment, rejuvenation treatment near me, ayurvedic rejuvenation treatment near me',
    eyebrow: 'Panchakarma & Rejuvenation · Thrissur',
    h1: 'Panchakarma & Ayurvedic Rejuvenation Treatment in Thrissur',
    malayalamSubtitle: 'പഞ്ചകർമ്മ & റീജുവനേഷൻ ചികിത്സ — ഡോ. അനഘ അശ്വിൻ നേതൃത്വത്തിൽ',
    intro:
      'Searching for authentic Panchakarma treatment or Ayurvedic rejuvenation near you in Thrissur? At Sri Sri Ayurveda Wellness Centre near Thiruvambady Temple, Dr. Anagha Aswin—with clinical background at Oushadhi Panchakarma Hospital, Thrissur and training at NARIP, Cheruthuruthy—guides comfortable outpatient detox, joint-care, and rejuvenation plans tailored to your body.',
    heroImage: '/assets/aistudio/WhatsApp_Image_2026-11-18_at_8.40.09_PM_585bc89e.webp',
    heroImageAlt:
      'Clean herbal Swedana steam chamber for Panchakarma and rejuvenation treatment at Sri Sri Ayurveda Thrissur',
    keyFacts: [
      {
        label: 'Session Duration',
        value: '45 – 90 mins',
        note: 'Per day / outpatient sitting',
      },
      {
        label: 'Program Lengths',
        value: '1, 3, 5, 7 & 14 days',
        note: 'Flexible daycare plans',
      },
      {
        label: 'Lead Supervision',
        value: 'Dr. Anagha Aswin',
        note: 'Ex-Oushadhi & NARIP trained',
      },
      {
        label: 'Treatment Fee',
        value: 'After Assessment',
        note: 'Clear plan before starting',
      },
    ],
    pricingNote:
      'Every Panchakarma or rejuvenation plan is customized after consultation based on therapy combinations, herbal oils, and duration (single-day, 3-day, 5-day, or 7-day plans). Preparatory full body Abhyangam starts at ₹1,200, and complete course estimates are shared clearly before treatment begins.',
    primaryCtaLabel: 'Book Panchakarma Consultation',
    bookingDefaultName: 'Panchakarma & Rejuvenation Consultation',
    benefitsHeading: 'Why choose outpatient Panchakarma & rejuvenation here',
    benefitsSubheading:
      'Structured classical Kerala care adapted for busy families, professionals, and seniors in Thrissur.',
    benefits: [
      {
        title: 'Root-Cause Assessment First',
        detail:
          'Every course begins with a detailed consultation and optional Nadi Pariksha so therapies match your digestion, stamina, and dosha imbalance.',
      },
      {
        title: 'Premier Hospital Experience',
        detail:
          'Led by Dr. Anagha Aswin, with clinical experience at Oushadhi Panchakarma Hospital (Thrissur), NARIP (Cheruthuruthy), and government Ayurveda hospitals.',
      },
      {
        title: 'Outpatient Daycare Convenience',
        detail:
          'Visit for your scheduled 45–90 minute slot (Mon–Sat, 9 AM–6:30 PM) and return comfortably home without needing an overnight hospital stay.',
      },
      {
        title: 'Complete Recovery Support',
        detail:
          'Classical external therapies are paired with practical internal medicines, simple home-diet guidance, and corrective therapeutic yoga when needed.',
      },
    ],
    conditionsHeading: 'Conditions supported through Panchakarma & rejuvenation',
    conditionsSubheading:
      'Personalized plans targeting everyday exhaustion as well as chronic musculoskeletal and lifestyle concerns.',
    conditionsSupported: [
      'Lower back pain, disc strain & sciatica',
      'Knee osteoarthritis & joint stiffness',
      'Frozen shoulder & cervical spondylosis',
      'Chronic stress, anxiety & disturbed sleep',
      'Digestive sluggishness, acidity & detox needs',
      'Sinusitis, migraine & head heaviness',
      'Post-illness weakness & immunity rebuilding',
      'Dull skin, fatigue & lifestyle imbalances',
    ],
    processHeading: 'Step-by-step Panchakarma & rejuvenation care process',
    processSubheading:
      'Clear medical guidance from your first pulse check to post-therapy diet and daily routines.',
    careProcess: [
      {
        step: 'Step 01',
        title: 'Consultation & Nadi Pariksha',
        detail:
          'Dr. Anagha evaluates your health history, symptoms, digestion, and pulse to choose safe, effective therapies and plan length (1, 3, 5, 7, or 14 days).',
      },
      {
        step: 'Step 02',
        title: 'Preparatory Care (Purvakarma)',
        detail:
          'Warm medicated oil therapies (Abhyanga, Uzhichil, Pizhichil) and herbal steam (Swedana) gently loosen stiffness and prepare the body for purification.',
      },
      {
        step: 'Step 03',
        title: 'Targeted Therapies & Detox',
        detail:
          'Specialized procedures such as Kati Vasthi, Greeva Vasti, Januvasti, Kizhi, Shirodhara, Nasyam, Agnikarma, or Jaloukavacharanam address the core issue.',
      },
      {
        step: 'Step 04',
        title: 'Rejuvenation & Follow-Up',
        detail:
          'Simple internal medicines, realistic Kerala diet guidance, and gentle yoga/breathing exercises help preserve mobility, energy, and long-term balance.',
      },
    ],
    offeringsHeading: 'Key Panchakarma & pain-relief therapies offered',
    offeringsSubheading:
      'Available as single-session support or structured 3, 5, 7, and 14-day outpatient programs.',
    offerings: [
      {
        id: 'kati-vasthi-pk',
        name: 'Kati Vasthi (Lower Back Therapy)',
        malayalamName: 'കടി ബസ്തി',
        focus: 'Lumbar Pain, Disc Strain & Sciatica',
        duration: '35 – 45 mins',
        priceLabel: 'Plan quoted at consultation',
        description:
          'Warm medicated herbal oil retained over the lower back inside a herbal dough boundary to lubricate spinal discs, reduce stiffness, and calm nerve pain.',
      },
      {
        id: 'greeva-janu-vasti',
        name: 'Greeva Vasti & Januvasti',
        malayalamName: 'ഗ്രീവ വസ്തി / ജാനു വസ്തി',
        focus: 'Neck Spondylosis & Knee Osteoarthritis',
        duration: '35 – 45 mins',
        priceLabel: 'Plan quoted at consultation',
        description:
          'Localized warm oil pooling for the cervical spine (neck pain, stiffness) or knee joints (wear-and-tear pain, clicking, walking discomfort).',
      },
      {
        id: 'shirodhara-pk',
        name: 'Shirodhara (Oil / Kashaya Dhara)',
        malayalamName: 'ശിരോധാര',
        focus: 'Stress, Insomnia & Migraine Relief',
        duration: '45 – 60 mins',
        priceLabel: 'Plan quoted at consultation',
        description:
          'Continuous steady stream of lukewarm medicated oil or herbal decoction poured gently across the forehead to deeply calm the nervous system.',
      },
      {
        id: 'kizhi-therapies-pk',
        name: 'Elakizhi, Podikizhi, Narangakizhi & Njavarakizhi',
        malayalamName: 'വിവിധതരം കിഴി ചികിത്സകൾ',
        focus: 'Joint Swelling, Frozen Shoulder & Strength',
        duration: '45 – 60 mins',
        priceLabel: 'Plan quoted at consultation',
        description:
          'Specialized warm herbal leaf, powder, lemon, or medicated Njavara rice poultice therapies prescribed based on inflammation versus tissue weakness.',
      },
      {
        id: 'nasyam-pk',
        name: 'Nasyam (Detox Nasal Therapy)',
        malayalamName: 'നസ്യം',
        focus: 'Sinusitis, Head Heaviness & Neck Care',
        duration: '25 – 35 mins',
        priceLabel: 'Plan quoted at consultation',
        description:
          'Classical Ayurvedic purification procedure using gentle medicated drops after warm facial oil massage and mild steam for upper-respiratory clarity.',
      },
      {
        id: 'para-surgical-pk',
        name: 'Agnikarma & Jaloukavacharanam',
        malayalamName: 'അഗ്നികർമ്മ / ജലൗകാവചരണം',
        focus: 'Heel Pain, Tennis Elbow & Skin Purification',
        duration: '20 – 45 mins',
        priceLabel: 'Doctor-performed · Enquire',
        description:
          'Targeted classical para-surgical procedures performed directly by Dr. Anagha Aswin (NARIP certified) for stubborn localized pain or skin conditions.',
      },
    ],
    doctorHighlightTitle: 'Trained at Kerala’s respected Panchakarma institutions',
    doctorHighlightText:
      'Effective Panchakarma depends on accurate diagnosis, proper oil temperature, and safe sequencing. Dr. Anagha Aswin brings hospital-grade classical training into a calm neighbourhood wellness centre in Thrissur.',
    doctorHighlightPoints: [
      'Worked at Oushadhi Panchakarma Hospital, Thrissur',
      'Assisted & trained at NARIP, Cheruthuruthy (including Para-Surgical Certification, 2026)',
      'Clinical experience across Vishnu Ayurveda Hospital (Shoranur) & Govt. Ayurveda Hospitals',
    ],
    relatedPackageIds: ['punarjani', 'ayur-glow', 'sandhi-sanjeevani', 'kati-restore'],
    reviewIds: ['review-1', 'review-6', 'review-8', 'review-9'],
    faqs: [
      {
        question: 'Do I need to stay overnight at the clinic for Panchakarma treatment?',
        answer:
          'No. Sri Sri Ayurveda Wellness Centre focuses on convenient daycare outpatient Panchakarma in Thrissur. Each session lasts 45 to 90 minutes and you return home comfortably afterward.',
      },
      {
        question: 'Which rejuvenation packages do you recommend for detox and immunity?',
        answer:
          'Punarjani Rejuvenation (6-step care) is an approachable foundational package, while Ayur Glow Rejuvenation (10-step care) adds Yogasanas, Pranayama, Dhumapanam, and Nethradhara for deeper body purification and skin vitality. Both can be customized into 3, 5, or 7-day plans.',
      },
      {
        question: 'How many days are needed for joint or back pain relief?',
        answer:
          'Many patients notice meaningful relief within 3 to 5 consecutive sessions for shoulder stiffness, neck tension, or lower back strain, while chronic arthritis or deeper detox plans often span 7 to 14 days.',
      },
      {
        question: 'Can elderly parents receive gentle rejuvenation therapies at home?',
        answer:
          'Yes. Selected external therapies (warm oil massage, Kizhi, mobility care) can be arranged through our Thrissur Home Service after an evaluation by Dr. Anagha Aswin.',
      },
    ],
  },
  'nadi-pariksha-ayurveda-doctor-thrissur': {
    slug: 'nadi-pariksha-ayurveda-doctor-thrissur',
    path: '/nadi-pariksha-ayurveda-doctor-thrissur/',
    navLabel: 'Nadi Pariksha & Doctor Consultation',
    anchorText: 'Nadi Pariksha & Ayurvedic Doctor Consultation in Thrissur',
    cardSummary:
      'Consult Dr. Anagha Aswin (BAMS, PGDAN, PGDACT) for certified Nadi Pariksha pulse diagnosis—available in-clinic near Thiruvambady Temple or online.',
    shortTag: 'Pulse Diagnosis',
    seoTitle: 'Nadi Pariksha & Ayurvedic Doctor in Thrissur | Dr. Anagha Aswin',
    seoDescription:
      'Consult Dr. Anagha Aswin for Nadi Pariksha (pulse diagnosis) & personalized Ayurveda care in Thrissur. In-clinic & online booking for gut, stress, hair & skin.',
    targetKeywords:
      'ayurveda doctor near me, best ayurvedic doctor in thrissur, nadi pariksha near me, nadi chikitsa near me',
    eyebrow: 'Nadi Pariksha & Doctor Consultation · Thrissur',
    h1: 'Nadi Pariksha & Ayurvedic Doctor Consultation in Thrissur',
    malayalamSubtitle: 'നാഡി പരീക്ഷ & ഡോക്ടർ കൺസൾട്ടേഷൻ — ഡോ. അനഘ അശ്വിൻ',
    intro:
      'Looking for an experienced Ayurvedic doctor or authentic Nadi Pariksha near you in Thrissur? Dr. Anagha Aswin (BAMS, PGDAN, PGDACT—certified in Nadi Pariksha at Sri Sri Ayurveda, Bangalore) offers unhurried, root-cause consultations in-clinic near Thiruvambady Temple and via online video follow-ups.',
    heroImage: '/assets/aistudio/WhatsApp_Image_2026-11-18_at_8.40.06_PM__1__684347c5.webp',
    heroImageAlt:
      'Consultation desk and Ayurvedic pharmacy at Sri Sri Ayurveda Wellness Centre, Thrissur',
    keyFacts: [
      {
        label: 'Consultation Duration',
        value: '20 – 30 mins',
        note: 'Unhurried one-on-one review',
      },
      {
        label: 'Pulse Certification',
        value: 'Sri Sri Ayurveda',
        note: 'Bangalore (Art of Living, 2023)',
      },
      {
        label: 'Booking Options',
        value: 'In-Clinic & Online',
        note: 'Flexible weekday & Sat slots',
      },
      {
        label: 'Ideal Prep (Nadi)',
        value: 'Empty Stomach',
        note: 'Or 2–3 hrs after a light meal',
      },
    ],
    pricingNote:
      'Consultation fees are kept approachable for local Thrissur families. Message us on WhatsApp or call 94009 67551 to reserve a morning empty-stomach Nadi Pariksha slot or an online doctor consultation.',
    primaryCtaLabel: 'Book Nadi Pariksha / Consultation',
    bookingDefaultName: 'Nadi Pariksha & Doctor Consultation',
    benefitsHeading: 'What Nadi Pariksha (pulse diagnosis) reveals',
    benefitsSubheading:
      'A gentle, non-invasive classical diagnostic art linking pulse patterns to digestion, energy, stress, and long-term balance.',
    benefits: [
      {
        title: 'Natural Constitution (Prakriti)',
        detail:
          'Understand your dominant Vata, Pitta, and Kapha balance so daily foods, sleep rhythm, and habits truly suit your body.',
      },
      {
        title: 'Active Imbalances (Vikriti)',
        detail:
          'Identify digestive sluggishness, excess heat, stress load, or early joint/metabolic tendencies before they turn chronic.',
      },
      {
        title: 'Evidence-Guided Diet Advice',
        detail:
          'Pairs Nadi Chikitsa insights with Dr. Anagha’s Postgraduate Diploma in Ayurveda Nutrition (PGDAN) for practical Kerala home-food guidance.',
      },
      {
        title: 'Clear, Minimal Roadmap',
        detail:
          'No guesswork or unnecessary prescriptions—leave with a practical plan covering diet, lifestyle, medicines, yoga, or targeted therapies.',
      },
    ],
    conditionsHeading: 'Health conditions consulted with Dr. Anagha Aswin',
    conditionsSubheading:
      'Holistic root-cause evaluation for adults, women, seniors, and families across Thrissur.',
    conditionsSupported: [
      'Gut health, acidity, bloating & constipation',
      'Weight gain & metabolic / thyroid balance',
      'Stress, anxiety, fatigue & sleep disorders',
      'Joint pain, back ache & spondylosis',
      'Hair fall, dandruff & alopecia (PGDACT)',
      'Acne, melasma & pigmentation (PGDACT)',
      'Women’s wellness & postnatal recovery',
      'Lifestyle disorders & preventive immunity',
    ],
    processHeading: 'How Nadi Pariksha works during your visit',
    processSubheading:
      'A calm, non-invasive 3-step consultation—no needles or painful procedures.',
    careProcess: [
      {
        step: 'Step 01',
        title: 'Arrive Relaxed (Empty Stomach Preferred)',
        detail:
          'Morning visits on an empty stomach—or 2 to 3 hours after a light meal—help deliver the clearest pulse reading.',
      },
      {
        step: 'Step 02',
        title: 'Gentle Pulse Reading & History',
        detail:
          'Dr. Anagha places three fingers lightly on your radial wrist pulse alongside reviewing your symptoms, sleep, digestion, and medical reports.',
      },
      {
        step: 'Step 03',
        title: 'Personalized Care & Follow-Up Plan',
        detail:
          'Receive a clear step-by-step plan covering home-diet tweaks, internal herbal remedies if required, therapeutic yoga, or clinic therapies.',
      },
    ],
    consultationModesHeading: 'Choose in-clinic or online consultation',
    consultationModes: [
      {
        id: 'in-clinic-nadi',
        title: 'In-Clinic Nadi Pariksha & Consultation',
        badge: 'Most Popular · Thrissur',
        duration: '20 – 30 mins',
        description:
          'Visit Sri Sri Ayurveda Wellness Centre on Kunnath Lane, near Thiruvambady Temple for hands-on pulse diagnosis and immediate therapy planning.',
        bullets: [
          'Certified Sri Sri Ayurveda Nadi Pariksha pulse reading',
          'Full Prakriti / Vikriti & lifestyle review',
          'Same-day option for Abhyangam (from ₹1,200) or packages',
        ],
        ctaLabel: 'Book In-Clinic Slot',
        bookingName: 'In-Clinic Nadi Pariksha & Doctor Consultation',
      },
      {
        id: 'online-consult-mode',
        title: 'Online Doctor Consultation & Follow-Up',
        badge: 'Remote / Out-of-Station',
        duration: '20 – 30 mins',
        description:
          'Convenient consultation from home for out-of-station patients, busy workdays, diet-chart reviews, or follow-up check-ins with Dr. Anagha Aswin.',
        bullets: [
          'One-on-one symptom, report & lifestyle assessment',
          'Customized 1-month Kerala Ayurvedic diet chart option',
          'Guided therapeutic yoga & medicine guidance',
        ],
        ctaLabel: 'Book Online Consultation',
        bookingName: 'Online Ayurvedic Doctor Consultation',
      },
    ],
    offeringsHeading: 'Consultation & specialist care options',
    offeringsSubheading:
      'Every appointment gives you unhurried time to ask questions and understand your treatment options.',
    offerings: [
      {
        id: 'nadi-pariksha-session',
        name: 'In-Clinic Nadi Pariksha & Doctor Consultation',
        malayalamName: 'നാഡി പരീക്ഷ & ഡോക്ടർ കൺസൾട്ടേഷൻ',
        focus: 'Prakriti, Vikriti & Root-Cause Analysis',
        duration: '20 – 30 mins',
        priceLabel: 'Enquire for slot & fee',
        description:
          'Gentle wrist-pulse evaluation combined with detailed history taking, observation, and a clear personalized Ayurvedic roadmap.',
      },
      {
        id: 'diet-chart-consultation',
        name: '1-Month Ayurvedic Diet & Nutrition Plan',
        malayalamName: '1 മാസത്തെ ആയുർവേദ ആഹാരക്രമ ചാർട്ട്',
        focus: 'Weight Management, Gut & Lifestyle Disorders',
        duration: '30 mins + daily follow-up',
        priceLabel: 'Enquire on WhatsApp',
        description:
          'Structured weekly menu rotation tailored to Kerala meals, portion guidance, condition-specific modifications, and daily check-ins (PGDAN guided).',
      },
      {
        id: 'hair-skin-cosmetology-consult',
        name: 'Hair, Scalp & Skin Consultation (PGDACT)',
        malayalamName: 'കേശ-ത്വക് കൺസൾട്ടേഷൻ',
        focus: 'Hair Fall, Dandruff, Acne & Pigmentation',
        duration: '20 – 30 mins',
        priceLabel: 'Enquire on WhatsApp',
        description:
          'Specialist Ayurvedic cosmetology and trichology assessment identifying internal triggers behind hair thinning, melasma, acne, or scalp dryness.',
      },
      {
        id: 'online-video-followup',
        name: 'Online Consultation & Yoga Guidance',
        malayalamName: 'ഓൺലൈൻ കൺസൾട്ടേഷൻ & യോഗ',
        focus: 'Follow-ups & Out-of-Station Patients',
        duration: '20 – 30 mins',
        priceLabel: 'Enquire on WhatsApp',
        description:
          'Convenient remote doctor consultation for follow-ups, diet review, herbal prescriptions, or personalized therapeutic yoga routines.',
      },
    ],
    doctorHighlightTitle: 'Dr. Anagha Aswin — BAMS, PGDACT, PGDAN',
    doctorHighlightText:
      'Known by Thrissur patients for attentive listening and honest guidance, Dr. Anagha combines classical Nadi Pariksha training with postgraduate expertise in nutrition, cosmetology, trichology, and hospital Panchakarma.',
    doctorHighlightPoints: [
      'Certification in Nadi Pariksha — Sri Sri Ayurveda, Bangalore (Art of Living, 2023)',
      'PG Diploma in Ayurveda Nutrition (PGDAN, 2025) & Cosmetology/Trichology (PGDACT, 2024)',
      'Worked at Oushadhi Panchakarma Hospital, Thrissur & trained at NARIP, Cheruthuruthy',
    ],
    relatedPackageIds: ['punarjani', 'harmony-mind-body', 'sthree-swasthya', 'kesh-kanti'],
    reviewIds: ['review-5', 'review-1', 'review-7', 'review-6'],
    faqs: [
      {
        question: 'How should I prepare before coming for Nadi Pariksha in Thrissur?',
        answer:
          'For the clearest reading, visit in the morning on an empty stomach—or maintain at least a 2 to 3 hour gap after your last meal. Avoid coffee, tea, or strenuous exercise right before the session.',
      },
      {
        question: 'Is Nadi Pariksha painful or does it require lab tests?',
        answer:
          'Not at all. It is completely gentle and non-invasive. Dr. Anagha places three fingers lightly on your wrist pulse to evaluate subtle constitutional and imbalance patterns.',
      },
      {
        question: 'Can I book an online Ayurvedic doctor consultation if I live outside Thrissur?',
        answer:
          'Yes. You can book an online consultation for follow-ups, gut/weight/lifestyle guidance, personalized 1-month diet charts, and therapeutic yoga directly via WhatsApp or the Online Consultation Form on our homepage.',
      },
      {
        question: 'Can I combine Nadi Pariksha with a full body massage the same day?',
        answer:
          'Yes! Many visitors start with a morning Nadi Pariksha consultation and proceed directly to a customized Abhyangam full body massage (starting at ₹1,200) or single-day wellness break.',
      },
    ],
  },
};

export const SERVICE_PAGE_LIST: ServicePageContent[] = [
  SERVICE_PAGES['ayurvedic-massage-thrissur'],
  SERVICE_PAGES['panchakarma-treatment-thrissur'],
  SERVICE_PAGES['nadi-pariksha-ayurveda-doctor-thrissur'],
];

export function matchServiceSlug(pathname: string): ServiceSlug | null {
  const cleaned = pathname.replace(/\/+$/, '').replace(/^\/+/, '');
  if (cleaned === 'ayurvedic-massage-thrissur') {
    return 'ayurvedic-massage-thrissur';
  }
  if (
    cleaned === 'panchakarma-treatment-thrissur' ||
    cleaned === 'panchakarma-thrissur'
  ) {
    return 'panchakarma-treatment-thrissur';
  }
  if (
    cleaned === 'nadi-pariksha-ayurveda-doctor-thrissur' ||
    cleaned === 'nadi-pariksha-thrissur'
  ) {
    return 'nadi-pariksha-ayurveda-doctor-thrissur';
  }
  return null;
}
