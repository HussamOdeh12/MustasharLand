/**
 * MUSTASHAR LAND Engineering Consultancy — Single Source of Truth
 *
 * Official wording is preserved verbatim:
 * - Arabic copy is the official wording from the company profile.
 * - English for Company Introduction and the five Core Services is official profile English.
 * - Remaining English was translated faithfully from the Arabic profile.
 * - Placeholder constants below are one-line updates once confirmed by the company.
 */

export const EMAIL_PLACEHOLDER = 'info@mustasharland.ae';
export const POBOX_PLACEHOLDER = '58571';

export type Locale = 'en' | 'ar';

export interface BilingualText {
  en: string;
  ar: string;
}

export type CoreServiceSlug =
  | 'design'
  | 'supervision'
  | 'management'
  | 'landscape'
  | 'urban';

export interface ValueItem {
  id: 'responsive' | 'rigorous' | 'reliable';
  title: BilingualText;
  description: BilingualText;
}

export interface CoreServiceItem {
  slug: CoreServiceSlug;
  index: number;
  title: BilingualText;
  description: BilingualText;
}

export interface AdditionalCapabilityItem {
  id: string;
  title: BilingualText;
  description: BilingualText | null;
}

export interface KeyFigureItem {
  id: 'years' | 'villas' | 'municipalities' | 'ownership';
  value: number;
  suffix?: string;
  label: BilingualText;
}

export interface ProjectAchievementItem {
  id: string;
  title: BilingualText;
  tag: BilingualText;
  kind: 'project' | 'technical-support' | 'entity';
  needsConfirmation?: boolean;
  arabicWordingToConfirm?: boolean;
  /** Optional approved image path (e.g. '/images/project.jpg') replacing BlueprintArt when provided. */
  image?: string;
}

export interface TeamMemberItem {
  id: string;
  name: BilingualText;
  role: BilingualText;
}

export const company = {
  nameEn: 'MUSTASHAR LAND Engineering Consultancy',
  nameAr: 'مستشار لاند للاستشارات الهندسية',
  established: 2019,
  tagline: {
    en: 'World-class quality with a local Emirati flavour.',
    ar: 'جودة عالمية بنكهة إماراتية محلية.',
  },
  // Suggested headline (not from the profile)
  hero: {
    en: {
      line1: 'Engineering excellence,',
      line2: 'built for the UAE.',
    },
    ar: {
      line1: 'تميّز هندسي',
      line2: 'صُمّم للإمارات.',
    },
  },
  whoWeAre: {
    en: 'MUSTASHAR LAND is a UAE-based engineering consultancy firm specializing in civil engineering, architectural design, supervision, and project management. We provide tailored solutions that align with Abu Dhabi regulations and international standards.',
    ar: 'مستشار لاند هي شركة إماراتية للاستشارات الهندسية متخصصة في الهندسة المدنية، والتصميم المعماري، والإشراف وإدارة المشاريع. نقدم حلولاً مخصصة تتماشى مع أنظمة إمارة أبوظبي والمعايير الدولية.',
  },
  ownership: {
    en: '100% Emirati-owned. All senior roles are held by qualified UAE nationals with extensive technical and local experience.',
    ar: 'مملوكة بالكامل لمواطنين إماراتيين، وجميع المناصب العليا يشغلها كفاءات وطنية ذات خبرة تقنية واسعة وخبرة محلية.',
  },
  vision: {
    en: 'To be a reference in engineering excellence, driving sustainable urban development and infrastructure innovation in the UAE.',
    ar: 'أن نكون مرجعًا في التميز الهندسي، يقود التنمية الحضرية المستدامة والابتكار في البنية التحتية في دولة الإمارات.',
  },
  mission: {
    en: 'Deliver precise, safe, and cost-effective engineering consultancy services that exceed client expectations and enhance urban value.',
    ar: 'تقديم خدمات استشارية هندسية دقيقة وآمنة وفعّالة من حيث التكلفة، تتجاوز توقعات العملاء وتعزز من القيمة الحضرية للمشاريع.',
  },
  coreServicesSummary: {
    en: 'Civil & Structural Engineering, Urban Planning, Architectural Design, Supervision, and Project Management.',
    ar: 'الهندسة المدنية والإنشائية، التخطيط الحضري، التصميم المعماري، الإشراف، وإدارة المشاريع.',
  },
  intro: {
    en: 'MUSTASHAR LAND is a multidisciplinary engineering company based in the United Arab Emirates, specialized in civil and structural design, infrastructure, supervision and technical consultancy services. It was founded on a vision of technical excellence and client-focused innovation, and has built a strong reputation for delivering high-quality engineering solutions tailored to the complex needs of government, semi-government and private-sector clients across the UAE.',
    ar: 'مستشار لاند للاستشارات الهندسية هي شركة هندسية متعددة التخصصات مقرها الإمارات العربية المتحدة متخصصة في التصميم المدني والإنشائي والبنية التحتية والإشراف والخدمات الاستشارية الفنية. تأسست مستشار لاند على رؤية التميز التقني والابتكار الذي يركز على العميل، وقد اكتسبت سمعة طيبة في تقديم حلول هندسية عالية الجودة مصممة خصيصا لتلبية الاحتياجات المعقدة للعملاء الحكوميين وشبه الحكوميين والقطاع الخاص في جميع أنحاء الإمارات.',
  },
  teamSummary: {
    en: 'Through a specialized team of licensed engineers, project managers, field inspectors and CAD specialists, our company combines deep technical knowledge with hands-on field experience to deliver comprehensive consultancy services. From preliminary site surveys and structural assessments to detailed design drawings and compliance reports, we apply internationally recognized standards such as ACI, ASTM, ISO and BS EN, ensuring that all deliverables meet the highest standards of safety, durability and performance.',
    ar: 'من خلال فريق متخصص من المهندسين المرخصين ومديري المشاريع والمفتشين الميدانيين والمتخصصين في CAD، تجمع شركتنا بين المعرفة التقنية العميقة والخبرة الميدانية العملية لتقديم خدمات استشارية شاملة. من مسوحات الموقع الأولية والتقييمات الهيكلية إلى رسومات التصميم التفصيلية وتقارير الامتثال، نطبق معايير معترف بها دوليا مثل ACI و ASTM و ISO و BS EN، مما يضمن أن جميع المخرجات تلبي أعلى معايير السلامة والمتانة والأداء.',
  },
  standards: ['ACI', 'ASTM', 'ISO', 'BS EN'] as const,
  field: {
    en: 'For infrastructure assessments, we bring not only the technical capability to handle specialized infrastructure assessments, but also a practical understanding of field challenges in facility environments such as solar power plants, desert areas and high-temperature installations. Our engineers have worked across remote areas of Abu Dhabi, including Al Dhafra, and are familiar with logistics, on-site safety requirements and the need for clear, actionable documentation.',
    ar: 'بالنسبة لهذا المشروع، لا نجلب فقط القدرة الفنية للتعامل مع تقييمات البنية التحتية المتخصصة، ولكن أيضا فهما عمليا للتحديات الميدانية في بيئات المرافق مثل محطات الطاقة الشمسية، والمناطق الصحراوية، والتركيبات ذات درجات الحرارة العالية. عمل مهندسونا في جميع أنحاء المناطق النائية في أبوظبي - بما في ذلك الظفرة - وهم على دراية بالمتطلبات اللوجستية ومتطلبات السلامة في الموقع والحاجة إلى وثائق واضحة وقابلة للتنفيذ.',
  },
} as const;

