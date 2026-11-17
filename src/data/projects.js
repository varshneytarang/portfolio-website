/** Portfolio projects. */
export const PROJECTS = [
  {
    id: 'alumni-portal', title: 'IIIT-NR Alumni Portal', subtitle: 'Full-stack alumni community platform',
    description: 'A production portal built to help the IIIT-NR alumni community connect, manage profiles, and access institution-wide resources through a reliable web experience.',
    stack: ['Python Flask', 'Node.js', 'Express', 'React', 'PostgreSQL', 'JWT'],
    highlights: ['Built the relational schema, authentication flow, REST APIs, and React frontend end-to-end', 'Shipped to 100+ users across four Agile sprints', 'Reduced API latency from 420ms to 120ms by removing an N+1-style query pattern'],
    github: 'https://github.com/varshneytarang', live: null, year: '2025', status: 'complete', color: '#7b8fa6',
  },
  {
    id: 'city-governance', title: 'City Governance Multi-Agent AI System', subtitle: 'Distributed municipal intelligence platform',
    description: 'A municipal intelligence platform built to answer cross-domain city-operations questions with seven specialized agents grounded in live relational data.',
    stack: ['Python', 'LangGraph', 'FastAPI', 'PostgreSQL', 'React', 'Three.js'],
    highlights: ['Coordinator routing across health, water, finance, and infrastructure agents', 'SQL tool-calling over a 40+ table PostgreSQL schema with validated evidence exchange', '18 FastAPI endpoints, async jobs, JWT auth, rate limiting, and sub-2s workflows'],
    github: 'https://github.com/varshneytarang/City-Governance-System', live: null, year: '2026', status: 'complete', color: '#a6765a',
  },
  {
    id: 'mailwise', title: 'MailWise', subtitle: 'AI-powered email intelligence pipeline',
    description: 'An email-management platform built to turn a busy Gmail inbox into searchable, categorized, and summarized information.',
    stack: ['Node.js', 'Express', 'React', 'PostgreSQL', 'Gemini AI'],
    highlights: ['OAuth2-secured Gmail integration with 13 REST endpoints', 'Worker-based batch processing for LLM classification and summarization', 'Webhook ingestion and PostgreSQL metadata caching reduced API request volume by 60%'],
    github: 'https://github.com/varshneytarang', live: null, year: '2025', status: 'complete', color: '#b05252',
  },
  {
    id: 'web-qa-rag', title: 'Web QA RAG Chatbot', subtitle: 'Chat with any webpage',
    description: 'A Chrome extension that lets users ask grounded, multi-turn questions about any live webpage instead of manually searching through it.',
    stack: ['Python', 'Flask', 'LangChain', 'FAISS', 'Gemini 2.0'],
    highlights: ['Flask ingestion and query endpoints backed by chunking, embeddings, FAISS, and conversational retrieval', '1,000-token chunks, 190-token overlap, and 384-dimensional MiniLM embeddings', 'Conversation memory keeps follow-up answers grounded in the same webpage'],
    github: 'https://github.com/varshneytarang/customWebsiteChatbot-site-chat', live: null, year: '2025', status: 'complete', color: '#5a8a7a',
  },
];
