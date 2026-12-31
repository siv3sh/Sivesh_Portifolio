import { brand } from "./brand";

export const profile = {
  firstName: "Sivesh",
  lastName: "PB",
  fullName: "Sivesh PB",
  role: "AI Engineer",
  brandLine: brand.line,
  tagline:
    "I build LLM apps, RAG pipelines and multi-agent systems for startups and product teams, and I own them from architecture to deployment.",
  availability: "Open to new opportunities",
};

/** Hero split-layout copy (HTML text — not baked into the photo) */
export const heroCopy = {
  greeting: "Hey, I'm",
  lines: [
    "AI systems that work in production,",
    "not just in the demo.",
  ],
};

export const navLinks = [
  { label: "About", href: "#about", id: "about" },
  { label: "Process", href: "#process", id: "process" },
  { label: "Work", href: "#projects", id: "projects" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "FAQ", href: "#faq", id: "faq" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export const sectionMeta = {
  about: { num: "01", label: "About" },
  process: { num: "02", label: "Process" },
  skills: { num: "03", label: "Capabilities" },
  projects: { num: "04", label: "Case Studies" },
  experience: { num: "05", label: "Experience" },
  faq: { num: "06", label: "FAQ" },
  contact: { num: "07", label: "Contact" },
};

export const heroStats = [
  { value: "~1", label: "Year building production AI" },
  { value: "35%", label: "RAG retrieval accuracy gain at UIAI" },
  { value: "40%", label: "Less manual review in hiring screening" },
  { value: "92%", label: "Retrieval accuracy on 3,000+ records" },
];

export const trustPillars = [
  {
    icon: "◎",
    title: "Clear communication",
    description:
      "Weekly updates and plain-language demos, so you always know where the project stands.",
  },
  {
    icon: "⬡",
    title: "Production-first builds",
    description:
      "Dockerized, documented systems your team can deploy, not notebooks that stall after the demo.",
  },
  {
    icon: "✦",
    title: "Measurable outcomes",
    description:
      "Each project starts with the metric it should move, such as time saved or accuracy gained, and tracks it from day one.",
  },
  {
    icon: "◈",
    title: "Low-risk start",
    description:
      "A free discovery call and a scoped proposal come first. Building starts only after you approve the plan.",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Discovery call",
    duration: "30 min · Free",
    description:
      "We align on your goal, users, data, and timeline. You leave with clarity on feasibility and next steps — no pressure.",
  },
  {
    step: "02",
    title: "Scope & proposal",
    duration: "2–3 days",
    description:
      "Fixed deliverables, milestones, and transparent pricing. You know exactly what ships, when, and what success looks like.",
  },
  {
    step: "03",
    title: "Build & iterate",
    duration: "Weekly sprints",
    description:
      "Working demos every week. Feedback loops built in so the final product matches how your team actually works.",
  },
  {
    step: "04",
    title: "Launch & handoff",
    duration: "Included",
    description:
      "Deployment support, documentation, and knowledge transfer so your team can run and extend the system confidently.",
  },
];

export const idealClients = [
  "Startups adding AI to an existing product",
  "Teams stuck with a prototype that won't scale",
  "Companies needing RAG, agents, or LLM automation",
  "Founders who want one engineer owning delivery end-to-end",
];

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/siv3sh" },
  { label: "LinkedIn", href: "https://linkedin.com/in/siv3sh" },
  { label: "Email", href: "mailto:hello@sivesh-pb.com" },
];

/** Sivesh's own company. Shown small in About and the footer. */
export const venture = {
  title: "Founder, Nuential",
  href: "https://nuential.com",
};

/** Resume file in /public — swap this PDF anytime to update site + downloads */
export const resume = {
  fileName: "Sivesh-PB-Resume.pdf",
  href: "/Sivesh-PB-Resume.pdf",
  label: "Resume",
};

export const skillCategories = [
  {
    title: "Generative AI & LLMs",
    icon: "◈",
    skills: [
      "LangChain",
      "LangGraph",
      "LlamaIndex",
      "RAG",
      "Fine-tuning",
      "LoRA/QLoRA",
      "Prompt Engineering",
      "OpenAI API",
      "Anthropic API",
      "Groq",
      "CrewAI",
      "AutoGen",
      "AGNO",
    ],
  },
  {
    title: "ML & Deep Learning",
    icon: "◎",
    skills: [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "Transformers",
      "RoBERTa",
      "LSTM",
      "CNN",
      "XGBoost",
      "OpenCV",
    ],
  },
  {
    title: "Backend & Databases",
    icon: "⬡",
    skills: [
      "Python",
      "Flask",
      "FastAPI",
      "REST API",
      "PostgreSQL",
      "MongoDB",
      "Azure Cosmos DB",
      "ChromaDB",
      "Weaviate",
      "Qdrant",
    ],
  },
  {
    title: "DevOps & Cloud",
    icon: "✦",
    skills: [
      "Docker",
      "AWS",
      "GCP",
      "MLflow",
      "CI/CD",
      "Weights & Biases",
      "Streamlit",
      "Gradio",
    ],
  },
];

export const projects = [
  {
    title: "Multi-Agent AI Attrition Analysis System",
    focus: "Multi-agent · RAG",
    diagram: "agents",
    stack: ["LangChain", "Python", "Streamlit", "Docker", "RAG", "ChromaDB"],
    problem:
      "HR teams spent hours pulling reports manually and couldn't query employee data in plain language.",
    description:
      "Built a multi-agent system that processes HR data, runs analysis, and answers natural-language questions — replacing manual report workflows.",
    metrics: [
      "65% faster HR insight generation",
      "Self-serve analytics for non-technical staff",
      "Deployed with Docker for easy rollout",
    ],
    impact: "65%",
    impactLabel: "Faster insight generation",
    github: "https://github.com/siv3sh/Multi-Agent-Attrition-System",
    featured: true,
  },
  {
    title: "Career Placement Assistant AI Agent",
    focus: "RAG · Retrieval",
    diagram: "rag",
    stack: ["Python", "Streamlit", "RAG", "Groq API", "ChromaDB"],
    problem:
      "Placement data lived in spreadsheets — advisors couldn't quickly answer student and recruiter questions.",
    description:
      "RAG-powered assistant over 3,000+ placement records with accurate retrieval for salary, hiring, and branch-level queries.",
    metrics: [
      "92% retrieval accuracy on real queries",
      "3,000+ records searchable instantly",
      "Handles complex multi-part questions",
    ],
    impact: "92%",
    impactLabel: "Retrieval accuracy",
    github: "https://github.com/siv3sh/Christ-Career---Placements",
    featured: false,
  },
  {
    title: "Tally (Money Track)",
    focus: "LangGraph · Full-stack",
    diagram: "ledger",
    stack: ["Python", "FastAPI", "LangGraph", "PostgreSQL", "React", "Docker"],
    problem:
      "Turning bank SMS alerts from seven Indian banks into one categorised spending ledger.",
    description:
      "A live web app that builds the ledger from SMS alerts, with a LangGraph pipeline for bank statement imports.",
    metrics: [
      "SMS alerts from seven Indian banks",
      "Statement rows categorised and validated",
      "Uncertain rows held for review",
    ],
    impact: "7",
    impactLabel: "Indian banks covered",
    live: "https://tally.nuential.com",
    caseStudy: "/work/tally",
    featured: false,
  },
  {
    title: "LeadScore",
    focus: "Machine learning · Full-stack",
    diagram: "scoring",
    stack: ["TypeScript", "React", "MongoDB", "Razorpay"],
    problem:
      "Ranking a business's sales leads by how likely each one is to convert.",
    description:
      "A live web app that scores leads with a logistic regression model written from scratch in TypeScript.",
    metrics: [
      "Leads from CSV, Excel or a synced Google Sheet",
      "Logistic regression written from scratch",
      "Checked with cross-validated AUC",
    ],
    impact: "3",
    impactLabel: "Ways to bring in leads",
    live: "https://leadscore.nuential.com",
    caseStudy: "/work/leadscore",
    featured: false,
  },
];

export const experience = [
  {
    role: "Junior AI Engineer",
    company: "Ideaelan",
    location: "Remote",
    period: "Jan 2026 – Present",
    highlights: [
      "Built a project and ticket management platform for a client, with agentic AI automation",
      "Built ticket risk classification and escalation pipelines that reduce manual triage",
      "Shipped Flask LLM microservices with LangChain and RAG (ChromaDB) for real-time support NLP",
      "Added embedding-based related-ticket detection to surface duplicates and cut repeated agent work",
      "Built LLM reply suggestions that draft context-aware responses for the support team",
      "Owned Docker and Git CI/CD releases and the architecture on Azure Cosmos DB",
    ],
  },
  {
    role: "GenAI Intern",
    company: "UIAI Technologies",
    location: "Chennai",
    period: "Apr 2025 – May 2025",
    highlights: [
      "Built multi-agent workflows with AGNO and LangChain, plus RAG pipelines with about 35% better retrieval accuracy",
      "Deployed Flask LLM services with Ollama and vector search for internal real-time NLP tools",
      "Fine-tuned hiring automation models: 25% better screening precision, 40% less manual review time",
    ],
  },
];

export const aboutHighlights = [
  "Ships production AI as a Junior AI Engineer at Ideaelan, after a GenAI internship at UIAI Technologies",
  "MSc in AI & ML at CHRIST University, with research presented at ICAI and a journal paper in review",
  "Owns the whole build: architecture, code, deployment and handoff",
  "Written scope, honest timelines and weekly updates",
  "Best Innovation Award, SRM University Hackathon",
];

export const contactAssurances = [
  "Free 30-minute discovery call",
  "Reply within 1–2 days",
  "NDA-friendly — your ideas stay confidential",
  "Fixed-scope proposals — no open-ended billing surprises",
];

export const faqs = [
  {
    q: "What kinds of projects do you take on?",
    a: "Production LLM apps, RAG systems, multi-agent workflows, and AI features inside existing products. Best fit is a clear problem with a path to measurable impact.",
  },
  {
    q: "How do engagements usually start?",
    a: "A free 30-minute discovery call, then a fixed-scope proposal with deliverables, timeline, and pricing. Build starts only after you approve the plan.",
  },
  {
    q: "Do you work with early-stage startups?",
    a: "Yes, especially teams that need one engineer to own the work from architecture to launch.",
  },
  {
    q: "Can you work under NDA?",
    a: "Yes. Product and data details stay confidential, and I'm glad to sign an NDA before we go into technical detail.",
  },
  {
    q: "What does communication look like during a build?",
    a: "Weekly demos, written updates, and a shared milestone board. You always know what’s shipping next and what’s blocked.",
  },
  {
    q: "How fast can you start?",
    a: "Usually within 1–2 weeks of a signed scope, depending on current work.",
  },
];