export const values: ValueItem[] = [
  {
    id: 'responsive',
    title: { en: 'Responsive', ar: 'متجاوب' },
    description: {
      en: 'We deliver on time, every time, even under tight deadlines.',
      ar: 'نقوم بالتسليم في الوقت المحدد، في كل مرة، حتى في ظل المواعيد النهائية الضيقة.',
    },
  },
  {
    id: 'rigorous',
    title: { en: 'Rigorous', ar: 'صارم' },
    description: {
      en: 'Every drawing, report and recommendation undergoes internal quality assurance by senior professionals.',
      ar: 'يخضع كل رسم وتقرير وتوصية لضمان الجودة الداخلية من قبل كبار المهنيين.',
    },
  },
  {
    id: 'reliable',
    title: { en: 'Reliable', ar: 'موثوق' },
    description: {
      en: 'We are a trusted partner for municipalities, infrastructure operators, energy companies and facility managers.',
      ar: 'نحن شريك موثوق به للبلديات ومشغلي البنية التحتية وشركات الطاقة ومديري المرافق.',
    },
  },
];

export const coreServices: CoreServiceItem[] = [
  {
    slug: 'design',
    index: 1,
    title: {
      en: 'Engineering Design & Consultancy',
      ar: 'التصميم والاستشارات الهندسية',
    },
    description: {
      en: 'We provide comprehensive architectural and engineering design services, including structural analysis, MEP design, and landscape integration. Our team ensures that all designs are functional, sustainable, and aligned with regulatory standards.',
      ar: 'نقدم خدمات التصميم المعماري والهندسي الشاملة، بما يشمل التحليل الإنشائي، وتصميم الأعمال الميكانيكية والكهربائية والسباكة، ودمج المساحات الخضراء. نحرص على أن تكون جميع التصاميم وظيفية ومستدامة ومتوافقة مع الأنظمة المعتمدة.',
    },
  },
  {
    slug: 'supervision',
    index: 2,
    title: {
      en: 'Supervision of Construction Works',
      ar: 'الإشراف على الأعمال الإنشائية',
    },
    description: {
      en: 'MUSTASHAR LAND provides full supervision services to ensure construction works are executed as per approved drawings, specifications, and quality standards. Our engineers are regularly present on-site.',
      ar: 'تقدم مستشار لاند خدمات الإشراف الكامل لضمان تنفيذ الأعمال الإنشائية وفق المخططات المعتمدة والمواصفات ومعايير الجودة. مهندسونا يتواجدون بشكل منتظم في الموقع.',
    },
  },
  {
    slug: 'management',
    index: 3,
    title: {
      en: 'Project Management',
      ar: 'إدارة المشاريع',
    },
    description: {
      en: 'We manage projects from initial planning to final handover, controlling cost, time, and quality. We coordinate between all stakeholders to ensure seamless delivery.',
      ar: 'ندير المشاريع من مرحلة التخطيط الأولى حتى التسليم النهائي، مع التحكم في التكلفة والوقت والجودة. نقوم بالتنسيق بين جميع الأطراف لضمان تنفيذ سلس وفعّال.',
    },
  },
  {
    slug: 'landscape',
    index: 4,
    title: {
      en: 'Landscaping Supervision & Green Space Planning',
      ar: 'الإشراف على تنسيق الحدائق وتخطيط المساحات الخضراء',
    },
    description: {
      en: 'Our team supports public and private sector clients in developing and maintaining sustainable landscaping solutions. We supervise planting, irrigation, and softscape works, with a focus on native plants and low-water-use systems.',
      ar: 'يدعم فريقنا الجهات الحكومية والخاصة في تطوير وصيانة حلول تنسيق الحدائق المستدامة، ونشرف على أعمال الزراعة والري والمسطحات الخضراء، مع التركيز على النباتات المحلية وأنظمة تقليل استهلاك المياه.',
    },
  },
  {
    slug: 'urban',
    index: 5,
    title: {
      en: 'Urban Planning & Addressing Systems Support',
      ar: 'التخطيط الحضري ودعم أنظمة العنونة',
    },
    description: {
      en: 'We assist in preparing addressing maps, signage layouts, and GIS-integrated databases to support municipal addressing projects.',
      ar: 'نشارك في إعداد خرائط العنونة، وتخطيطات اللوحات الإرشادية، وقواعد البيانات المتكاملة مع نظم المعلومات الجغرافية (GIS) لدعم مشاريع العنونة البلدية.',
    },
  },
];

