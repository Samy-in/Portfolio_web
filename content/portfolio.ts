/**
 * Every fact on the site lives here. Layout and motion never hold content.
 *
 * Resume-backed entries are marked `verified: true`. Anything marked
 * `verified: false` is a PLACEHOLDER written from the project brief and must
 * be confirmed or rewritten before the site goes public. Do not add a claim
 * this file cannot back.
 */

export type Status = "live" | "shipped" | "research";

export type Project = {
  /** URL slug: /work/<slug> */
  slug: string;
  /** Display index, e.g. "01". */
  index: string;
  name: string;
  year: string;
  status: Status;
  /** One plain sentence a non-specialist understands. */
  plain: string;
  /** The headline number for the card. */
  metric: { value: string; label: string };
  stack: string[];
  /** Case study: problem -> role -> architecture -> outcome. */
  study: {
    problem: string;
    role: string;
    architecture: string[];
    outcome: string[];
  };
  /**
   * Drop a file in /public/media and name it here. Until then the card and
   * case study render a labelled placeholder frame.
   */
  media?: string;
  links?: { label: string; href: string }[];
  /** False = contains placeholder copy awaiting Samyak's confirmation. */
  verified: boolean;
};

export const person = {
  firstName: "Samyak",
  lastName: "Dandge",
  role: "Software Development Engineer",
  city: "Mumbai, India",
  /** Hero line. Under 12 words by design. */
  positioning: "I build systems that watch themselves.",
  summary:
    "B.Tech student in Mumbai building real-time backend systems and the models that watch them: healthcare pipelines, DevOps observability, multi-agent LLMs and quantum anomaly detection.",
  availability: "Open to 2027 new-grad and internship roles",
  /** Confirmed by Samyak as the public contact address. */
  email: "samyakdandge56@gmail.com",
  portrait: "/media/samyak-portrait.jpg",
  links: [
    { label: "GitHub", href: "https://github.com/Samy-in", verified: true },
    /** UNVERIFIED: confirm the exact LinkedIn vanity path. */
    { label: "LinkedIn", href: "https://linkedin.com/in/samyak", verified: false },
    /** UNVERIFIED: add /public/samyak-dandge-resume.pdf, then this resolves. */
    { label: "Resume", href: "/samyak-dandge-resume.pdf", verified: false },
  ],
};

/**
 * Only the links that actually resolve. An unverified entry is a visitor
 * facing bug, not a draft note: the resume link 404s and Next.js prefetches
 * it on every page, and the LinkedIn path points at a profile nobody has
 * confirmed. Flip `verified` to true once the file exists and the handle is
 * checked, and the link appears everywhere on its own.
 */
export const publicLinks = person.links.filter((link) => link.verified);

export const experience = {
  company: "Periscope Technologies",
  title: "Software Development Intern",
  period: "Feb 2026 - Present",
  product: "Vivotal",
};

export const education = {
  institution: "Shah & Anchor Kutchhi Engineering College",
  degree: "B.Tech, Electronics and Computer Science",
  city: "Mumbai, India",
  period: "Aug 2023 - Present",
};

/**
 * The three-step story told on scroll. Mirrors how the work actually runs:
 * instrument, infer, act.
 */
export const steps: { index: string; title: string; body: string }[] = [
  {
    index: "01",
    title: "Instrument everything.",
    body: "Event-driven pipelines and real-time telemetry, so the system reports its own state before anyone has to ask it.",
  },
  {
    index: "02",
    title: "Let the model watch.",
    body: "Unsupervised ensembles and multi-agent reasoning read that stream and surface the anomaly a dashboard would bury.",
  },
  {
    index: "03",
    title: "Close the loop.",
    body: "Alerts, explanations and remediation paths, delivered sub-second, so the finding reaches a human while it still matters.",
  },
];

