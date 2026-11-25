import type { SiteContent } from "../types";

/**
 * Canonical content for the site.
 *
 * This serves three purposes:
 *  1. Renders immediately on first paint, so the page is never blank.
 *  2. Acts as the fallback if Sanity is unreachable or a collection is empty.
 *  3. Feeds `scripts/generate-seed.mjs`, which produces the Sanity import file.
 *
 * Once content lives in Sanity, Sanity wins on a per-collection basis.
 */
export const defaultContent: SiteContent = {
  settings: {
    name: "Matias Alanis",
    role: "semi-senior full-stack developer",
    brandMark: "ma",
    kicker:
      "// Semi-Senior Full-Stack Developer · React · React Native · MERN",
    defaultLens: "hm",
    isAvailable: true,
    availableLabel: "Available",
    availability: "open to semi-senior software engineering roles",
    unavailableLabel: "Not looking",
    unavailableDetail:
      "happy where I am, but glad to hear about exceptional roles",
    location: "Argentina · Río Cuarto · Remote",
    pullQuote:
      "Ship clear interfaces, reusable components, and code teammates can own.",
    keywordsLabel: "All technologies",
    keywords:
      "JavaScript · TypeScript · React · React Native · Redux · Node.js · Express · MongoDB · SQL · MySQL · MERN · Git · Figma · REST APIs · Agile · C · Java · Python · Haskell · LLM coding agents",
    footerStatus: "all systems operational",
    footerNote: "Matias Alanis · 2026",
    metaTitle: "Matias Alanis · Semi-Senior Full-Stack Developer",
    metaDescription:
      "Matias Alanis is a Semi-Senior Full-Stack Developer building web and mobile apps with React, React Native, TypeScript, and the MERN stack. Computer Sciences student at UNRC · Río Cuarto, Argentina.",
    resumeUrl:
      "https://cdn.sanity.io/files/rmbu3p1i/production/bcb97aea105cb4092cf7daf9b0bca7b3942bf3d6.pdf",
    resumeLabel: "Updated 2026",
  },

  heroes: [
    {
      lens: "recruiter",
      titleLead: "Everything you need, on one screen.",
      lede: "Semi-Senior Full-Stack Developer with professional experience shipping web and mobile apps in React, React Native, and TypeScript. Computer Sciences student at Universidad Nacional de Río Cuarto.",
      metrics: [
        { value: "Vortex", label: "semi-senior front-end", small: true },
        { value: "MERN", label: "full-stack focus", small: true },
        { value: "RN", label: "mobile apps", small: true },
        { value: "AR", label: "remote-ready", small: true },
      ],
      agenda: [
        { num: "01", question: "Who is this?", target: "snapshot" },
        { num: "02", question: "What have they shipped?", target: "shipped" },
        { num: "03", question: "What do they know?", target: "stack" },
        { num: "04", question: "Where have they worked?", target: "history" },
      ],
    },
    {
      lens: "hm",
      titleLead: "These are the questions I'd want answered.",
      titleHighlight: "Here are my answers.",
      lede: "I build production web and mobile interfaces with React and React Native, wire them to Node/Express APIs and MongoDB, and keep the UI maintainable through reusable components and clear state management.",
      metrics: [
        { value: "RN", label: "React Native apps", small: true },
        { value: "TS", label: "typed frontends", small: true },
        { value: "MERN", label: "full-stack delivery", small: true },
        { value: "Agile", label: "team delivery", small: true },
      ],
      agenda: [
        { num: "01", question: "What have you owned?", target: "owned" },
        {
          num: "02",
          question: "What changed because you were there?",
          target: "changed",
        },
        { num: "03", question: "How do you lead?", target: "lead" },
        {
          num: "04",
          question: "Can you ship for a real customer?",
          target: "customer",
        },
      ],
    },
    {
      lens: "engineer",
      titleLead: "Constraints first.",
      titleHighlight: "Then what I did about them",
      titleTail: ".",
      lede: "Reusable UI in React and React Native, Redux for predictable state, Express REST APIs, and MongoDB/SQL where the data model demands it — shipped in Agile teams with Figma as the design source of truth.",
      metrics: [
        { value: "React", label: "component systems", small: true },
        { value: "Redux", label: "app state", small: true },
        { value: "Node", label: "REST APIs", small: true },
        { value: "Mongo", label: "document data", small: true },
      ],
      agenda: [
        {
          num: "01",
          question: "What's the hardest thing you've built?",
          target: "owned",
        },
        {
          num: "02",
          question: "What do you build unsupervised?",
          target: "customer",
        },
        { num: "03", question: "What can I actually read?", target: "code" },
        { num: "04", question: "What do you actually use?", target: "stack" },
      ],
    },
  ],

  sections: [
    {
      key: "snapshot",
      lenses: {
        recruiter: { order: 2, num: "01", question: "Who is this?" },
      },
    },
    {
      key: "shipped",
      lenses: {
        recruiter: { order: 3, num: "02", question: "What have they shipped?" },
      },
    },
    {
      key: "owned",
      lenses: {
        hm: {
          order: 2,
          num: "01",
          question: "What have you owned?",
          answer:
            "Frontend and mobile surfaces at Vortex — reusable components, Redux state, and the handoff into MERN backends.",
        },
        engineer: {
          order: 2,
          num: "01",
          question: "What's the hardest thing you've built?",
          answer:
            "Cross-platform React Native UI that stays consistent with the web stack while sharing patterns, not brittle copy-paste.",
        },
      },
    },
    {
      key: "changed",
      lenses: {
        hm: {
          order: 3,
          num: "02",
          question: "What changed because you were there?",
          answer: "More reusable UI, clearer state, fewer one-off screens.",
        },
      },
    },
    {
      key: "lead",
      lenses: {
        hm: { order: 4, num: "03", question: "How do you lead?" },
      },
    },
    {
      key: "customer",
      lenses: {
        hm: {
          order: 5,
          num: "04",
          question: "Can you ship for a real customer?",
          answer:
            "Yes — production features at Vortex for real users, plus academic and personal projects you can inspect on GitHub.",
        },
        engineer: {
          order: 3,
          num: "02",
          question: "What do you build unsupervised?",
          answer:
            "Course and side projects end to end: data models, Express APIs, and the UI that consumes them.",
        },
      },
    },
    {
      key: "code",
      lenses: {
        engineer: {
          order: 4,
          num: "03",
          question: "What can I actually read?",
          answer:
            "Vortex work is private. Public repos and certifications live on GitHub.",
        },
      },
    },
    {
      key: "stack",
      lenses: {
        recruiter: {
          order: 4,
          num: "03",
          question: "What do they know?",
          answer: "Full keyword list first, then grouped by real depth.",
        },
        hm: {
          order: 6,
          num: "05",
          question: "What do you bring?",
          answer:
            "Grouped by how often I reach for it. No percentages, because they don't mean anything.",
        },
        engineer: {
          order: 5,
          num: "04",
          question: "What do you actually use?",
          answer:
            "Grouped by how often I reach for it. No percentages, because they don't mean anything.",
        },
      },
    },
    {
      key: "history",
      lenses: {
        recruiter: { order: 5, num: "04", question: "Where have they worked?" },
        hm: { order: 7, num: "06", question: "Where have you been?" },
        engineer: { order: 6, num: "05", question: "Where have you been?" },
      },
    },
    {
      key: "contact",
      lenses: {
        recruiter: {
          order: 6,
          num: "05",
          question: "What's next?",
          answer: "Email is fastest. I reply within 24 hours.",
        },
        hm: {
          order: 8,
          num: "07",
          question: "What's next?",
          answer: "Happy to walk through any of the above in detail.",
        },
        engineer: {
          order: 7,
          num: "06",
          question: "What's next?",
          answer:
            "Ask me about React Native + Redux patterns, or how I structure a MERN feature end to end.",
        },
      },
    },
  ],

  caseStudies: [
    {
      id: "vortex-frontend-mobile",
      slug: "vortex-frontend-mobile",
      title: "Vortex — Frontend & Mobile Delivery",
      lede: "Semi-senior front-end work on production web and React Native surfaces: reusable UI, Redux state, and TypeScript throughout.",
      tagHm: "production · Vortex",
      tagEngineer: "React Native + Redux",
      hmDetails: [
        {
          label: "problem",
          body: "Product surfaces needed consistent UI across web and mobile while the team moved fast in Agile sprints.",
        },
        {
          label: "what i owned",
          body: "Built and maintained **reusable UI components**, wired application state with **Redux**, and delivered features in **JavaScript/TypeScript** against visual libraries and Figma specs.",
        },
      ],
      engineerDetails: [
        {
          label: "constraint",
          body: "Shared product behaviour across React and React Native without freezing velocity or inventing a second design system.",
        },
        {
          label: "approach",
          body: "Component-first UI, Redux for predictable state, typed interfaces where it mattered, and tight collaboration with design via Figma.",
        },
      ],
      chips: ["React", "React Native", "TypeScript", "Redux", "Figma", "Agile"],
      links: [],
      internalLabel: "internal · Vortex",
      featured: true,
      section: "owned",
      order: 1,
    },
    {
      id: "mern-fullstack-features",
      slug: "mern-fullstack-features",
      title: "MERN Full-Stack Feature Work",
      lede: "End-to-end features across MongoDB, Express, React, and Node — scalable structure, maintainable APIs, and UI that consumes them cleanly.",
      tagHm: "full-stack ownership",
      tagEngineer: "MERN + REST",
      hmDetails: [
        {
          label: "problem",
          body: "Features needed more than a pretty screen: data models, API contracts, and a frontend that stayed maintainable as the product grew.",
        },
        {
          label: "what i owned",
          body: "Contributed across the **MERN stack** — REST endpoints on Express/Node, MongoDB data, and React clients that stayed aligned with the API.",
        },
      ],
      engineerDetails: [
        {
          label: "constraint",
          body: "Keep frontend and backend contracts honest so UI work does not silently diverge from the API.",
        },
        {
          label: "approach",
          body: "REST-first features, document/SQL data where appropriate, and component boundaries that mirror domain concepts instead of page mockups alone.",
        },
      ],
      chips: ["MongoDB", "Express", "React", "Node.js", "REST", "SQL"],
      links: [],
      internalLabel: "internal · Vortex",
      featured: false,
      section: "owned",
      order: 2,
    },
    {
      id: "codo-a-codo-db",
      slug: "codo-a-codo-db",
      title: "Codo a Codo — Java Backend DB Project",
      lede: "Course deliverable for Programa Codo a Codo 2024: a practical database-backed backend exercise published on GitHub.",
      tagHm: "academic · public",
      tagEngineer: "Java backend · 2024",
      hmDetails: [
        {
          label: "problem",
          body: "Need a concrete backend/database deliverable that demonstrates course competencies beyond frontend UI work.",
        },
        {
          label: "result",
          body: "Shipped the **TP-Base_Datos** repository as the graded practical for the Java back-end track — inspectable on GitHub.",
        },
      ],
      engineerDetails: [
        {
          label: "design",
          body: "Structured as a course practical focused on persistence and back-end fundamentals rather than a marketing site.",
        },
        {
          label: "delivery",
          body: "Public repo for review: github.com/Matias-Alanis/TP-Base_Datos.",
        },
      ],
      chips: ["Java", "SQL", "Backend"],
      links: [
        {
          label: "code ↗",
          url: "https://github.com/Matias-Alanis/TP-Base_Datos",
        },
      ],
      featured: true,
      section: "customer",
      order: 1,
    },
  ],

  deltas: [
    {
      label: "UI reuse",
      before: "one-off screens",
      after: "shared component patterns",
      order: 1,
    },
    {
      label: "Application state",
      before: "ad-hoc props",
      after: "Redux-managed flows",
      order: 2,
    },
    {
      label: "Delivery cadence",
      before: "unstructured handoffs",
      after: "Agile sprint delivery",
      order: 3,
    },
    {
      label: "Stakeholder communication",
      before: "code-only explanations",
      after: "clear bilingual walkthroughs",
      order: 4,
    },
  ],

  leadership: [
    {
      title: "Collaborative delivery",
      body: "Worked inside **Agile** teams at Vortex — planning, shipping, and iterating on production frontends with designers and other engineers.",
      order: 1,
    },
    {
      title: "Teaching → clarity",
      body: "Years as an **ESL teacher** trained how I explain tradeoffs: structured lessons, active listening, and making complex topics reachable for non-experts.",
      order: 2,
    },
    {
      title: "Raising maintainability",
      body: "Pushed for **reusable components** and predictable Redux state so the next engineer is not stuck reverse-engineering a screen.",
      order: 3,
    },
    {
      title: "Continuous learning",
      body: "Computer Sciences at **UNRC** plus Vortex Akademi — foundations in algorithms and systems, then industry-focused MERN and soft skills.",
      order: 4,
    },
  ],

  stack: [
    {
      name: "daily",
      pip: "ok",
      strong: true,
      items: [
        "TypeScript",
        "JavaScript",
        "React",
        "React Native",
        "Redux",
        "Git",
      ],
      order: 1,
    },
    {
      name: "strong",
      pip: "warn",
      items: ["Node.js", "Express", "MongoDB", "SQL", "MySQL", "Figma"],
      order: 2,
    },
    {
      name: "familiar",
      pip: "idle",
      quiet: true,
      items: ["Java", "Python", "C", "Haskell", "LLM coding agents"],
      subName: "practice",
      subItems: [
        "component architecture",
        "MERN stack",
        "mobile development",
        "REST API design",
        "Agile delivery",
        "requirements analysis",
      ],
      order: 3,
    },
  ],

  history: [
    {
      role: "Semi-Senior Front-End Developer",
      detail: "Vortex · Oct 2024 – Oct 2026",
      order: 1,
    },
    {
      role: "Freelance English Teacher (ESL)",
      detail: "Río Cuarto · Feb 2021 – Jun 2024",
      order: 2,
    },
  ],

  credentials: [
    {
      title: "Computer Sciences",
      detail: "Universidad Nacional de Río Cuarto · 2022 – present",
      order: 1,
    },
    {
      title: "Vortex Akademi — Full-Stack MERN",
      detail: "Vortex · Jun – Sep 2024",
      order: 2,
    },
    {
      title: "English Teacher programme",
      detail: "UNRC · 2012 – 2015 / 2017 – 2021",
      order: 3,
    },
    {
      title: "English C2 Proficiency",
      detail: "advanced",
      order: 4,
    },
  ],

  repos: [
    {
      name: "Certifications",
      description:
        "Public collection of certifications and titles as I earn them.",
      codeUrl: "https://github.com/Matias-Alanis/Certifications",
      order: 1,
    },
    {
      name: "TP-Base_Datos",
      description:
        "Codo a Codo 2024 Java back-end practical — database-focused course deliverable.",
      codeUrl: "https://github.com/Matias-Alanis/TP-Base_Datos",
      order: 2,
    },
    {
      name: "Matias-Alanis.github.io",
      description: "Personal GitHub Pages site.",
      codeUrl: "https://github.com/Matias-Alanis/Matias-Alanis.github.io",
      liveUrl: "https://matias-alanis.github.io/",
      liveLabel: "live ↗",
      order: 3,
    },
  ],

  shipped: [
    {
      name: "Vortex product UI & mobile",
      description:
        "Production React / React Native features, reusable components, and Redux state for real users.",
      badge: "Vortex",
      order: 1,
    },
    {
      name: "MERN feature delivery",
      description:
        "Full-stack work across MongoDB, Express, React, and Node with maintainable API/UI contracts.",
      badge: "Vortex",
      order: 2,
    },
    {
      name: "TP-Base_Datos",
      description:
        "Codo a Codo 2024 Java back-end / database practical, published for review.",
      codeUrl: "https://github.com/Matias-Alanis/TP-Base_Datos",
      order: 3,
    },
    {
      name: "Certifications archive",
      description: "Living GitHub repo of certifications and credentials.",
      codeUrl: "https://github.com/Matias-Alanis/Certifications",
      order: 4,
    },
  ],

  snapshot: [
    {
      label: "Current title",
      value:
        "Semi-Senior Full-Stack Developer · Computer Sciences student (UNRC)",
      order: 1,
    },
    {
      label: "Recent role",
      value: "Semi-Senior Front-End Developer, Vortex (Oct 2024 – Oct 2026)",
      order: 2,
    },
    {
      label: "Focus",
      value: "React, React Native, TypeScript, MERN, reusable UI",
      highlight: true,
      order: 3,
    },
    {
      label: "Location",
      value: "Río Cuarto, Córdoba, Argentina · open to remote",
      order: 4,
    },
    {
      label: "Core skills",
      value:
        "JavaScript, TypeScript, React, React Native, Redux, Node.js, Express, MongoDB, SQL, MySQL, Git, Figma, Agile",
      order: 5,
    },
    {
      label: "Looking for",
      value: "Semi-senior software engineering roles (web / mobile / full-stack)",
      order: 6,
    },
    {
      label: "Education",
      value: "Computer Sciences, Universidad Nacional de Río Cuarto",
      order: 7,
    },
    {
      label: "Résumé",
      value: "Download PDF ↓",
      href: "#s-contact",
      isResume: true,
      order: 8,
    },
  ],

  endpoints: [
    {
      method: "GET",
      path: "/resume.pdf",
      value: "Updated 2026",
      url: "",
      arrow: "↓",
      primary: true,
      order: 1,
    },
    {
      method: "GET",
      path: "/email",
      value: "matias.alanis.job@gmail.com",
      url: "mailto:matias.alanis.job@gmail.com",
      arrow: "↗",
      order: 2,
    },
    {
      method: "GET",
      path: "/linkedin",
      value: "linkedin.com/in/matiasalanis",
      url: "https://www.linkedin.com/in/matiasalanis/",
      arrow: "↗",
      order: 3,
    },
    {
      method: "GET",
      path: "/github",
      value: "github.com/Matias-Alanis",
      url: "https://github.com/Matias-Alanis",
      arrow: "↗",
      order: 4,
    },
  ],
};
