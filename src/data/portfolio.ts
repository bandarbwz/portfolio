export type LocalizedText = {
  ar: string;
  en: string;
};

export const profile = {
  name: {
    ar: "بندر خالد باوزير",
    en: "Bandar K. Bawazir",
  },
  shortName: {
    ar: "بندر باوزير",
    en: "Bandar Bawazir",
  },
  role: {
    ar: "هندسة برمجيات • علم البيانات والذكاء الاصطناعي",
    en: "Software Engineering • Data Science & AI",
  },
  location: {
    ar: "سايبرجايا، ماليزيا",
    en: "Cyberjaya, Malaysia",
  },
  email: "dev.bandar.k@gmail.com",
  phone: "+60 11-2100 7580",
  linkedin: "https://www.linkedin.com/in/bandarbawazir/",
  github: "https://github.com/bandarbwz",
  heroHook: {
    ar: "أبني تطبيقات ويب وأدوات ذكاء اصطناعي تحل مشاكل حقيقية.",
    en: "I build web applications and practical AI tools that solve real problems.",
  },
  heroSub: {
    ar: "طالب هندسة برمجيات في جامعة سيتي بماليزيا، ومحلل بيانات سابق. حائز على المركز الأول في هاكاثون NMKKN للذكاء الاصطناعي 2026 من بين أكثر من 10,000 مشارك.",
    en: "Software Engineering student at City University Malaysia and former Business Data Analyst. 1st Place Winner at NMKKN AI Hackathon 2026 out of 10,000+ participants.",
  },
  quote: {
    ar: "«التقدّم البسيط كل يوم يصنع نتائج كبيرة.»",
    en: "“Small progress every day leads to big results.”",
  },
};

export const navLinks = [
  { href: "#hero", label: { ar: "البداية", en: "Home" } },
  { href: "#about", label: { ar: "عنّي", en: "About" } },
  { href: "#experience", label: { ar: "الخبرات", en: "Experience" } },
  { href: "#projects", label: { ar: "المشاريع", en: "Projects" } },
  { href: "#achievements", label: { ar: "الإنجازات", en: "Achievements" } },
  { href: "#certificates", label: { ar: "الشهادات", en: "Certificates" } },
  { href: "#contact", label: { ar: "تواصل", en: "Contact" } },
];

export const aboutContent = {
  paragraphs: [
    {
      ar: "أنا بندر خالد باوزير، طالب بكالوريوس هندسة برمجيات في جامعة سيتي بماليزيا. أهتم بتطوير تطبيقات الويب وبناء أدوات ذكاء اصطناعي عملية تخدم المستخدم بشكل مباشر، وأفضل دائماً التعلم بالتطبيق والعمل مع فرق متكاملة.",
      en: "I’m Bandar K. Bawazir, a Software Engineering undergraduate at City University Malaysia. I enjoy building web applications and practical AI tools that solve real problems, and I learn best by shipping projects and working with dedicated teams.",
    },
    {
      ar: "بدأت تجربتي المهنية كمحلل بيانات في مؤسسة سند المواسم للدعاية والإعلان بالسعودية، وهناك تعاملت مع بيانات العمل اليومية ونظمتها وحولتها إلى تقارير ولوحات واضحة تساعد الفريق في اتخاذ قراراته. اليوم أجمع بين هذا الأساس في البيانات وبين تطوير الأنظمة باستخدام Python وTypeScript وReact.",
      en: "I started my practical journey as a Business Data Analyst at Sanad Seasons in Saudi Arabia, where I cleaned, organized, and turned raw business data into clear reports and dashboards. Today, I combine that data foundation with full-stack development using Python, TypeScript, and React.",
    },
  ],
  education: [
    {
      school: {
        ar: "جامعة سيتي ماليزيا (City University Malaysia)",
        en: "City University Malaysia",
      },
      degree: {
        ar: "بكالوريوس علوم الحاسب (مع مرتبة الشرف) — هندسة برمجيات",
        en: "Bachelor of Computer Science (Hons) Software Engineering",
      },
      period: { ar: "مايو 2025 – مايو 2028", en: "May 2025 – May 2028" },
      note: {
        ar: "قائمة العميد للتميز الأكاديمي (مايو وسبتمبر 2025)",
        en: "Dean’s List Award (May 2025 & Sep 2025)",
      },
    },
    {
      school: {
        ar: "جامعة سيتي ماليزيا (City University Malaysia)",
        en: "City University Malaysia",
      },
      degree: {
        ar: "السنة التأسيسية في تقنية المعلومات",
        en: "Foundation in Information Technology",
      },
      period: { ar: "ديسمبر 2023 – ديسمبر 2024", en: "Dec 2023 – Dec 2024" },
      note: {
        ar: "المعدل التراكمي: 3.50 من 4.00",
        en: "GPA: 3.50 / 4.00",
      },
    },
  ],
  skills: {
    technical: [
      "Python",
      "TypeScript",
      "JavaScript",
      "SQL",
      "React",
      "Next.js",
      "Supabase",
      "REST API",
      "RAG",
      "Google Gemini API",
      "AI Prompting",
      "Excel",
      "Power BI",
      "GitHub",
      "Vercel",
      "Figma",
    ],
    soft: {
      ar: [
        "حل المشكلات",
        "العمل الجماعي",
        "التواصل",
        "القيادة",
        "إدارة المشاريع",
      ],
      en: [
        "Problem Solving",
        "Teamwork",
        "Communication",
        "Leadership",
        "Project Management",
      ],
    },
    languages: {
      ar: ["العربية (اللغة الأم)", "الإنجليزية (إتقان مهني)"],
      en: ["Arabic (Native)", "English (Professional working proficiency)"],
    },
  },
};

