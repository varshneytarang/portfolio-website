/** Portfolio projects. */
export const PROJECTS = [
  {
    id: 'drift-agent', title: 'drift-agent', subtitle: 'Linux kernel eBPF security agent',
    description: 'A self-healing Linux security system that detects and auto-remediates unauthorized sysctl configuration drift using eBPF tracepoints and a concurrent Go decision pipeline.',
    stack: ['Go 1.24', 'C / eBPF', 'Linux', 'Docker'],
    highlights: ['Kernel-level /proc/sys filtering before events reach userspace', 'EWMA anomaly detection, burst detection, and per-process reputation scoring', '50-field structured audit traces with verified remediation'],
    github: 'https://github.com/varshneytarang', live: null, year: '2026', status: 'active', color: '#7b8fa6',
  },
  {
    id: 'city-governance', title: 'City Governance Multi-Agent AI System', subtitle: 'Distributed municipal intelligence platform',
    description: 'Enterprise-scale platform with seven LangGraph agents, SQL tool-calling, async orchestration, and a React/Three.js analytics frontend for cross-domain municipal queries.',
    stack: ['Python', 'LangGraph', 'FastAPI', 'PostgreSQL', 'React', 'Three.js'],
    highlights: ['18 REST endpoints and 40+ normalized relational tables', '80+ unit and integration tests', 'Sub-2s workflows and 90% lower coordination delay'],
    github: 'https://github.com/varshneytarang/City-Governance-System', live: null, year: '2026', status: 'complete', color: '#a6765a',
  },
  {
    id: 'mailwise', title: 'MailWise', subtitle: 'AI-powered email intelligence pipeline',
    description: 'Full-stack email-management app that uses OAuth2-secured Gmail integration, webhooks, and Gemini AI to classify and summarize inbox activity.',
    stack: ['Node.js', 'Express', 'React', 'PostgreSQL', 'Gemini AI'],
    highlights: ['13 category-aware REST endpoints', 'Worker-based batch LLM processing', '60% fewer Gmail API requests through caching and event-driven updates'],
    github: 'https://github.com/varshneytarang', live: null, year: '2025', status: 'complete', color: '#b05252',
  },
  {
    id: 'web-qa-rag', title: 'Web QA RAG Chatbot', subtitle: 'Chat with any webpage',
    description: 'Chrome extension and Flask RAG backend for multi-turn natural-language questions over live web content.',
    stack: ['Python', 'Flask', 'LangChain', 'FAISS', 'Gemini 2.0'],
    highlights: ['1,000-token chunks with 190-token overlap', '384-dimensional sentence-transformer embeddings', 'Sub-3s multi-turn response latency'],
    github: 'https://github.com/varshneytarang/customWebsiteChatbot-site-chat', live: null, year: '2025', status: 'complete', color: '#5a8a7a',
  },
];
