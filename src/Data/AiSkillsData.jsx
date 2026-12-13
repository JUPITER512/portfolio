import { Bot, Boxes, Cpu, DatabaseZap, Library, Sparkles, Users, Workflow } from "lucide-react";
import {
  SiAnthropic,
  SiGooglegemini,
  SiHuggingface,
  SiLangchain,
  SiOpenai,
  SiPostgresql,
  SiRedis,
} from "react-icons/si";

// Shown as highlighted badges at the top of the AI Engineering section
export const aiFocusAreas = ["Generative AI", "LLM Engineering", "RAG", "Agentic AI"];

// Each domain is one card. A group holds either `tools` (badges with icons) or `concepts` (small chips).
export const aiDomains = [
  {
    title: "Generative AI & LLM Engineering",
    Icon: Sparkles,
    description: "Working with hosted and local LLMs: prompting, structured outputs and model integration.",
    groups: [
      {
        label: "Providers & models",
        tools: [
          { Icon: SiOpenai, name: "OpenAI API", color: "#e4e4e7" },
          { Icon: SiAnthropic, name: "Anthropic Claude API", color: "#D97757" },
          { Icon: SiGooglegemini, name: "Google Gemini API", color: "#8E75B2" },
          { Icon: SiHuggingface, name: "Hugging Face", color: "#FFD21E" },
          { Icon: Cpu, name: "Ollama", note: "local models", color: "#e4e4e7" },
        ],
      },
      {
        label: "Core concepts",
        concepts: [
          "Prompt Engineering",
          "Structured Outputs",
          "Function Calling",
          "Tokenization & Token Management",
          "Embeddings",
          "Attention Mechanisms",
          "Transformer Architecture",
          "Model Integration",
        ],
      },
    ],
  },
  {
    title: "RAG & Knowledge Retrieval",
    Icon: DatabaseZap,
    description: "Retrieval pipelines that ground LLM answers in a team's own documents and data.",
    groups: [
      {
        label: "Frameworks",
        tools: [
          { Icon: SiLangchain, name: "LangChain", color: "#7dd3c0" },
          { Icon: Library, name: "LlamaIndex", color: "#c4b5fd" },
        ],
      },
      {
        label: "Vector & data stores",
        tools: [
          { Icon: SiPostgresql, name: "PostgreSQL", note: "relational", color: "#6b9bd2" },
          { Icon: SiPostgresql, name: "pgvector", note: "vector search", color: "#6b9bd2" },
          { Icon: Boxes, name: "Qdrant", note: "vector database", color: "#f87171" },
          { Icon: SiRedis, name: "Redis", note: "caching & state", color: "#FF4438" },
        ],
      },
      {
        label: "Concepts",
        concepts: [
          "Retrieval-Augmented Generation",
          "Document Processing & Chunking",
          "Embedding Generation",
          "Semantic Search",
          "Hybrid Search",
          "Reranking",
          "Knowledge Retrieval Pipelines",
        ],
      },
    ],
  },
  {
    title: "Agentic AI & Multi-Agent Systems",
    Icon: Bot,
    description: "Agents that plan, call tools, keep memory and hand decisions back to people.",
    groups: [
      {
        label: "Agent frameworks",
        tools: [
          { Icon: Workflow, name: "LangGraph", note: "stateful orchestration", color: "#7dd3c0" },
          { Icon: Users, name: "CrewAI", note: "multi-agent", color: "#FF5A50" },
          { Icon: SiOpenai, name: "OpenAI Agents SDK", color: "#e4e4e7" },
          { Icon: SiLangchain, name: "LangChain Agents", color: "#7dd3c0" },
        ],
      },
      {
        label: "Capabilities",
        concepts: [
          "Model Context Protocol (MCP)",
          "Tool Calling & Integration",
          "Multi-Agent Orchestration",
          "Agent Memory",
          "Planning & Execution",
          "Human-in-the-Loop Workflows",
          "Autonomous AI Workflows",
        ],
      },
    ],
  },
];
