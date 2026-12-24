/** Structured resume content for the in-site creative preview.
 * Download still serves public/Sivesh-PB-Resume.pdf (your uploaded file).
 */

export const resumeDoc = {
  name: "Sivesh PB",
  role: "AI Engineer",
  phone: "+91 79078 40071",
  email: "hello@sivesh-pb.com",
  web: "sivesh-pb.com",
  links: [
    { label: "Web", href: "https://sivesh-pb.com" },
    { label: "GitHub", href: "https://github.com/siv3sh" },
    { label: "LinkedIn", href: "https://linkedin.com/in/siv3sh" },
  ],
  summary:
    "AI engineer with about one year of experience building LLM, RAG and agent features in Python, from API design to production release. M.Sc. in Artificial Intelligence and Machine Learning, with research presented at an international conference.",
  education: [
    {
      school: "CHRIST (Deemed to be University)",
      place: "Bangalore, Karnataka",
      degree: "M.Sc. Artificial Intelligence and Machine Learning",
      period: "Jul 2024 – May 2026",
    },
    {
      school: "Yeldo Mar Baselios College",
      place: "Ernakulam, Kerala",
      degree: "Bachelor of Computer Applications",
      period: "Aug 2021 – May 2024",
    },
  ],
  experience: [
    {
      role: "Junior AI Engineer",
      company: "Ideaelan",
      place: "Remote",
      period: "Jan 2026 – Present",
      bullets: [
        "Built a project and ticket management platform (similar to Monday.com) for a client, with agentic AI automation.",
        "Built Flask-based LLM microservices with LangChain agents and RAG (ChromaDB) for production support workflows.",
        "Added related-ticket detection with embeddings and vector search, and AI-drafted replies for the support team.",
        "Owned the architecture and API design with Azure Cosmos DB, and deployed the AI services with Docker and CI/CD.",
      ],
    },
    {
      role: "GenAI Intern",
      company: "UIAI Technologies",
      place: "Chennai, Tamil Nadu",
      period: "Apr 2025 – May 2025",
      bullets: [
        "Built multi-agent workflows with AGNO and LangChain, and RAG pipelines that improved retrieval accuracy by ~35%.",
        "Fine-tuned LLM models for hiring automation, raising screening precision by 25% and cutting manual review time by 40%.",
        "Deployed Flask-based LLM services with Ollama and vector similarity search for internal tools.",
      ],
    },
  ],
  projects: [
    {
      title: "Money Track",
      stack: "Python · FastAPI · LangGraph · PostgreSQL · React · Docker",
      note: "Live web app that turns bank SMS alerts from seven Indian banks into a categorised spending ledger, with a LangGraph pipeline that validates statement imports and holds uncertain rows for review.",
    },
    {
      title: "LeadScore",
      stack: "TypeScript · React · Supabase · Razorpay",
      note: "Live web app that ranks a business's sales leads by likelihood to convert, using a logistic regression model written from scratch in TypeScript and checked with cross-validated AUC.",
    },
    {
      title: "Multi-Agent AI Attrition Analysis System",
      stack: "LangChain · Python · Streamlit · Docker · RAG",
      note: "LangChain agents for data processing, statistical analysis and attrition prediction, making HR insights 65% faster, with ChromaDB RAG for plain-language queries.",
    },
    {
      title: "Career Placement Assistant AI Agent",
      stack: "Python · Streamlit · RAG · Groq API · ChromaDB",
      note: "AI assistant that answers questions on 3,000+ university placement records, with 92% retrieval accuracy.",
    },
  ],
  achievements: [
    "Conference paper (presenter): AgriCLIP-CNN for plant disease detection, International Conference on Artificial Intelligence (ICAI).",
    "Journal submission (under review): deep learning for plant phenotyping through image fusion, Q1-indexed journal.",
    "Best Innovation Award, winner: SRM University Hackathon, for an AI-powered sustainability solution.",
  ],
  skillGroups: [
    {
      label: "LLMs & Agents",
      items: [
        "LangChain",
        "LangGraph",
        "LlamaIndex",
        "CrewAI",
        "AGNO",
        "RAG",
        "Multi-Agent Systems",
        "Fine-tuning (LoRA/QLoRA)",
        "Ollama",
        "OpenAI API",
        "Anthropic API",
      ],
    },
    {
      label: "ML & Vector Search",
      items: [
        "PyTorch",
        "TensorFlow",
        "Scikit-learn",
        "Transformers",
        "OpenCV",
        "Embeddings",
        "Chroma",
        "Weaviate",
        "Qdrant",
      ],
    },
    {
      label: "Backend & Data",
      items: [
        "Python",
        "SQL",
        "JavaScript",
        "TypeScript",
        "FastAPI",
        "Flask",
        "REST API",
        "React",
        "Pandas",
        "PostgreSQL",
        "Supabase",
        "MongoDB",
        "Cosmos DB",
      ],
    },
    {
      label: "MLOps & Cloud",
      items: [
        "Docker",
        "Git",
        "CI/CD",
        "MLflow",
        "Weights & Biases",
        "Model Monitoring & Evaluation",
        "AWS",
        "GCP",
      ],
    },
  ],
};