export const experiences = [
  {
    role: {
      ar: "محلل بيانات أعمال (Business Data Analyst)",
      en: "Business Data Analyst",
    },
    org: {
      ar: "مؤسسة سند المواسم للدعاية والإعلان",
      en: "Sanad Seasons",
    },
    location: {
      ar: "المملكة العربية السعودية • دوام هجين",
      en: "Saudi Arabia • Hybrid",
    },
    period: { ar: "يناير 2024 – ديسمبر 2024", en: "Jan 2024 – Dec 2024" },
    points: {
      ar: [
        "تنظيف وتنظيم وتحليل مجموعات البيانات باستخدام Python (Pandas) وExcel وPower BI لاكتشاف الأنماط وتحسين دقة البيانات.",
        "تصميم لوحات معلومات تفاعلية وتقارير تحليلية واضحة لمساعدة الفريق في اتخاذ قرارات العمل.",
      ],
      en: [
        "Cleaned, organized, and analyzed datasets using Python (Pandas), Excel, and Power BI to uncover trends and improve data accuracy.",
        "Built interactive dashboards and clear analytical reports to support business decision-making.",
      ],
    },
  },
  {
    role: {
      ar: "مصمم وعضو اللجنة التنظيمية",
      en: "Designer & Organizing Committee Member",
    },
    org: {
      ar: "نادي Be Kind التطوعي",
      en: "Be Kind Club",
    },
    location: {
      ar: "جامعة سيتي ماليزيا • عمل تطوعي",
      en: "City University Malaysia • Volunteering",
    },
    period: { ar: "سبتمبر 2025 – مايو 2026", en: "Sep 2025 – May 2026" },
    points: {
      ar: [
        "تصميم الهوية البصرية والمحتوى التسويقي للنادي.",
        "المشاركة في تنظيم الفعاليات المجتمعية ومنها فعالية إفطار الأيتام 2026.",
      ],
      en: [
        "Designed the club’s visual identity and social media assets.",
        "Helped organize community events including the Orphan Iftar 2026.",
      ],
    },
  },
  {
    role: {
      ar: "أمين الصندوق ومسؤول النشر والإعلام",
      en: "Treasurer & Publicity Manager",
    },
    org: {
      ar: "نادي تقنية المعلومات (IT Club)",
      en: "IT Club, City University",
    },
    location: {
      ar: "جامعة سيتي ماليزيا • قيادة طلابية",
      en: "City University Malaysia • Leadership",
    },
    period: { ar: "مايو 2024 – سبتمبر 2025", en: "May 2024 – Sep 2025" },
    points: {
      ar: [
        "إدارة ميزانية النادي ومتابعة المصروفات والتقارير المالية.",
        "تخطيط وتنفيذ التغطية الإعلامية والترويج لفعاليات النادي.",
      ],
      en: [
        "Managed the club budget, financial tracking, and expense reporting.",
        "Handled publicity and promotional outreach for club events.",
      ],
    },
  },
];