export const additionalCapabilities: AdditionalCapabilityItem[] = [
  {
    id: 'feasibility-studies',
    title: { en: 'Feasibility Studies', ar: 'دراسات الجدوى' },
    description: {
      en: 'We carry out in-depth feasibility studies to analyze the viability of different civil engineering projects, helping clients make informed decisions.',
      ar: 'نجري دراسات جدوى متعمقة لتحليل جدوى مشاريع الهندسة المدنية المختلفة، مما يساعد العملاء على اتخاذ قرارات مستنيرة.',
    },
  },
  {
    id: 'structural-design-analysis',
    title: { en: 'Structural Design & Analysis', ar: 'التصميم والتحليل الإنشائي' },
    description: {
      en: 'Our team of experts specializes in designing and analyzing the structural aspects of buildings, bridges and other infrastructure projects to achieve maximum safety and efficiency.',
      ar: 'يتخصص فريق الخبراء لدينا في تصميم وتحليل الجوانب الهيكلية للمباني والجسور ومشاريع البنية التحتية الأخرى لتحقيق أقصى قدر من السلامة والكفاءة.',
    },
  },
  {
    id: 'project-management',
    title: { en: 'Project Management', ar: 'إدارة المشاريع' },
    description: {
      en: 'We provide comprehensive project management services and guide clients throughout the project life cycle to ensure successful delivery within budget and schedule constraints.',
      ar: 'نحن نقدم خدمات شاملة لإدارة المشاريع، ونوجه العملاء طوال دورة حياة المشروع لضمان التنفيذ الناجح ضمن قيود الميزانية والجدول الزمني.',
    },
  },
  {
    id: 'construction-supervision',
    title: { en: 'Construction Supervision', ar: 'الإشراف على البناء' },
    description: {
      en: 'Our experienced specialists provide on-site supervision and quality control to ensure construction projects comply with the specified standards and best practices.',
      ar: 'يوفر المتخصصون ذوو الخبرة لدينا الإشراف في الموقع ومراقبة الجودة لضمان التزام مشاريع البناء بالمعايير المحددة وأفضل الممارسات.',
    },
  },
  {
    id: 'environmental-impact-assessment',
    title: { en: 'Environmental Impact Assessment', ar: 'تقييم الأثر البيئي' },
    description: {
      en: 'We assess the environmental impact of proposed projects, identifying potential risks and mitigating them to ensure compliance with environmental regulations.',
      ar: 'نقوم بتقييم الأثر البيئي للمشاريع المقترحة، وتحديد المخاطر المحتملة والتخفيف من حدتها لضمان الامتثال للوائح البيئية.',
    },
  },
  {
    id: 'infrastructure-planning',
    title: { en: 'Infrastructure Planning', ar: 'تخطيط البنية التحتية' },
    description: {
      en: 'We help clients with strategic planning for infrastructure development, resource optimization, and identifying opportunities for growth and expansion.',
      ar: 'نساعد العملاء في التخطيط الاستراتيجي لتطوير البنية التحتية، وتحسين الموارد، وتحديد فرص النمو والتوسع.',
    },
  },
  {
    id: 'technical-consultancy',
    title: { en: 'Technical Consultancy', ar: 'الاستشارات الفنية' },
    description: {
      en: 'We provide expert advice and consultation on the various technical aspects of civil engineering projects, and help clients make informed decisions.',
      ar: 'نحن نقدم مشورة الخبراء والاستشارات حول مختلف الجوانب الفنية لمشاريع الهندسة المدنية، ونساعد العملاء في اتخاذ قرارات مستنيرة.',
    },
  },
  {
    id: 'civil-engineering-consultancy',
    title: { en: 'Civil Engineering Consultancy', ar: 'استشارات الهندسة المدنية' },
    description: null,
  },
  {
    id: 'site-coordination-consultancy',
    title: {
      en: 'Engineering Consultancy in Site Coordination',
      ar: 'الاستشارات الهندسية في تنسيق الموقع',
    },
    description: null,
  },
];

export const portfolioFocus: BilingualText[] = [
  {
    en: 'Structural diagnosis and load assessments',
    ar: 'التشخيص الهيكلي وتقييمات الحمل',
  },
  {
    en: 'Custom manhole cover and infrastructure designs',
    ar: 'تصاميم غطاء غرف التفتيش والبنية التحتية المخصصة',
  },
  {
    en: 'Sanitary drainage assessments and underground utility systems',
    ar: 'تقييمات الصرف الصحي ونظام المرافق تحت الأرض',
  },
  {
    en: 'Construction supervision for civil and municipal works',
    ar: 'الإشراف على البناء للأعمال المدنية والبلدية',
  },
  {
    en: 'Engineering safety and compliance reports and audits',
    ar: 'التقارير الهندسية للسلامة والامتثال وعمليات التدقيق',
  },
];

