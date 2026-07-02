// ============================================================
// EDIT THIS FILE to customize your portfolio content.
// Everything (name, links, projects, skills, experience)
// lives here — no need to touch component code.
// ============================================================

export const profile = {
  name: "Suman Paul",
  role: "AI / ML Engineer",
  tagline: "I build intelligent systems that see, listen, reason, and act.",
  summary:
    "AI/ML engineer with ~2 years of hands-on experience shipping production machine-learning systems — from agentic RAG pipelines and LLM applications to real-time computer vision and speech interfaces. I care about systems that work outside the notebook: measured, deployed, and monitored.",
  location: "West Bengal, India",
  email: "suman.paul@example.com",          // ← replace with your real email
  phone: "+91-00000-00000",                  // ← replace or remove
  resumeUrl: "/resume.pdf",                  // ← drop your resume PDF into /public
  socials: {
    github: "https://github.com/your-github",       // ← replace
    linkedin: "https://linkedin.com/in/your-linkedin", // ← replace
    twitter: "",                                       // optional
    kaggle: "",                                        // optional
  },
};

export const stats = [
  { value: "2+", label: "Years shipping ML" },
  { value: "10+", label: "Models in production" },
  { value: "4", label: "AI domains: NLP · CV · Speech · Agents" },
];

// ---- Projects shown in the SIGNAL // WORK section -----------
// image: use a local file in /public/projects/ or leave null
// for the generated holographic placeholder.
export const projects = [
  {
    id: "agentic-rag",
    title: "Agentic RAG Knowledge Engine",
    year: "2026",
    status: "LIVE SOON — /lab/rag",
    tags: ["LangGraph", "Vector DB", "LLM Orchestration", "FastAPI"],
    description:
      "A multi-step retrieval agent that plans queries, retrieves across hybrid indexes (dense + BM25), self-critiques its evidence, and cites sources. Being wired into this site as an interactive route.",
    link: "/lab",
    accent: "cyan",
  },
  {
    id: "vision-yolo",
    title: "Real-Time Object Detection Suite",
    year: "2025",
    status: "CASE STUDY",
    tags: ["YOLO", "OpenCV", "ONNX Runtime", "Edge Deployment"],
    description:
      "Fine-tuned YOLO models for domain-specific detection with an optimized ONNX inference path — real-time FPS on commodity hardware, with tracking and zone-analytics overlays.",
    link: "/lab",
    accent: "magenta",
  },
  {
    id: "voice-stack",
    title: "Speech Interface Pipeline (STT ⇄ TTS)",
    year: "2025",
    status: "CASE STUDY",
    tags: ["Whisper", "TTS", "Streaming Audio", "WebSockets"],
    description:
      "Low-latency speech loop: streaming transcription, LLM response, and neural voice synthesis. Designed as a drop-in voice layer for agents — coming to this site as a talk-to-my-portfolio demo.",
    link: "/lab",
    accent: "amber",
  },
  {
    id: "ml-platform",
    title: "ML Experimentation & Serving Platform",
    year: "2024",
    status: "CASE STUDY",
    tags: ["PyTorch", "MLflow", "Docker", "CI/CD"],
    description:
      "Internal platform for reproducible training runs, experiment tracking, and one-command model serving. Cut model-to-production time from days to hours.",
    link: "/lab",
    accent: "cyan",
  },
];

// ---- Skills matrix ------------------------------------------
export const skillGroups = [
  {
    label: "Machine Learning & Deep Learning",
    items: ["PyTorch", "TensorFlow", "scikit-learn", "Transformers", "XGBoost", "Model Evaluation"],
  },
  {
    label: "LLMs & Agentic AI",
    items: ["RAG Pipelines", "LangChain / LangGraph", "Prompt Engineering", "Fine-tuning (LoRA)", "Vector Databases", "Tool-Use Agents"],
  },
  {
    label: "Computer Vision & Speech",
    items: ["YOLO", "OpenCV", "Image Segmentation", "Whisper (STT)", "Neural TTS", "Streaming Inference"],
  },
  {
    label: "Engineering & MLOps",
    items: ["Python", "FastAPI", "Docker", "Git / CI-CD", "MLflow", "SQL / NoSQL", "Linux", "Cloud (AWS/GCP)"],
  },
];

// ---- Experience timeline ------------------------------------
export const experience = [
  {
    period: "2024 — Present",
    role: "AI/ML Engineer",
    org: "Your Current Company",          // ← replace
    points: [
      "Designed and deployed RAG-based assistants over internal knowledge bases, improving answer accuracy and reducing support load.",
      "Built and optimized computer-vision inference services (YOLO/ONNX) for real-time analytics.",
      "Owned the ML lifecycle end-to-end: data pipelines, training, evaluation, deployment, monitoring.",
    ],
  },
  {
    period: "2024",
    role: "Machine Learning Engineer (Early Career)",
    org: "Previous Company / Internship", // ← replace
    points: [
      "Developed NLP classification and information-extraction models for production workflows.",
      "Collaborated with product teams to translate ambiguous requirements into measurable ML tasks.",
    ],
  },
];

// ---- AI Lab: future interactive routes ----------------------
// When your RAG / agent / vision / voice services are ready,
// set `live: true` and point `route` at the real page.
export const labModules = [
  {
    id: "rag",
    route: "/lab/rag",
    name: "Agentic RAG Chat",
    signal: "RETRIEVE → REASON → CITE",
    description:
      "Chat with an agent grounded in my projects, papers and notes. Multi-hop retrieval with source citations.",
    live: false,
  },
  {
    id: "agent",
    route: "/lab/agent",
    name: "Autonomous Agent Console",
    signal: "PLAN → ACT → OBSERVE",
    description:
      "A tool-using agent that can browse, compute, and execute multi-step tasks — watch its reasoning trace live.",
    live: false,
  },
  {
    id: "vision",
    route: "/lab/vision",
    name: "Vision: YOLO Playground",
    signal: "FRAME → DETECT → TRACK",
    description:
      "Upload an image or use your webcam; real-time object detection rendered in-browser.",
    live: false,
  },
  {
    id: "voice",
    route: "/lab/voice",
    name: "Voice Loop (STT ⇄ TTS)",
    signal: "LISTEN → THINK → SPEAK",
    description:
      "Talk to the portfolio. Streaming speech-to-text into an LLM, answered back in a neural voice.",
    live: false,
  },
];