export const projects = [
  {
    title: "FinTwin",
    subtitle: {
      ar: "منصة ذكاء اصطناعي لمحاكاة التدفقات النقدية",
      en: "AI-Powered Cash Flow Simulation Platform",
    },
    period: { ar: "نوفمبر 2026 – ديسمبر 2026", en: "Nov 2026 – Dec 2026" },
    description: {
      ar: "منصة ويب تساعد المنشآت الصغيرة والمتوسطة على التنبؤ بالتدفقات النقدية واختبار القرارات المالية قبل تطبيقها، مع لوحة محاكاة ومساعد ذكي مدعوم بـ Google Gemini API.",
      en: "A web platform helping SMEs forecast cash flow and test financial decisions before implementation, featuring a simulation dashboard and an AI assistant powered by the Google Gemini API.",
    },
    stack: ["Next.js", "TypeScript", "Google Gemini API", "Vercel"],
    liveUrl: "https://fintwin-lab.vercel.app",
    githubUrl: null as string | null,
    highlight: {
      ar: "المركز الأول — هاكاثون NMKKN 2026",
      en: "1st Place — NMKKN AI Hackathon 2026",
    },
  },
  {
    title: "UniFlyleaf",
    subtitle: {
      ar: "منصة معرفية جامعية بالذكاء الاصطناعي",
      en: "AI University Knowledge Platform",
    },
    period: { ar: "نوفمبر 2026 – ديسمبر 2026", en: "Nov 2026 – Dec 2026" },
    description: {
      ar: "تطبيق ويب يتيح للطلاب البحث في الأدلة واللوائح الجامعية مع إجابات موثقة برقم الصفحة من ملفات PDF عبر تقنية RAG والبحث الهجين وOCR، بالإضافة إلى لوحة تحكم للإدارة.",
      en: "A web app enabling students to search university handbooks and policies with verifiable PDF page citations using RAG, hybrid search, and OCR, plus an admin management panel.",
    },
    stack: ["React", "TypeScript", "Python", "Supabase", "RAG", "OCR"],
    liveUrl: "https://uniflyleaf.vercel.app",
    githubUrl: null as string | null,
    highlight: null as LocalizedText | null,
  },
  {
    title: "Smart Blood Bank Management System",
    subtitle: {
      ar: "نظام ذكي لإدارة بنوك الدم",
      en: "Smart Blood Bank Management System",
    },
    period: { ar: "يوليو 2026 – أغسطس 2026", en: "Jul 2026 – Aug 2026" },
    description: {
      ar: "نظام مكتبي مطوّر بـ JavaFX لإدارة المتبرعين والمرضى ومخزون الدم، يدعم المطابقة الذكية لفصائل الدم، وترتيب أولويات الطوارئ، وتنبيهات نقص المخزون وانتهاء الصلاحية.",
      en: "A JavaFX desktop application for managing donors, patients, and blood inventory with intelligent blood matching, emergency prioritization, and low-stock/expiry alerts.",
    },
    stack: ["Java", "JavaFX", "Desktop UI"],
    liveUrl: "https://www.youtube.com/watch?v=__xKdD8HAb8",
    githubUrl: "https://github.com/bandarbwz/SmartBloodBank",
    highlight: null as LocalizedText | null,
  },
];