export const projects: Project[] = [
  {
    slug: "vivotal",
    index: "01",
    name: "Vivotal",
    year: "2026",
    status: "live",
    plain:
      "A cloud healthcare platform connecting mobile apps to hospital IoT devices, with an on-device wake-word voice agent.",
    metric: { value: "-35%", label: "API latency" },
    stack: ["FastAPI", "NestJS", "React Native", "Event-driven messaging", "RBAC"],
    study: {
      problem:
        "Hospital monitoring data was arriving through a transactional path that was never designed for reporting, so clinicians waited on queries while the write path slowed under its own analytics load.",
      role: "Software Development Intern at Periscope Technologies, working on backend services and the data layer.",
      architecture: [
        "Backend services for a cloud healthcare platform connecting mobile apps and IoT devices, with request handling and data access reworked to cut API response times by about 35%.",
        "Real-time data pipelines using event-driven messaging between services, raising processing throughput by 40% and cutting message latency by 35%.",
        "Authentication and role-based authorization across patient, caregiver and doctor roles, reducing access-related issues by 40%.",
        "A dedicated analytics data layer separated from the transactional database, offloading reporting queries and cutting transactional database load by about 60%.",
      ],
      outcome: [
        "API response times down roughly 35%.",
        "Throughput up 40%, message latency down 35%.",
        "Transactional database load down about 60%.",
      ],
    },
    verified: true,
  },
  {
    slug: "weltrix",
    index: "02",
    name: "Weltrix AI",
    year: "2025",
    status: "shipped",
    plain:
      "An observability platform that watches a running system and flags the anomaly before a human sees it.",
    metric: { value: "2s", label: "Metric resolution" },
    stack: [
      "FastAPI",
      "React 19",
      "Prometheus",
      "Grafana",
      "Docker",
      "WebSockets",
      "scikit-learn",
    ],
    study: {
      problem:
        "Infrastructure dashboards show you what already happened. The signal that matters, a drift just starting, is the one a threshold alert is worst at catching.",
      role: "Architect and sole engineer.",
      architecture: [
        "Real-time observability platform on FastAPI, Prometheus and WebSockets, monitoring live telemetry at 2-second metric resolution with sub-second alert delivery.",
        "A three-model unsupervised anomaly ensemble (Isolation Forest, Adaptive Z-Score, Spike Detection) in scikit-learn, with composite risk scoring across CPU, memory and latency.",
        "A React 19 dashboard streaming metrics, forecasts and alerts over asynchronous WebSocket pipelines driven by Python asyncio and Vite.",
        "Four containerized microservices (API, ML scraper, Prometheus, Grafana) on Docker Compose for zero-config deployment.",
      ],
      outcome: [
        "2-second metric resolution, sub-second alerts.",
        "Three detection models scored into one composite risk signal.",
        "Zero-config deploy across four services.",
      ],
    },
    verified: true,
  },
  {
    slug: "negotiara",
    index: "03",
    name: "Negotiara AI",
    year: "2025",
    status: "shipped",
    plain:
      "Four LLM agents that negotiate freight rates on their own and show their reasoning as they go.",
    metric: { value: "4", label: "Agent graph" },
    stack: ["LangGraph", "FastAPI", "Redis", "PostgreSQL", "FAISS", "Socket.io"],
    study: {
      problem:
        "Freight rate negotiation is repetitive, high-volume and judgement-heavy. Automating it is easy; automating it so a human can audit why each concession was made is the hard part.",
      role: "Main architect.",
      architecture: [
        "A multi-agent reasoning architecture in LangGraph supporting dynamic concession planning and BATNA-aware decision-making.",
        "A RAG knowledge layer on FAISS embeddings, feeding historical contracts, pricing benchmarks and past outcomes into agent reasoning.",
        "Asynchronous microservices on FastAPI, Redis and PostgreSQL for real-time orchestration of concurrent negotiation sessions.",
        "Streaming event pipelines over Socket.io and Redis Pub/Sub, visualising each negotiation step and its stated reasoning.",
      ],
      outcome: [
        "Agents negotiate autonomously with an auditable reasoning trail.",
        "Concurrent sessions orchestrated in real time.",
      ],
    },
    verified: true,
  },
  {
    slug: "terraq",
    index: "04",
    name: "Terraq",
    year: "2025",
    status: "research",
    plain:
      "A hybrid quantum-classical pipeline that detects lithium and vanadium signatures from satellite geospatial data.",
    metric: { value: "6", label: "Qubits" },
    stack: [
      "PennyLane",
      "PyTorch",
      "Quantum ML",
      "Quantum SVM",
      "Variational Quantum Classifiers",
    ],
    study: {
      problem:
        "Mineral prospecting from satellite spectra is a needle-in-haystack classification problem with almost no labels, which is exactly where classical supervised baselines run out of road.",
      role: "Researcher and implementer. Built for Avishkar.",
      architecture: [
        "A hybrid quantum-classical ML pipeline for geospatial prospecting, with quantum advantage over classical baselines validated statistically via McNemar's test.",
        "A 6-qubit Quantum Autoencoder with a hardware-efficient ansatz in PennyLane, using data re-uploading to compress principal components into a high-dimensional Hilbert space.",
        "An unsupervised Quantum Anomaly Autoencoder on a trash-qubit register layout, scoring reconstruction fidelity for label-free geological anomaly detection.",
        "Seven hybrid models benchmarked, including ZZFeatureMap quantum SVMs and variational quantum classifiers, validated against USGS spectral indices.",
      ],
      outcome: [
        "Statistically validated advantage over classical baselines (McNemar's test).",
        "Label-free anomaly detection via reconstruction fidelity.",
        "Seven hybrid models benchmarked end to end.",
      ],
    },
    verified: true,
  },
  {
    slug: "federated-6g",
    index: "05",
    name: "Federated Learning for 6G",
    year: "2026",
    status: "research",
    plain:
      "A survey of federated learning approaches for 6G network intelligence, prepared for IEEE submission.",
    metric: { value: "IEEE", label: "Target venue" },
    stack: ["Federated Learning", "6G", "Research"],
    study: {
      problem:
        "PLACEHOLDER. Describe the gap the survey addresses: which federated learning problems in 6G are unresolved, and why existing surveys do not cover them.",
      role: "PLACEHOLDER. Confirm your role and any co-authors.",
      architecture: [
        "PLACEHOLDER: the taxonomy or structure the survey proposes.",
        "PLACEHOLDER: the body of work reviewed, and the selection criteria.",
        "PLACEHOLDER: the open problems identified.",
      ],
      outcome: [
        "PLACEHOLDER: submission status, venue and date.",
      ],
    },
    verified: false,
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "Java", "JavaScript", "TypeScript", "SQL"] },
  {
    group: "Frameworks",
    items: ["React", "Next.js", "Node.js", "NestJS", "FastAPI", "Flask", "LangGraph"],
  },
  {
    group: "Cloud & DevOps",
    items: ["Docker", "Prometheus", "Grafana", "Firebase", "Google Cloud"],
  },
  {
    group: "Data",
    items: ["PostgreSQL", "MongoDB", "Redis", "Supabase", "FAISS", "WebSockets"],
  },
  {
    group: "ML",
    items: ["PyTorch", "scikit-learn", "PennyLane", "pandas", "NumPy"],
  },
];