export function getKeyFigures(currentYear: number = new Date().getFullYear()): KeyFigureItem[] {
  return [
    {
      id: 'years',
      value: Math.max(0, currentYear - company.established),
      label: {
        en: 'Years of engineering consultancy (since 2019)',
        ar: 'سنوات من الاستشارات الهندسية (منذ 2019)',
      },
    },
    {
      id: 'villas',
      value: 30,
      label: {
        en: 'Private villas designed and supervised',
        ar: 'فيلا خاصة تم تصميمها والإشراف عليها',
      },
    },
    {
      id: 'municipalities',
      value: 3,
      label: {
        en: 'Municipalities supported: Abu Dhabi City, Al Ain City, Al Dhafra Western Region',
        ar: 'ثلاث بلديات تم دعمها: مدينة أبوظبي ومدينة العين والمنطقة الغربية (الظفرة)',
      },
    },
    {
      id: 'ownership',
      value: 100,
      suffix: '%',
      label: {
        en: 'Emirati-owned',
        ar: 'مملوكة لمواطنين إماراتيين',
      },
    },
  ];
}

export const projectsSectionTitle: BilingualText = {
  en: 'Projects & achievements',
  ar: 'مشاريعنا وإنجازاتنا',
};

export const projectsAndAchievements: ProjectAchievementItem[] = [
  {
    id: 'mbz-stadium',
    title: {
      en: 'Development work for Mohammed bin Zayed Stadium (Al Jazira Club)',
      ar: 'أعمال تطوير ملعب محمد بن زايد (نادي الجزيرة)',
    },
    tag: { en: 'Project', ar: 'مشروع' },
    kind: 'project',
  },
  {
    id: 'meps-enoc-support',
    title: {
      en: 'Technical support services, through engineers, for the MePs and eNOC licensing systems, covering the service in three municipalities: Abu Dhabi City Municipality, Al Ain City Municipality and Al Dhafra Western Region Municipality (as a subcontractor).',
      ar: 'خدمات الدعم الفني، عبر مهندسين، لأنظمة الترخيص MePs و eNOC لتغطية الخدمة في ثلاث بلديات: بلدية مدينة أبوظبي وبلدية مدينة العين وبلدية المنطقة الغربية (الظفرة)، بصفة مقاول من الباطن.',
    },
    tag: { en: 'Technical support', ar: 'دعم فني' },
    kind: 'technical-support',
  },
  {
    id: 'private-villas-30',
    title: {
      en: 'Design and supervision of 30 private villas',
      ar: 'تصميم والإشراف على 30 فيلا خاصة',
    },
    tag: { en: 'Project', ar: 'مشروع' },
    kind: 'project',
  },
  {
    id: 'dubai-municipality',
    title: { en: 'Dubai Municipality', ar: 'بلدية دبي' },
    tag: { en: 'Entity', ar: 'جهة' },
    kind: 'entity',
    needsConfirmation: true,
  },
  {
    id: 'adssc',
    title: {
      en: 'Abu Dhabi Sewerage Services Company',
      ar: 'شركة أبوظبي لخدمات الصرف الصحي',
    },
    tag: { en: 'Entity', ar: 'جهة' },
    kind: 'entity',
    needsConfirmation: true,
  },
  {
    id: 'sharjah-roads',
    title: {
      en: 'Sharjah Roads & Infrastructure',
      ar: 'الشارقة للطرق والبنية التحتية',
    },
    tag: { en: 'Entity', ar: 'جهة' },
    kind: 'entity',
    needsConfirmation: true,
    arabicWordingToConfirm: true,
  },
];

export const team: TeamMemberItem[] = [
  {
    id: 'amira-h',
    name: { en: 'Eng. Amira H.', ar: 'م. أميرة ح.' },
    role: {
      en: 'Civil Consultant, registered engineer in the United Arab Emirates',
      ar: 'مستشار مدني – مهندس مسجل في دولة الإمارات العربية المتحدة',
    },
  },
  {
    id: 'mahmoud-saleh',
    name: { en: 'Eng. Mahmoud Saleh', ar: 'المهندس محمود صالح' },
    role: {
      en: 'Structural Designer, Autodesk certified',
      ar: 'مصمم إنشائي – معتمد من أوتوديسك',
    },
  },
  {
    id: 'laila-t',
    name: { en: 'Eng. Laila T.', ar: 'م. ليلى ت.' },
    role: {
      en: 'Quality Assurance Reviewer / Quality Control, ISO 9001 Internal Auditor',
      ar: 'مراجع ضمان الجودة / مراقبة الجودة – مدقق داخلي ISO 9001',
    },
    // Personal credential of this team member only; the company itself is not stated to be ISO 9001 certified.
  },
];

export const contact = {
  phone: {
    display: '02 658 8099',
    href: 'tel:+97126588099',
  },
  mobile: {
    display: '054 444 1374',
    href: 'tel:+971544441374',
  },
  email: {
    value: EMAIL_PLACEHOLDER,
    href: `mailto:${EMAIL_PLACEHOLDER}`,
    isPlaceholder: true,
  },
  address: {
    en: 'Abu Dhabi, Al Muroor Street, Al Jazira Club, Gate No. 7, 3rd Floor',
    ar: 'أبوظبي - شارع المرور - نادي الجزيرة - بوابة رقم 7 - الطابق الثالث',
    toBeConfirmed: true,
  },
  poBox: {
    value: POBOX_PLACEHOLDER,
    isPlaceholder: true,
    formatted: {
      en: `P.O. Box ${POBOX_PLACEHOLDER}, Abu Dhabi, UAE`,
      ar: `ص.ب ${POBOX_PLACEHOLDER}، أبوظبي، الإمارات العربية المتحدة`,
    },
  },
} as const;

