export const profile = {
  name: "Md. Ashraful Alam",
  shortName: "Ashraful Alam",
  role: "UI/UX Designer",
  location: "Dhaka, Bangladesh",
  tagline:
    "I design e-commerce and brand landing pages that turn visitors into customers — clear, consistent, and easy to use.",
  availability: "Open to freelance projects",
  links: {
    linkedin: "https://www.linkedin.com/in/md-ashraful-alam-2b9385329",
    upwork: "https://www.upwork.com/freelancers/~01713dc951e7e4549d",
    github: "https://github.com/ashraful-alam-uiux",
  },
};

export const stats = [
  { value: "2024", label: "Designing since" },
  { value: "03", label: "Roles — agency, e-commerce, freelance" },
  { value: "04", label: "Project types, web to mobile" },
  { value: "02", label: "Languages — Bangla & English" },
];

export type Project = {
  index: string;
  title: string;
  category: string;
  year: string;
  tools: string[];
  problem: string;
  process: string;
  outcome: string;
  variant: "landing" | "commerce" | "mobile" | "auth";
  accent: string;
  designFile?: string;
};

export const projects: Project[] = [
  {
    index: "01",
    title: "Speak Like a CEO",
    category: "Brand Landing Page",
    year: "2026",
    tools: ["Adobe XD", "Landing Page UI", "Visual Design"],
    problem:
      "A business-English coaching brand needed one page that explains the program and moves busy professionals to enroll — without clutter.",
    process:
      "Bold dark hero with a single call to action, then a 3-step journey, benefits, testimonials, pricing, FAQ, about, and contact — one story, top to bottom.",
    outcome:
      "A complete conversion-focused landing page where the offer, the proof, and the enroll button are impossible to miss. The preview automatically cycles through every section of the design.",
    variant: "landing",
    accent: "#c8f31d",
    designFile: "speak-like-a-ceo.jpg?v=hd2",
  },
  {
    index: "02",
    title: "E-commerce Interfaces",
    category: "Web & Mobile Commerce",
    year: "2024 — 2025",
    tools: ["Figma", "User Flows", "Prototyping"],
    problem:
      "Online shoppers drop off when browsing, product details, and checkout feel complicated.",
    process:
      "Led design from concept to launch at Nearbuyshopping.com — wireframes, user flows, visual design, and prototypes for new features.",
    outcome:
      "Product-focused screens with simple browsing and responsive layouts for desktop, tablet, and mobile.",
    variant: "commerce",
    accent: "#7dd3fc",
  },
  {
    index: "03",
    title: "Mobile App Screens",
    category: "Mobile App UI/UX",
    year: "2025 — Now",
    tools: ["Figma", "Adobe XD", "User Research"],
    problem:
      "App users expect to understand a screen in seconds, with one obvious next step.",
    process:
      "User research and competitor analysis first, then wireframes, visual design, and high-fidelity prototypes at a healthcare marketing agency.",
    outcome:
      "Intuitive navigation and user-friendly layouts, tested as interactive prototypes before build.",
    variant: "mobile",
    accent: "#f0abfc",
  },
  {
    index: "04",
    title: "Sign In / Sign Up UI",
    category: "Authentication Flow",
    year: "2026",
    tools: ["Adobe XD", "Visual Design"],
    problem:
      "Authentication is the first impression — and the easiest place to lose a new user.",
    process:
      "A dark-theme auth flow with purple gradients and wave dividers, designed as a complete sign-in and sign-up journey.",
    outcome:
      "A focused, friendly entry point that keeps the form short and the next step obvious. Hover the preview to see both screens.",
    variant: "auth",
    accent: "#a78bfa",
    designFile: "sign-in-sign-up.jpg?v=hd2",
  },
];

export const services = [
  {
    index: "01",
    title: "Landing Page Design",
    description:
      "Brand and campaign pages built around one goal — clear hierarchy, proof, and a call to action that converts.",
    tags: ["Hero design", "CRO layout", "Responsive"],
  },
  {
    index: "02",
    title: "E-commerce UI/UX",
    description:
      "Product browsing, detail, and checkout flows that feel simple on every screen size.",
    tags: ["Product pages", "Checkout flow", "Mobile-first"],
  },
  {
    index: "03",
    title: "Mobile App Design",
    description:
      "iOS and Android screens with intuitive navigation, from first wireframe to high-fidelity prototype.",
    tags: ["App screens", "User flows", "Prototyping"],
  },
  {
    index: "04",
    title: "UX Research & Wireframing",
    description:
      "Basic user research, competitor analysis, and wireframes that de-risk the visual design that follows.",
    tags: ["User research", "Competitor analysis", "Wireframes"],
  },
];

export const process = [
  {
    step: "01",
    title: "Research",
    description:
      "Understand the user and the business goal. Competitor analysis shows what already works — and where to stand out.",
  },
  {
    step: "02",
    title: "Wireframe",
    description:
      "User flows and low-fidelity wireframes map every screen and decision before a single color is chosen.",
  },
  {
    step: "03",
    title: "Visual Design",
    description:
      "Typography, color systems, and visual hierarchy turn structure into a brand people trust.",
  },
  {
    step: "04",
    title: "Prototype",
    description:
      "Interactive prototypes demonstrate the full journey, so feedback happens before development, not after.",
  },
];

export const experience = [
  {
    role: "UX/UI Designer",
    company: "Splice Marketing",
    period: "Jan 2025 — Present",
    note: "Healthcare marketing agency. Web and mobile app design, user research, wireframes, visual design, and high-fidelity prototypes.",
    current: true,
  },
  {
    role: "Freelance UI/UX Designer",
    company: "Upwork",
    period: "Jan 2024 — Present",
    note: "Freelance e-commerce and brand landing pages, websites, and mobile apps — research to interactive prototype in Figma and Adobe XD.",
    current: true,
  },
  {
    role: "UX/UI Designer",
    company: "Nearbuyshopping.com",
    period: "Jan 2024 — Dec 2025",
    note: "Led web and mobile app design from concept to launch, with a focus on e-commerce interfaces.",
    current: false,
  },
];

export const skillGroups = [
  {
    title: "Design Tools",
    skills: ["Figma", "Adobe XD", "Adobe Photoshop", "Adobe Illustrator"],
  },
  {
    title: "Core UI/UX",
    skills: [
      "Wireframing",
      "Prototyping",
      "User Flows",
      "User Research",
      "Competitor Analysis",
      "Responsive Design",
    ],
  },
  {
    title: "Craft",
    skills: [
      "Visual Hierarchy",
      "Typography",
      "Color Systems",
      "Problem Solving",
      "Communication",
      "Teamwork",
    ],
  },
];