export const achievements = [
  {
    title: {
      ar: "المركز الأول — هاكاثون NMKKN للذكاء الاصطناعي 2026",
      en: "1st Place Winner — NMKKN AI Hackathon 2026",
    },
    detail: {
      ar: "فريق FinTwin • من بين أكثر من 10,000 مشارك في المملكة العربية السعودية",
      en: "Team FinTwin • Out of 10,000+ participants in Saudi Arabia",
    },
    date: { ar: "ديسمبر 2026", en: "Dec 2026" },
  },
  {
    title: {
      ar: "جائزة أفضل فريق (اليوم الأول) — هاكاثون FIKRA 2026",
      en: "Best Team Award (Day 1) — FIKRA Hackathon 2026",
    },
    detail: {
      ar: "تنظيم Creativity House واتحاد الطلبة اليمنيين بماليزيا (YSU)",
      en: "Organized by Creativity House & YSU Malaysia",
    },
    date: { ar: "نوفمبر 2026", en: "Nov 2026" },
  },
  {
    title: {
      ar: "قائمة العميد للتميز الأكاديمي (Dean’s List Award)",
      en: "Dean’s List Award (2x Recipient)",
    },
    detail: {
      ar: "جامعة سيتي ماليزيا • فصلا مايو 2025 وسبتمبر 2025 في هندسة البرمجيات",
      en: "City University Malaysia • May 2025 & Sep 2025 Semesters",
    },
    date: { ar: "2025", en: "2025" },
  },
  {
    title: {
      ar: "المركز 16 من أصل 70 فريق — مسابقة Top Coders Malaysia",
      en: "16th Place out of 70 Teams — Top Coders Malaysia",
    },
    detail: {
      ar: "تحدي البرمجة بلغة Python • بتنظيم E-Box وجامعة سيتي",
      en: "Python Coding Challenge • E-Box & City University",
    },
    date: { ar: "يونيو 2026", en: "Jun 2026" },
  },
  {
    title: {
      ar: "مشاركة كمطور واجهات أمامية — هاكاثون درب 26",
      en: "Frontend & UI/UX Developer — Darb 26 Hackathon",
    },
    detail: {
      ar: "تنظيم اتحاد الطلبة اليمنيين بماليزيا (YSU Malaysia)",
      en: "Organized by YSU Malaysia",
    },
    date: { ar: "مايو 2026", en: "May 2026" },
  },
];

export const certificates = [
  {
    title: {
      ar: "شهادة CAPM لإدارة المشاريع (قيد الإكمال)",
      en: "CAPM (Certified Associate in Project Management) Course",
    },
    issuer: { ar: "PMI / قيد الدراسة", en: "In Progress" },
    date: { ar: "قيد الإكمال", en: "In Progress" },
    id: null as string | null,
    url: null as string | null,
  },
  {
    title: {
      ar: "مقدمة في علم البيانات",
      en: "Introduction to Data Science",
    },
    issuer: {
      ar: "أكاديمية طويق (منصة سطر)",
      en: "Tuwaiq Academy (Satr)",
    },
    date: { ar: "سبتمبر 2026", en: "Sep 2026" },
    id: null as string | null,
    url: "https://satr.tuwaiq.edu.sa",
  },
  {
    title: {
      ar: "أساسيات البرمجة بلغة Python",
      en: "Python Programming Fundamentals",
    },
    issuer: { ar: "E-Box (Top Coders Malaysia)", en: "E-Box" },
    date: { ar: "يونيو 2026", en: "Jun 2026" },
    id: "CODE/DSA/G8/CITY/063",
    url: null as string | null,
  },
  {
    title: {
      ar: "ورشة العمل المكثفة للعلامة التجارية الاستراتيجية",
      en: "Strategic Branding Workshop (8-Hour Intensive)",
    },
    issuer: { ar: "اتحاد الطلبة اليمنيين (YSU Malaysia)", en: "YSU Malaysia" },
    date: { ar: "مايو 2026", en: "May 2026" },
    id: null as string | null,
    url: null as string | null,
  },
  {
    title: {
      ar: "ورشة عمل الشركات الناشئة والعرض التقديمي",
      en: "Startup & Pitching Workshop",
    },
    issuer: { ar: "د. محمد أبوزيد", en: "Dr. Mohammed Abozeed" },
    date: { ar: "مايو 2026", en: "May 2026" },
    id: null as string | null,
    url: null as string | null,
  },
  {
    title: {
      ar: "تعلم GitHub",
      en: "Learning GitHub",
    },
    issuer: { ar: "LinkedIn Learning", en: "LinkedIn Learning" },
    date: { ar: "نوفمبر 2025", en: "Nov 2025" },
    id: null as string | null,
    url: "https://www.linkedin.com/learning/certificates/d0e42f25934b0739be097c4d853b74d3b5f5e9edefdaf52f826dee0d70b0fbeb/",
  },
  {
    title: {
      ar: "شهادة HCIA-AI V3.5 & V4.0 في الذكاء الاصطناعي",
      en: "HCIA-AI V3.5 & V4.0 Certification",
    },
    issuer: { ar: "أكاديمية هواوي (Huawei ICT Academy)", en: "Huawei ICT Academy" },
    date: { ar: "أبريل 2025", en: "Apr 2025" },
    id: "EBG20250919018855",
    url: "https://e.huawei.com/en/talent/cert/#/careerCert",
  },
];