export const en = {
  meta: {
    siteTitle: `${company.nameEn} | Abu Dhabi, UAE`,
    siteDescription: company.whoWeAre.en,
  },
  brand: {
    name: 'MUSTASHAR LAND',
    suffix: 'Engineering Consultancy',
    arabicWordmarkFirst: 'مستشار',
    arabicWordmarkSecond: 'لاند',
    tagline: company.tagline.en,
    city: 'Abu Dhabi, UAE',
    established: `Established ${company.established}`,
  },
  common: {
    skipToContent: 'Skip to main content',
    contactUs: 'Contact us',
    discoverMoreAboutUs: 'Discover more about us',
    explore: 'Explore',
    viewAll: 'View all',
    viewAllServices: 'View all services',
    learnMore: 'Learn more',
    sendMessage: 'Send message',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    switchLanguage: 'Switch to Arabic',
    languageLabel: 'ع',
    toggleThemeToDark: 'Switch to dark theme',
    toggleThemeToLight: 'Switch to light theme',
    backHome: 'Return home',
    engineeringDiscipline: 'Engineering Consultancy',
    placeholderNotice: 'Placeholder content slot pending company confirmation.',
    toBeConfirmed: 'To be confirmed by the company',
    relationshipToConfirm: 'Relationship to be confirmed by the company',
    noDescriptionProvided: 'No description provided in the company profile.',
    breadcrumbAria: 'Breadcrumb',
  },
  nav: {
    home: 'Home',
    about: 'About',
    services: 'Services',
    projects: 'Projects',
    contact: 'Contact',
    servicesMenuLabel: 'Core services',
    primaryNavAria: 'Primary navigation',
    mobileNavAria: 'Mobile navigation',
    footerNavAria: 'Footer navigation',
    languageSwitcherAria: 'Switch language to Arabic',
    themeToggleAria: 'Toggle color theme',
  },
  buttons: {
    contactUs: 'Contact us',
    discoverMoreAboutUs: 'Discover more about us',
    explore: 'Explore',
    viewAll: 'View all',
    learnMore: 'Learn more',
    sendMessage: 'Send message',
  },
  form: {
    labels: {
      name: 'Name',
      email: 'Email',
      phone: 'Phone',
      company: 'Company (optional)',
      subject: 'Subject',
      message: 'Message',
    },
    validation: {
      nameRequired: 'Please enter your name.',
      emailRequired: 'Please enter your email address.',
      emailInvalid: 'Please enter a valid email address.',
      phoneInvalid: 'Please enter a valid phone number.',
      subjectRequired: 'Please enter a subject.',
      messageRequired: 'Please enter your message.',
      messageTooShort: 'Please provide a brief message.',
    },
    submitAria: 'Send message',
    statusNote: 'Form delivery is not connected in this static build; please contact the office by phone or email.',
    mailtoOpeningTitle: 'Your email app will open to send this message',
    mailtoOpeningBody: 'No data is stored or transmitted by this website. If your email app does not open automatically, use the button below.',
    openEmailApp: 'Open email app',
    resetForm: 'Send another message',
    honeypotLabel: 'Leave this field empty',
  },
  contactInfo: {
    phoneLabel: 'Phone',
    mobileLabel: 'Mobile',
    emailLabel: 'Email',
    addressLabel: 'Address',
    poBoxLabel: 'P.O. Box',
    phoneValue: contact.phone.display,
    mobileValue: contact.mobile.display,
    emailValue: contact.email.value,
    addressValue: contact.address.en,
    poBoxValue: contact.poBox.formatted.en,
  },
  footer: {
    companyHeading: 'Company',
    servicesHeading: 'Services',
    contactHeading: 'Contact',
    copyrightPrefix: company.nameEn,
    establishedNote: `Abu Dhabi, UAE · Est. ${company.established}`,
  },
  pages: {
    home: {
      title: `${company.nameEn} | Abu Dhabi, UAE`,
      description: company.whoWeAre.en,
      eyebrow: `Abu Dhabi · Established ${company.established}`,
      heroLine1: company.hero.en.line1,
      heroLine2: company.hero.en.line2,
      subtitle: company.tagline.en,
      primaryCta: 'Contact us',
      secondaryCta: 'Discover more about us',
      blueprintCaption: 'Engineering blueprint illustration — MUSTASHAR LAND Engineering Consultancy.',
      sectionHeading: company.nameEn,
      sectionBody: company.whoWeAre.en,
      glassNote: company.ownership.en,
      slider: {
        regionLabel: 'Featured projects showcase',
        previousSlide: 'Previous slide',
        nextSlide: 'Next slide',
        pauseAutoplay: 'Pause slideshow',
        playAutoplay: 'Play slideshow',
        goToSlidePrefix: 'Go to slide',
        slideOf: 'of',
      },
      servicesHeading: 'Our services',
      servicesTablistAria: 'Core engineering services',
      valuesEyebrow: 'What we stand for',
      valuesBlueprintLabel: 'Animated engineering blueprint schematic',
      standardsAria: 'Applied engineering standards and frameworks',
      standardsExtras: {
        abuDhabiRegulations: 'Abu Dhabi regulations',
        internationalStandards: 'International standards',
      },
      projectsEyebrow: 'Selected record',
      fieldFeature: {
        eyebrow: 'In the field',
        heading: 'Local expertise, delivered on site',
        caption: 'Abu Dhabi & Al Dhafra field environments',
      },
      contactCta: {
        heading: 'Start your project with us',
        body: 'Speak directly with our Abu Dhabi engineering consultancy team about design, supervision, or technical support.',
        callLabel: 'Call office',
      },
    },
    about: {
      title: `About | ${company.nameEn}`,
      description: company.intro.en,
      eyebrow: 'About the Company',
      heading: company.nameEn,
      accentLine: `Abu Dhabi, since ${company.established}`,
      body: company.whoWeAre.en,
      whoWeAreHeading: 'Who we are',
      factsHeading: 'Company facts',
      facts: {
        establishedLabel: 'Established',
        establishedValue: String(company.established),
        ownershipLabel: 'Ownership',
        ownershipHeading: '100% Emirati-owned',
        visionLabel: 'Vision',
        missionLabel: 'Mission',
        coreServicesLabel: 'Core services',
      },
      teamApproachHeading: 'Our team and approach',
      standardsLabel: 'Applied standards',
      inTheFieldHeading: 'In the field',
      valuesHeading: 'Core values',
      peopleHeading: 'Our people',
      memberBadges: {
        'amira-h': 'Registered engineer in the UAE',
        'mahmoud-saleh': 'Autodesk certified',
        'laila-t': 'ISO 9001 internal auditor',
      },
    },
    services: {
      title: `Services | ${company.nameEn}`,
      description: company.coreServicesSummary.en,
      eyebrow: 'Core Services',
      heading: 'Engineering Services',
      accentLine: company.tagline.en,
      body: company.coreServicesSummary.en,
      stickyNavAria: 'Service sections',
      additionalHeading: 'Additional capabilities',
      portfolioFocusHeading: 'Portfolio focus',
      enquireLink: 'Discuss this service',
    },
    projects: {
      title: `${projectsSectionTitle.en} | ${company.nameEn}`,
      description: company.intro.en,
      eyebrow: 'Portfolio',
      heading: projectsSectionTitle.en,
      accentLine: 'UAE consultancy record',
      body: company.field.en,
      filterAria: 'Filter projects and achievements',
      filters: {
        all: 'All',
        project: 'Projects',
        technicalSupport: 'Technical support',
        entity: 'Entities',
      },
      emptyState: 'No items match the selected filter.',
    },
    contact: {
      title: `Contact | ${company.nameEn}`,
      description: contact.address.en,
      eyebrow: 'Contact',
      heading: 'Contact Us',
      accentLine: 'Abu Dhabi, UAE',
      body: company.tagline.en,
      detailsHeading: 'Office details',
      formHeading: 'Send a message',
      formIntro: 'Complete the form below to prepare an email to our Abu Dhabi office.',
    },
    notFound: {
      eyebrow: '404',
      heading: 'Page not found',
      accentLine: 'Off the blueprint',
      body: 'The page you requested could not be found. Return to the main site to browse our consultancy services and record.',
      homeCta: 'Return home',
      contactCta: 'Contact us',
    },
    designCheck: {
      title: 'Design Check (Internal) | MUSTASHAR LAND',
      description: 'Internal design token, typography, button, radius, and logo verification page.',
      eyebrow: 'Internal QA Route',
      heading: 'Design System Check',
      accentLine: 'Tokens, type & radii',
      body: 'Temporary verification route (noindex, excluded from sitemap) to inspect light/dark themes and LTR/RTL layout. Remove before launch.',
      colorsHeading: 'Color Tokens',
      typeHeading: 'Typography Scale',
      buttonsHeading: 'Button Variants',
      radiiHeading: 'Radii & Glass Surfaces',
      logoHeading: 'Logo Variants',
      blueprintHeading: 'Blueprint Line-Art Slot',
      lightVariantLabel: 'On light surface',
      darkVariantLabel: 'On dark surface',
      primaryLabel: 'Primary pill',
      secondaryLabel: 'Outlined pill',
      accentLabel: 'Accent pill',
      cardRadiusLabel: 'Card radius (28px)',
      asymmetricRadiusLabel: 'Asymmetric hero/showcase radius (60px start-start / end-end)',
      glassLabel: 'Frosted glass panel (blur 20px, saturate 1.8)',
      footerRadiusLabel: 'Footer top radius (60px)',
      numbersNote: 'Western digits check: 2019 · 01 · 02 · 03 · 04 · 05',
      ltrNote: 'LTR contact isolation check:',
    },
  },
};