export const awards: { title: string; body: string; year: string }[] = [
  {
    title: "Winner, Periscope Healthcare Hackathon",
    body: "First place for AI-powered healthcare monitoring systems.",
    year: "2025",
  },
  {
    title: "Hacktoberfest contributor",
    body: "Open-source contributions improving reliability and backend workflows.",
    year: "2025",
  },
  {
    title: "Avishkar research convention",
    body: "Presented Terraq, a hybrid quantum pipeline for mineral detection.",
    year: "2025",
  },
];

/** Numbers pulled from the project work above. Each one is traceable. */
export const stats: { value: string; label: string; note: string }[] = [
  { value: "40%", label: "Throughput gain", note: "Vivotal event pipelines" },
  { value: "60%", label: "Database load shed", note: "Vivotal analytics layer" },
  { value: "<1s", label: "Alert delivery", note: "Weltrix observability" },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "What are you looking for?",
    a: "2027 new-grad roles and internships in backend, platform or applied ML. Mumbai or remote.",
  },
  {
    q: "What do you actually work on day to day?",
    a: "Backend services and data pipelines at Periscope Technologies, on Vivotal, a cloud healthcare monitoring platform. Mostly API performance, event-driven messaging and access control.",
  },
  {
    q: "Backend, ML or DevOps?",
    a: "The seam between them. Most of my work is making a running system observable, then putting a model on that stream. That needs all three.",
  },
  {
    q: "Is the quantum work real or a course project?",
    a: "Real, and benchmarked. Terraq validates quantum advantage over classical baselines with McNemar's test rather than asserting it. It is research, not production.",
  },
  {
    q: "Can I see code?",
    a: "Most repositories are on GitHub. For work under NDA I can walk through the architecture without the source.",
  },
];

export const statusLabel: Record<Status, string> = {
  live: "In production",
  shipped: "Shipped",
  research: "Research",
};
