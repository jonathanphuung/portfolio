export type ProjectImage = { src: string; alt: string; caption: string };

export type Project = {
  slug: string;
  title: string;
  kind: string;
  date: string;
  summary: string;
  result: string;
  highlights: string[];
  stack: string[];
  images: ProjectImage[];
  links: { label: string; href: string }[];
};

export const PROFILE = {
  name: "Jonathan Phung",
  role: "Software engineer",
  location: "San Francisco Bay Area",
  school: "San Francisco State University",
  degree: "B.S. Computer Science",
  graduation: "May 2027",
  seeking: "Software engineering internships",
  intro:
    "I build backend systems and full-stack products. Right now I'm the sole engineer on Dementia Aide, where I built the safety layer for an AI caregiver assistant.",
  email: "jonathanphuung@gmail.com",
  github: "https://github.com/jonathanphuung",
  linkedin: "https://www.linkedin.com/in/jonathanphuung",
  resume: "/Resume.pdf",
};

export const FEATURED_PROJECTS: Project[] = [
  {
    slug: "fulfillflow",
    title: "FulfillFlow",
    kind: "Backend project",
    date: "Jun 2026",
    summary: "A warehouse order fulfillment API that reserves inventory safely and turns orders into asynchronous picking work.",
    result: "No overselling under concurrent orders, and committed order events survive service failures.",
    highlights: [
      "Prevented overselling and duplicate reservations with PostgreSQL transactions, row-level locks, and idempotency keys.",
      "Made async processing reliable with a transactional outbox, RabbitMQ retries, and dead-letter queues.",
      "Added JWT role-based auth, Redis caching, OpenAPI docs, and end-to-end tests against real services in GitHub Actions.",
    ],
    stack: ["Java 21", "Spring Boot", "PostgreSQL", "RabbitMQ", "Redis", "Docker"],
    images: [
      { src: "/fulfillflow-swagger.png", alt: "FulfillFlow Swagger API documentation showing seven controller groups", caption: "OpenAPI documentation" },
      { src: "/fulfillflow-tasks.png", alt: "FulfillFlow API response showing three asynchronous fulfillment tasks", caption: "Async fulfillment tasks" },
      { src: "/fulfillflow-rabbitmq.png", alt: "RabbitMQ dashboard showing FulfillFlow processing and dead-letter queues", caption: "RabbitMQ queues" },
      { src: "/fulfillflow-products.png", alt: "FulfillFlow product API response with seeded warehouse inventory", caption: "Product inventory" },
    ],
    links: [{ label: "Source code", href: "https://github.com/jonathanphuung/fulfillflow" }],
  },
  {
    slug: "dementia-aide",
    title: "Dementia Aide",
    kind: "Internship · sole engineer",
    date: "Sep 2025 – now",
    summary: "An AI caregiver assistant and product catalog. Caregivers describe what's happening and get sourced, safety-checked guidance.",
    result: "Every question is screened for emergencies before retrieval, and the assistant declines instead of guessing.",
    highlights: [
      "Built emergency detection across 9 categories, with a Claude classifier for ambiguous wording that escalates by default.",
      "Built an evaluation framework with deterministic checks, an LLM judge, and blind human review with agreement metrics.",
      "Shipped the full-stack Next.js platform from Figma prototypes, with Shopify Storefront GraphQL and Stripe checkout.",
    ],
    stack: ["Python", "FastAPI", "Claude API", "Next.js", "TypeScript", "Shopify", "Stripe"],
    images: [
      { src: "/caregiver-site-1.png", alt: "Dementia Aide home screen with the caregiver question search", caption: "Caregiver question search" },
      { src: "/caregiver-site-2.png", alt: "Dementia Aide guidance for a caregiver whose loved one is refusing to eat", caption: "Guidance for a care scenario" },
      { src: "/caregiver-site-3.png", alt: "Dementia Aide recommended products for eating difficulties", caption: "Recommended products" },
    ],
    links: [
      { label: "Live site", href: "https://dementia-aide.vercel.app/" },
      { label: "Source code", href: "https://github.com/jonathanphuung/DementiaAide" },
    ],
  },
  {
    slug: "application-tracker",
    title: "Application Tracker",
    kind: "Full-stack project",
    date: "2025",
    summary: "Job seekers upload a resume, paste a job post, and get a fit score while tracking every application.",
    result: "Shows which skills a resume is missing for a specific role, and keeps the whole search in one place.",
    highlights: [
      "Built a PDF upload route that validates the file, extracts resume text, and explains why a file can't be read.",
      "Scored resumes against job posts with matched skills, missing skills, and specific fixes.",
      "Saved signed-out data in the browser and migrated it to Supabase on Google sign-in, protected by row-level security.",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    images: [
      { src: "/ApplicationTracker1.png", alt: "Application tracker dashboard with job cards and progress metrics", caption: "Tracker dashboard" },
      { src: "/ApplicationTracker2.png", alt: "Application pipeline table with company, role, status, and notes columns", caption: "Application pipeline" },
    ],
    links: [
      { label: "Live site", href: "https://applicationtrackerforeveryone.vercel.app/" },
      { label: "Source code", href: "https://github.com/jonathanphuung/InternshipTracker" },
    ],
  },
];

export const OTHER_PROJECTS: Pick<Project, "title" | "date" | "summary" | "stack" | "links">[] = [
  {
    title: "Internship Radar",
    date: "Aug 2026",
    summary:
      "A dependency-free Node.js tool that pulls internship postings from Greenhouse, Lever, and Ashby public APIs, ranks them by fit, and posts new ones to Discord on a daily GitHub Actions schedule.",
    stack: ["Node.js", "GitHub Actions", "Discord API"],
    links: [{ label: "Source code", href: "https://github.com/jonathanphuung/internship-radar" }],
  },
  {
    title: "Sleep Research Survey",
    date: "2025",
    summary:
      "A survey app for collecting student sleep data, with Zod validation before anything reaches the database and identity fields kept apart from answers.",
    stack: ["Next.js", "Supabase", "Zod"],
    links: [],
  },
];

export const EXPERIENCE = [
  {
    period: "Sep 2025 – now",
    role: "Software Engineering Intern",
    organization: "Dementia Aide",
    place: "Cupertino, CA",
    description:
      "Sole engineer on an AI caregiver assistant: safety layer, retrieval confidence and abstention, evaluation framework, and the production Next.js platform.",
  },
  {
    period: "Dec 2022 – now",
    role: "Fulfillment Expert Team Captain",
    organization: "Target",
    place: "Colma, CA",
    description:
      "Lead a team of 15–18 people each shift and coordinate priorities across 3 departments, part-time alongside school and the internship.",
  },
  {
    period: "Expected May 2027",
    role: "B.S. Computer Science",
    organization: "San Francisco State University",
    place: "San Francisco, CA",
    description:
      "Dean's List in Fall 2024, Spring 2025, and Fall 2025. Coursework in data structures, algorithms, operating systems, and databases.",
  },
];

export const SKILLS = [
  { group: "Languages", items: ["Java", "Python", "TypeScript", "JavaScript", "HTML/CSS"] },
  { group: "Frameworks", items: ["Spring Boot", "Next.js", "React", "Node.js", "FastAPI", "Tailwind CSS"] },
  { group: "Data & infra", items: ["PostgreSQL", "Redis", "RabbitMQ", "Supabase", "Docker", "GitHub Actions", "Vercel"] },
];
