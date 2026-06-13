import type { Project } from "@/types";

// Edit github / liveDemo links any time. Set liveDemo to null to show "Coming Soon".
export const projects: Project[] = [
  {
    id: "football-stats-companion",
    name: "Football Stats Companion",
    type: "fighting",
    ability: {
      name: "Tactical Analysis",
      description:
        "Reads the flow of a match and turns raw stats into a game plan.",
    },
    description:
      "A football management & analytics companion that pairs a Flask backend with an AI-assisted engine to simulate match logic and surface tactical insights from team and player data.",
    techStack: ["Python", "Flask", "JavaScript", "HTML/CSS", "AI Integration"],
    github: "https://github.com/kasibaffan/SmartFootballCompanion",
    liveDemo: null,
    evolution: [
      {
        stage: "I",
        title: "Match Engine",
        description: "Core game logic and stat tracking backend.",
        unlocked: true,
      },
      {
        stage: "II",
        title: "Tactics Board",
        description: "Interactive frontend dashboard for live tactics.",
        unlocked: false,
      },
      {
        stage: "III",
        title: "Scout Network",
        description: "AI-driven player scouting & recommendations.",
        unlocked: false,
      },
    ],
  },
  {
    id: "ecosense-ai",
    name: "EcoSense AI",
    type: "grass",
    ability: {
      name: "Eco Sense",
      description:
        "Senses its surroundings through sight, sound, and language all at once.",
    },
    description:
      "A multi-modal AI assistant that combines natural language understanding, computer vision, and speech to sense and respond to its environment intelligently.",
    techStack: ["Python", "NLP", "Computer Vision", "Speech Recognition", "Machine Learning"],
    github: "https://github.com/kasibaffan/Ai-model-to-predict-ecosystem-using-fractal-entropy-analysis-and-models",
    liveDemo: null,
    evolution: [
      {
        stage: "I",
        title: "Sense Core",
        description: "Foundational NLP + speech pipeline.",
        unlocked: true,
      },
      {
        stage: "II",
        title: "Vision Link",
        description: "Computer vision module for visual context.",
        unlocked: true,
      },
      {
        stage: "III",
        title: "Full Synthesis",
        description: "Unified multi-modal reasoning across all senses.",
        unlocked: false,
      },
    ],
  },
  {
    id: "neural-architecture-inventor",
    name: "Neural Architecture Inventor",
    type: "psychic",
    ability: {
      name: "Architect's Insight",
      description:
        "Designs, trains, and evolves neural networks without being told how.",
    },
    description:
      "An AutoML platform that automatically designs, trains, evaluates, and optimizes neural network architectures for user-uploaded tabular datasets, using neural architecture search and hyperparameter optimization.",
    techStack: [
      "FastAPI",
      "React",
      "TypeScript",
      "PyTorch",
      "Optuna",
      "SHAP",
      "PostgreSQL",
      "Docker",
    ],
    github: "https://github.com/kasibaffan/neural-architecture-inventor",
    liveDemo: null,
    evolution: [
      {
        stage: "I",
        title: "Foundation",
        description: "Backend project setup, config, health checks.",
        unlocked: true,
      },
      {
        stage: "II",
        title: "Architecture Search",
        description: "Neural architecture search & Optuna tuning engine.",
        unlocked: false,
      },
      {
        stage: "III",
        title: "Full Dashboard",
        description: "Complete frontend dashboard with explainability reports.",
        unlocked: false,
      },
    ],
  },
  {
    id: "neutral-chatbot",
    name: "Neutral Chatbot",
    type: "ghost",
    ability: {
      name: "Telepathy",
      description:
        "Understands what you mean, not just what you type.",
    },
    description:
      "A conversational AI assistant built on NLP and transformer-based models, designed to hold natural, context-aware conversations.",
    techStack: ["Python", "NLP", "Transformers", "Machine Learning"],
    github: "https://github.com/kasibaffan/jarvis-2.0",
    liveDemo: null,
    evolution: [
      {
        stage: "I",
        title: "First Words",
        description: "Base conversational model & response pipeline.",
        unlocked: true,
      },
      {
        stage: "II",
        title: "Context Keeper",
        description: "Multi-turn memory and context tracking.",
        unlocked: false,
      },
      {
        stage: "III",
        title: "Personality Core",
        description: "Custom tone, persona, and deployment as a widget.",
        unlocked: false,
      },
    ],
  },
];