type WidenStrings<T> = T extends string
  ? string
  : T extends object
    ? { [K in keyof T]: WidenStrings<T[K]> }
    : T;

export type ContentSchema = WidenStrings<typeof en>;

export const ar: ContentSchema = {
  meta: {
    siteTitle: `${company.nameAr} | أبوظبي، الإمارات`,
    siteDescription: company.whoWeAre.ar,
  },
  brand: {
    name: 'MUSTASHAR LAND',
    suffix: 'للاستشارات الهندسية',
    arabicWordmarkFirst: 'مستشار',
    arabicWordmarkSecond: 'لاند',
    tagline: company.tagline.ar,
    city: 'أبوظبي، الإمارات',
    established: `تأسست ${company.established}`,
  },
  common: {
    skipToContent: 'الانتقال إلى المحتوى الرئيسي',
    contactUs: 'تواصل معنا',
    discoverMoreAboutUs: 'اكتشف المزيد عنّا',
    explore: 'استكشف',
    viewAll: 'عرض الكل',
    viewAllServices: 'عرض جميع الخدمات',
    learnMore: 'اعرف المزيد',
    sendMessage: 'إرسال الرسالة',
    openMenu: 'فتح قائمة التنقل',
    closeMenu: 'إغلاق قائمة التنقل',
    switchLanguage: 'التبديل إلى اللغة الإنجليزية',
    languageLabel: 'EN',
    toggleThemeToDark: 'التبديل إلى الوضع الداكن',
    toggleThemeToLight: 'التبديل إلى الوضع الفاتح',
    backHome: 'العودة إلى الرئيسية',
    engineeringDiscipline: 'الاستشارات الهندسية',
    placeholderNotice: 'موضع مؤقت بانتظار تأكيد الشركة.',
    toBeConfirmed: 'بانتظار تأكيد الشركة',
    relationshipToConfirm: 'طبيعة العلاقة بانتظار تأكيد الشركة',
    noDescriptionProvided: 'لا يوجد وصف في الملف التعريفي للشركة.',
    breadcrumbAria: 'مسار التنقل',
  },
  nav: {
    home: 'الرئيسية',
    about: 'عن الشركة',
    services: 'الخدمات',
    projects: 'المشاريع',
    contact: 'تواصل معنا',
    servicesMenuLabel: 'الخدمات الأساسية',
    primaryNavAria: 'التنقل الرئيسي',
    mobileNavAria: 'تنقل الجوال',
    footerNavAria: 'روابط التذييل',
    languageSwitcherAria: 'تبديل اللغة إلى الإنجليزية',
    themeToggleAria: 'تبديل مظهر الألوان',
  },
  buttons: {
    contactUs: 'تواصل معنا',
    discoverMoreAboutUs: 'اكتشف المزيد عنّا',
    explore: 'استكشف',
    viewAll: 'عرض الكل',
    learnMore: 'اعرف المزيد',
    sendMessage: 'إرسال الرسالة',
  },
  form: {
    labels: {
      name: 'الاسم',
      email: 'البريد الإلكتروني',
      phone: 'الهاتف',
      company: 'الشركة (اختياري)',
      subject: 'الموضوع',
      message: 'الرسالة',
    },
    validation: {
      nameRequired: 'يرجى إدخال الاسم.',
      emailRequired: 'يرجى إدخال البريد الإلكتروني.',
      emailInvalid: 'يرجى إدخال بريد إلكتروني صحيح.',
      phoneInvalid: 'يرجى إدخال رقم هاتف صحيح.',
      subjectRequired: 'يرجى إدخال الموضوع.',
      messageRequired: 'يرجى إدخال نص الرسالة.',
      messageTooShort: 'يرجى كتابة رسالة مختصرة.',
    },
    submitAria: 'إرسال الرسالة',
    statusNote: 'إرسال النموذج غير مرتبط بخادم في هذه النسخة الثابتة؛ يرجى التواصل مع المكتب عبر الهاتف أو البريد الإلكتروني.',
    mailtoOpeningTitle: 'سيُفتح تطبيق البريد الإلكتروني لإرسال هذه الرسالة',
    mailtoOpeningBody: 'لا يقوم هذا الموقع بتخزين أو إرسال أي بيانات. إذا لم يُفتح تطبيق البريد تلقائياً، يمكنك استخدام الزر أدناه.',
    openEmailApp: 'فتح تطبيق البريد الإلكتروني',
    resetForm: 'إرسال رسالة أخرى',
    honeypotLabel: 'اترك هذا الحقل فارغاً',
  },
  contactInfo: {
    phoneLabel: 'الهاتف',
    mobileLabel: 'الجوال',
    emailLabel: 'البريد الإلكتروني',
    addressLabel: 'العنوان',
    poBoxLabel: 'ص.ب',
    phoneValue: contact.phone.display,
    mobileValue: contact.mobile.display,
    emailValue: contact.email.value,
    addressValue: contact.address.ar,
    poBoxValue: contact.poBox.formatted.ar,
  },
  footer: {
    companyHeading: 'الشركة',
    servicesHeading: 'الخدمات',
    contactHeading: 'التواصل',
    copyrightPrefix: company.nameAr,
    establishedNote: `أبوظبي، الإمارات · تأسست ${company.established}`,
  },
  pages: {
    home: {
      title: `${company.nameAr} | أبوظبي، الإمارات`,
      description: company.whoWeAre.ar,
      eyebrow: `أبوظبي · تأسست ${company.established}`,
      heroLine1: company.hero.ar.line1,
      heroLine2: company.hero.ar.line2,
      subtitle: company.tagline.ar,
      primaryCta: 'تواصل معنا',
      secondaryCta: 'اكتشف المزيد عنّا',
      blueprintCaption: 'رسم هندسي تخطيطي — مستشار لاند للاستشارات الهندسية.',
      sectionHeading: company.nameAr,
      sectionBody: company.whoWeAre.ar,
      glassNote: company.ownership.ar,
      slider: {
        regionLabel: 'عرض المشاريع المختارة',
        previousSlide: 'الشريحة السابقة',
        nextSlide: 'الشريحة التالية',
        pauseAutoplay: 'إيقاف العرض التلقائي',
        playAutoplay: 'تشغيل العرض التلقائي',
        goToSlidePrefix: 'الانتقال إلى الشريحة',
        slideOf: 'من',
      },
      servicesHeading: 'خدماتنا',
      servicesTablistAria: 'الخدمات الهندسية الأساسية',
      valuesEyebrow: 'ما نرتكز عليه',
      valuesBlueprintLabel: 'مخطط هندسي تفاعلي',
      standardsAria: 'المعايير والأطر الهندسية المعتمدة',
      standardsExtras: {
        abuDhabiRegulations: 'أنظمة إمارة أبوظبي',
        internationalStandards: 'المعايير الدولية',
      },
      projectsEyebrow: 'سجل مختار',
      fieldFeature: {
        eyebrow: 'في الميدان',
        heading: 'خبرة محلية تُنفَّذ في الموقع',
        caption: 'بيئات العمل الميدانية في أبوظبي والظفرة',
      },
      contactCta: {
        heading: 'ابدأ مشروعك معنا',
        body: 'تواصل مباشرة مع فريقنا الهندسي في أبوظبي للاستشارات والتصميم والإشراف والدعم الفني.',
        callLabel: 'اتصل بالمكتب',
      },
    },
    about: {
      title: `عن الشركة | ${company.nameAr}`,
      description: company.intro.ar,
      eyebrow: 'عن الشركة',
      heading: company.nameAr,
      accentLine: `أبوظبي، منذ عام ${company.established}`,
      body: company.whoWeAre.ar,
      whoWeAreHeading: 'من نحن',
      factsHeading: 'معلومات أساسية',
      facts: {
        establishedLabel: 'تأسست عام',
        establishedValue: String(company.established),
        ownershipLabel: 'الملكية',
        ownershipHeading: 'ملكية إماراتية 100%',
        visionLabel: 'الرؤية',
        missionLabel: 'الرسالة',
        coreServicesLabel: 'الخدمات الأساسية',
      },
      teamApproachHeading: 'فريقنا ومنهجنا',
      standardsLabel: 'المعايير المعتمدة',
      inTheFieldHeading: 'في الميدان',
      valuesHeading: 'القيم الأساسية',
      peopleHeading: 'كفاءاتنا',
      memberBadges: {
        'amira-h': 'مهندس مسجل في دولة الإمارات',
        'mahmoud-saleh': 'معتمد من أوتوديسك',
        'laila-t': 'مدقق داخلي ISO 9001',
      },
    },
    services: {
      title: `الخدمات | ${company.nameAr}`,
      description: company.coreServicesSummary.ar,
      eyebrow: 'الخدمات الأساسية',
      heading: 'الخدمات الهندسية',
      accentLine: company.tagline.ar,
      body: company.coreServicesSummary.ar,
      stickyNavAria: 'أقسام الخدمات',
      additionalHeading: 'قدرات إضافية',
      portfolioFocusHeading: 'مجالات التركيز',
      enquireLink: 'الاستفسار عن هذه الخدمة',
    },
    projects: {
      title: `${projectsSectionTitle.ar} | ${company.nameAr}`,
      description: company.intro.ar,
      eyebrow: 'الأعمال',
      heading: projectsSectionTitle.ar,
      accentLine: 'سجل الاستشارات في الإمارات',
      body: company.field.ar,
      filterAria: 'تصفية المشاريع والإنجازات',
      filters: {
        all: 'الكل',
        project: 'المشاريع',
        technicalSupport: 'الدعم الفني',
        entity: 'الجهات',
      },
      emptyState: 'لا توجد عناصر تطابق التصفية المحددة.',
    },
    contact: {
      title: `تواصل معنا | ${company.nameAr}`,
      description: contact.address.ar,
      eyebrow: 'التواصل',
      heading: 'تواصل معنا',
      accentLine: 'أبوظبي، الإمارات',
      body: company.tagline.ar,
      detailsHeading: 'بيانات المكتب',
      formHeading: 'أرسل رسالة',
      formIntro: 'املأ النموذج أدناه لإعداد رسالة بريد إلكتروني إلى مكتبنا في أبوظبي.',
    },
    notFound: {
      eyebrow: '404',
      heading: 'الصفحة غير موجودة',
      accentLine: 'خارج نطاق المخطط',
      body: 'تعذر العثور على الصفحة المطلوبة. يمكنك العودة إلى الصفحة الرئيسية لاستعراض خدماتنا وسجل أعمالنا.',
      homeCta: 'العودة إلى الرئيسية',
      contactCta: 'تواصل معنا',
    },
    designCheck: {
      title: 'فحص نظام التصميم (داخلي) | مستشار لاند',
      description: 'صفحة داخلية للتحقق من الرموز اللونية والخطوط والأزرار والزوايا والشعار.',
      eyebrow: 'مسار فحص داخلي',
      heading: 'فحص نظام التصميم',
      accentLine: 'الألوان والخطوط والزوايا',
      body: 'مسار تحقق مؤقت (noindex ومستبعد من خريطة الموقع) لفحص الوضعين الفاتح والداكن واتجاهي القراءة. يُحذف قبل الإطلاق.',
      colorsHeading: 'الرموز اللونية',
      typeHeading: 'تدرّج الخطوط',
      buttonsHeading: 'أنماط الأزرار',
      radiiHeading: 'الزوايا والأسطح الزجاجية',
      logoHeading: 'نسخ الشعار',
      blueprintHeading: 'موضع الرسم الهندسي التخطيطي',
      lightVariantLabel: 'على خلفية فاتحة',
      darkVariantLabel: 'على خلفية داكنة',
      primaryLabel: 'زر رئيسي بيضاوي',
      secondaryLabel: 'زر ثانوي محاط بإطار',
      accentLabel: 'زر بارز باللون الأخضر',
      cardRadiusLabel: 'استدارة البطاقة (28px)',
      asymmetricRadiusLabel: 'استدارة غير متماثلة (60px على زاويتين متقابلتين)',
      glassLabel: 'لوحة زجاجية مصنفرة (blur 20px, saturate 1.8)',
      footerRadiusLabel: 'استدارة أعلى التذييل (60px)',
      numbersNote: 'اختبار الأرقام الغربية: 2019 · 01 · 02 · 03 · 04 · 05',
      ltrNote: 'اختبار عزل اتجاه بيانات التواصل (LTR):',
    },
  },
};

export const content: Record<Locale, ContentSchema> = { en, ar };

export function getContent(locale: Locale): ContentSchema {
  return locale === 'ar' ? ar : en;
}
