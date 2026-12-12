/**
 * Every fact on the site lives here. Layout and motion never hold content.
 * Sourced from Samyak_s_Resume (1).pdf. Do not add a claim this file cannot back.
 */

export type Status = "live" | "shipped" | "research";

export type Service = {
  /** Stable id, also the anchor and the track number source. */
  id: string;
  year: string;
  /** The row's headline. Kept short: it flaps. */
  destination: string;
  /** One plain sentence a non-specialist understands. */
  plain: string;
  /** Short stack string for the flap cells. Uppercase, <= 10 chars reads best. */
  stackCell: string;
  status: Status;
  /** Right-aligned headline number. */
  metric: { value: string; label: string };
  /** The labor beneath the spectacle: what actually got built. */
  detail: string[];
  stack: string[];
  links?: { label: string; href: string }[];
  /** Drop a file in /public/media and name it here to replace the slot. */
  media?: string;
};

export const person = {
  firstName: "Samyak",
  lastName: "Dandge",
  role: "Software Development Engineer",
  city: "Mumbai, India",
  summary:
    "I build real-time backend systems and the models that watch them: healthcare data pipelines, DevOps observability, multi-agent LLMs and quantum anomaly detection.",
  availability: "Open to 2027 new-grad and internship roles",
  email: "samyakdandge56@gmail.com",
  /**
   * UNVERIFIED. The resume prints these without a full path; confirm both
   * before sharing the site, or delete the entry.
   */
  links: [
    { label: "GitHub", href: "https://github.com/samyak", verified: false },
    { label: "LinkedIn", href: "https://linkedin.com/in/samyak", verified: false },
  ],
};

export const services: Service[] = [
  {
    id: "periscope",
    year: "2026",
    destination: "Periscope Technologies",
    plain:
      "Backend for a cloud healthcare platform that connects mobile apps to hospital IoT devices.",
    stackCell: "FASTAPI",
    status: "live",
    metric: { value: "-35%", label: "API latency" },
    detail: [
      "Developed backend services for a cloud-based healthcare platform connecting mobile apps and IoT devices, optimizing request handling and data access to improve API response times by about 35%.",
      "Built real-time data pipelines with event-driven messaging between services, increasing processing throughput by 40% and reducing message latency by 35%.",
      "Implemented authentication and role-based authorization across patient, caregiver and doctor roles, reducing access-related issues by 40%.",
      "Introduced a dedicated analytics data layer separate from the transactional database, offloading reporting queries and reducing transactional database load by about 60%.",
    ],
    stack: ["Backend services", "Event-driven messaging", "RBAC", "Analytics layer"],
  },
  {
    id: "weltrix",
    year: "2025",
    destination: "Weltrix AI",
    plain:
      "An observability platform that watches a running system and flags the anomaly before a human sees it.",
    stackCell: "REACT 19",
    status: "shipped",
    metric: { value: "2s", label: "Resolution" },
    detail: [
      "Architected a real-time observability platform using FastAPI, Prometheus and WebSockets to monitor live system telemetry with 2-second metric resolution and sub-second alert delivery.",
      "Developed a 3-model unsupervised anomaly detection ensemble (Isolation Forest, Adaptive Z-Score, Spike Detection) using scikit-learn, with composite risk scoring across CPU, memory and latency telemetry.",
      "Built a dynamic React 19 dashboard streaming real-time metrics, predictive forecasts and infrastructure alerts through asynchronous WebSocket pipelines powered by Python asyncio and Vite.",
      "Containerized 4 microservices (API, ML scraper, Prometheus, Grafana) with Docker Compose, enabling zero-config deployment and inter-service communication over WebSocket bridges.",
    ],
    stack: [
      "React.js",
      "FastAPI",
      "Python",
      "Prometheus",
      "Docker",
      "Grafana",
      "WebSockets",
      "scikit-learn",
    ],
  },
  {
    id: "negotiara",
    year: "2025",
    destination: "Negotiara AI",
    plain:
      "Four LLM agents that negotiate freight rates on their own and show their reasoning as they go.",
    stackCell: "LANGGRAPH",
    status: "shipped",
    metric: { value: "4", label: "Agent graph" },
    detail: [
      "Designed a multi-agent reasoning architecture using LangGraph, enabling autonomous negotiation strategies such as dynamic concession planning and BATNA-aware decision-making.",
      "Developed a RAG-driven knowledge layer using FAISS embeddings to incorporate historical contracts, pricing benchmarks and negotiation outcomes into agent reasoning.",
      "Built asynchronous microservices with FastAPI, Redis and PostgreSQL, supporting real-time agent orchestration and scalable concurrent negotiation sessions.",
      "Implemented streaming event pipelines with Socket.io and Redis Pub/Sub for real-time visualization of negotiation steps and decision explanations.",
    ],
    stack: ["LangGraph", "FastAPI", "Redis", "PostgreSQL", "FAISS", "Socket.io"],
  },
  {
    id: "quantum",
    year: "2025",
    destination: "Quantum Mineral Anomaly",
    plain:
      "A hybrid quantum-classical pipeline that finds mineral deposits from geospatial data, measured against classical baselines.",
    stackCell: "PENNYLANE",
    status: "research",
    metric: { value: "6", label: "Qubits" },
    detail: [
      "Built a hybrid quantum-classical ML pipeline for geospatial prospecting, demonstrating statistically validated quantum advantage via McNemar's test over classical baselines.",
      "Developed a 6-qubit Quantum Autoencoder with a hardware-efficient ansatz in PennyLane, using data re-uploading to compress principal components into a high-dimensional Hilbert space.",
      "Architected an unsupervised Quantum Anomaly Autoencoder using a trash-qubit register layout to evaluate reconstruction fidelity for label-free geological anomaly detection.",
      "Benchmarked 7 hybrid models, including ZZFeatureMap quantum SVMs and variational quantum classifiers, integrated with classical ensembles and validated against USGS spectral indices.",
    ],
    stack: [
      "PennyLane",
      "PyTorch",
      "Quantum ML",
      "Quantum SVM",
      "Variational Quantum Classifiers",
    ],
  },
];

