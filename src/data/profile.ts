export const profile = {
  name: "Eoin Mc Keever",
  role: "Software Engineer",
  location: "Ireland",
  github: "https://github.com/EoinMcKeever",
  linkedin: "https://www.linkedin.com/in/eoinmckeever/",
  cv: "/documents/eoin-mc-keever-cv.pdf",
} as const;

export const navigation = [
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export const capabilities = [
  {
    id: "software",
    name: "Software engineering",
    short: "Applications",
    tools: "Python · Java · APIs",
    body: "At EasyAccrue I built the backend for paid subscriptions. I verified Stripe webhooks before granting access and added a grace period for failed payments.",
    evidence: "Subscription systems",
    href: "/experience#easyaccrue",
  },
  {
    id: "data",
    name: "Data engineering",
    short: "Data",
    tools: "SQL · Spark · ETL",
    body: "At Morgan Stanley I used SQL to trace transaction data and wrote Java mapping logic to turn it into regulatory reports.",
    evidence: "Reporting systems",
    href: "/experience#morgan-stanley",
  },
  {
    id: "ai",
    name: "AI & machine learning",
    short: "AI / ML",
    tools: "Models · Evaluation",
    body: "During my MSc I compared four approaches to predicting heart disease. The key question was how often each model missed a positive case.",
    evidence: "Academic background",
    href: "/about#education",
  },
  {
    id: "infrastructure",
    name: "Cloud & DevOps",
    short: "Infrastructure",
    tools: "Docker · CI/CD · AWS",
    body: "I built a pipeline that tests an API inside its container, deploys it to a separate host and checks the revision running there.",
    evidence: "Read the case study",
    href: "/projects/git-push-cd-pipeline",
  },
] as const;

export const education = [
  {
    degree: "MSc in Data Analytics",
    institution: "National College of Ireland",
    area: "Machine learning, statistics and distributed data processing",
  },
  {
    degree: "BSc in Computer Science",
    institution: "Dublin City University",
    area: "Software development and computer systems",
  },
];
