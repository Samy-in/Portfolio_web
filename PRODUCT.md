# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion. Chosen by the user from an offered list on 2026-11-09, specifically because the surface is motion-heavy and the component structure has to stay scalable. Deploy target not yet decided; Vercel is the assumed default until the user says otherwise.

## Users

Two confirmed primary audiences, both reached by the same surface:

1. **Recruiters and hiring managers at software/product companies**, scanning quickly, looking for shipped work, depth, and stack fit. They arrive from a resume link, a LinkedIn profile, or a GitHub README, usually on a laptop, often with many tabs open and little patience.
2. **Internship and new-grad reviewers**, assessing an early-career candidate for learning velocity and evidence of real, non-tutorial projects.

Both audiences judge within seconds and leave if the work is not legible. Neither is a client buying design services.

## Product Purpose

A personal portfolio for Samyak Dandge that converts a quick scan into a real read of his engineering work, and then into contact. Success is a reviewer who can name at least one project and one concrete result after leaving.

## Positioning

The work spans three distinct technical worlds that very few early-career engineers hold at once: production backend and data pipelines (healthcare platform at Periscope), applied ML/observability systems (Weltrix AI), multi-agent LLM architecture (Negotiara AI), and quantum machine learning (PennyLane QAE/QAA with statistically validated results). The portfolio's honest claim is range plus measured outcomes, not polish alone.

## Operating Context

- Entered from a resume PDF link, LinkedIn, or GitHub. The visitor has already seen a compressed version of this content and wants the expanded one.
- Frequently opened on a laptop, but phone opens happen when the link is shared in chat, so phone cannot be an afterthought.
- Visitors may be non-specialists (recruiters) reading specialist content, so every project needs a plain-language line before the technical detail.

## Capabilities and Constraints

- Static content site. No backend, no auth, no CMS at launch.
- Content must live in one typed content module so the user can edit facts without touching layout or motion code.
- Must be extendable later: additional projects, a writing/blog section, and case-study detail pages are anticipated but out of scope now.
- **Undecided:** custom domain, deploy target, analytics, contact-form backend (mailto only for now).

## Brand Commitments

- Name: Samyak Dandge.
- No existing logo, wordmark, palette, or prior site. No binding visual constraints were given.
- The user's explicit brief for this surface: extreme and explicit UI interactions and motion graphics, unique, on top of a structured layout that can be scaled or changed later.

## Evidence on Hand

Real, sourced from `/Users/samyak/Downloads/Samyak_s_Resume (1).pdf`:

- **Education:** Shah & Anchor Kutchhi Engineering College, B.Tech Electronics and Computer Science, Mumbai, Aug 2023 – Present.
- **Experience:** Periscope Technologies, Software Development Engineer Intern, Mumbai, Feb 2026 – Present. Backend services for a cloud-based healthcare platform connecting mobile apps and IoT devices (~35% faster API responses); event-driven real-time data pipelines (+40% throughput, −35% message latency); authentication and role-based authorization across patient/caregiver/doctor roles (−40% access issues); separate analytics data layer (−~60% transactional DB load).
- **Projects:** Weltrix AI (observability + 3-model unsupervised anomaly ensemble, 2-second metric resolution, 4 containerized microservices); Negotiara AI (LangGraph multi-agent freight negotiation, FAISS RAG layer, Socket.io/Redis Pub/Sub streaming); Quantum-Enhanced Mineral Anomaly Detection (6-qubit Quantum Autoencoder in PennyLane, Quantum Anomaly Autoencoder, 7 hybrid models benchmarked, McNemar's test validation against USGS spectral indices).
- **Achievements:** Winner, Periscope Healthcare Hackathon 2025. Open source contributor, Hacktoberfest 2025.
- **Skills:** Python, Java, JavaScript, SQL, HTML/CSS; React.js, Node.js, FastAPI, Flask, Next.js, Redux, LangGraph; Docker, Docker Compose, Prometheus, Grafana, Firebase, GCP; Git, MongoDB, Supabase, PostgreSQL, Redis, FAISS, WebSockets; pandas, NumPy, Matplotlib, scikit-learn, PyTorch, PennyLane.
- **Contact:** samyakdandge56@gmail.com.

**Absences that must not be fabricated:**

- No images, screenshots, headshot, or project media exist yet. The user chose labeled placeholder slots on 2026-11-09.
- The resume prints `linkedin.com/in/samyak` and `github.com/samyak`. These look truncated or display-only and are **unverified** — they are wired as editable constants and must be confirmed by the user before the site is shared.
- Weltrix AI shows a "GitHub" link in the resume but no URL was captured. Treated as unknown.
- No testimonials, no press, no metrics beyond those printed above. No employment dates beyond those printed above.

## Product Principles

1. **Evidence before adjectives.** Every claim on the site traces to the resume. No invented metrics, clients, or praise.
2. **One plain sentence, then the depth.** A recruiter who does not know what a Quantum Autoencoder is must still understand why the project matters.
3. **Range is the story.** Backend, ML, agents, and quantum sit side by side on purpose; the structure must not flatten them into one undifferentiated grid.
4. **Content edits must not require code reading.** Facts live in one place, separate from motion and layout.
5. **Motion serves the read.** The brief asks for extreme interaction, and that is honored, but a reviewer on a phone with reduced-motion enabled still gets the full content.

## Accessibility & Inclusion

Given the explicit motion-heavy brief, `prefers-reduced-motion` support is a hard requirement, not a nicety: every decorative animation must have a static or minimal fallback that preserves all content and navigation. Keyboard reachability for all interactive elements is required because recruiters commonly tab through.