export const education = {
  institution: "Shah & Anchor Kutchhi Engineering College",
  degree: "B.Tech, Electronics and Computer Science",
  city: "Mumbai, India",
  period: "Aug 2023 - Present",
};

export const experiencePeriod = "Feb 2026 - Present";

export const notices: { title: string; body: string; year: string }[] = [
  {
    title: "Winner, Periscope Healthcare Hackathon",
    body: "First place for AI-powered healthcare monitoring systems.",
    year: "2025",
  },
  {
    title: "Open source contributor, Hacktoberfest",
    body: "Contributed to open-source repositories improving reliability and backend workflows.",
    year: "2025",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["Python", "Java", "JavaScript", "SQL", "HTML/CSS"],
  },
  {
    group: "Frameworks",
    items: [
      "React.js",
      "Node.js",
      "FastAPI",
      "Flask",
      "Next.js",
      "Redux",
      "LangGraph",
    ],
  },
  {
    group: "Cloud & DevOps",
    items: [
      "Docker",
      "Docker Compose",
      "Prometheus",
      "Grafana",
      "Firebase",
      "Google Cloud Platform",
    ],
  },
  {
    group: "Tools & Platforms",
    items: [
      "Git",
      "MongoDB",
      "Supabase",
      "PostgreSQL",
      "Redis",
      "FAISS",
      "WebSockets",
    ],
  },
  {
    group: "Libraries",
    items: [
      "pandas",
      "NumPy",
      "Matplotlib",
      "scikit-learn",
      "PyTorch",
      "PennyLane",
    ],
  },
];

export const statusLabel: Record<Status, string> = {
  live: "On time",
  shipped: "Arrived",
  research: "Research",
};
