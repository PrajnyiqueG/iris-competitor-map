export interface FundingRound {
  round: string;
  amount: string;
  date: string;
  source: string;
}

export interface Product {
  name: string;
  url: string;
  desc: string;
}

export interface Competitor {
  id: string;
  name: string;
  category: string;
  hq: string;
  lat: number;
  lng: number;
  website: string;
  founded: number;
  employees: string;
  stage: string;
  description: string;
  newest_products: Product[];
  funding: FundingRound[];
  latest_valuation: string;
  key_notes: string;
  regions: string[];
  tags: string[];
}

export const COMPETITORS: Competitor[] = [
  {
    "id": "zapier",
    "name": "Zapier",
    "category": "Workflow Automation",
    "hq": "San Francisco, CA, USA",
    "lat": 37.7749,
    "lng": -122.4194,
    "website": "https://zapier.com",
    "founded": 2011,
    "employees": "800+",
    "stage": "Private",
    "description": "No-code automation platform connecting 7,000+ apps with AI-powered Zaps and Agents.",
    "newest_products": [
      {
        "name": "Zapier AI Agents",
        "url": "https://zapier.com/agents",
        "desc": "Autonomous agents that monitor triggers and execute multi-step workflows"
      },
      {
        "name": "Zapier Canvas",
        "url": "https://zapier.com/canvas",
        "desc": "Visual workflow builder with AI assistance"
      },
      {
        "name": "Zapier Chatbots",
        "url": "https://zapier.com/chatbots",
        "desc": "No-code AI chatbot builder"
      }
    ],
    "funding": [
      {
        "round": "Series B",
        "amount": "$1.4M",
        "date": "2012",
        "source": "Bootstrapped to profitability"
      },
      {
        "round": "Profitable",
        "amount": "~$140M ARR",
        "date": "2023",
        "source": "Self-reported"
      }
    ],
    "latest_valuation": "$5B (est.)",
    "key_notes": "Bootstrapped, profitable, 7000+ app integrations, moving into AI agents",
    "regions": [
      "Global"
    ],
    "tags": [
      "workflow",
      "no-code",
      "AI agents",
      "integration"
    ]
  },
  {
    "id": "make",
    "name": "Make (formerly Integromat)",
    "category": "Workflow Automation",
    "hq": "Prague, Czech Republic",
    "lat": 50.0755,
    "lng": 14.4378,
    "website": "https://make.com",
    "founded": 2012,
    "employees": "500+",
    "stage": "Private",
    "description": "Visual no-code automation platform with advanced data transformation and 1,500+ app integrations.",
    "newest_products": [
      {
        "name": "Make AI",
        "url": "https://make.com/en/ai",
        "desc": "AI-powered scenario builder and assistant"
      },
      {
        "name": "Make Enterprise",
        "url": "https://make.com/en/enterprise",
        "desc": "Enterprise-grade automation with governance"
      },
      {
        "name": "Make DevTool",
        "url": "https://make.com/en/devtool",
        "desc": "Developer tools for custom integrations"
      }
    ],
    "funding": [
      {
        "round": "Acquired by Celonis",
        "amount": "Undisclosed",
        "date": "2020",
        "source": "Celonis"
      },
      {
        "round": "Spun out",
        "amount": "$100M+",
        "date": "2022",
        "source": "General Atlantic, Insight Partners"
      }
    ],
    "latest_valuation": "$1.6B (2022)",
    "key_notes": "Strong in Europe, visual data flow, 1500+ integrations, AI scenario builder",
    "regions": [
      "Global"
    ],
    "tags": [
      "workflow",
      "no-code",
      "visual",
      "integration"
    ]
  },
  {
    "id": "n8n",
    "name": "n8n",
    "category": "AI Workflow Automation",
    "hq": "Berlin, Germany",
    "lat": 52.52,
    "lng": 13.405,
    "website": "https://n8n.io",
    "founded": 2019,
    "employees": "300+",
    "stage": "Series C",
    "description": "Open-source, self-hostable AI workflow automation platform with 400+ integrations and native AI agent capabilities.",
    "newest_products": [
      {
        "name": "n8n AI Agents",
        "url": "https://n8n.io/ai-agents",
        "desc": "Native AI agent nodes for autonomous task execution"
      },
      {
        "name": "n8n Cloud",
        "url": "https://n8n.io/cloud",
        "desc": "Managed cloud hosting for n8n workflows"
      },
      {
        "name": "Advanced AI Nodes",
        "url": "https://n8n.io/features",
        "desc": "LLM chains, vector stores, embeddings built-in"
      }
    ],
    "funding": [
      {
        "round": "Series C",
        "amount": "$180M",
        "date": "Oct 2025",
        "source": "Accel, Meritech, Nvidia NVentures"
      },
      {
        "round": "Series B",
        "amount": "$35M",
        "date": "2023",
        "source": "Sequoia"
      }
    ],
    "latest_valuation": "$2.5B (Oct 2025)",
    "key_notes": "Open-source, self-hostable, $2.5B valuation, strong dev community, AI-native",
    "regions": [
      "Global"
    ],
    "tags": [
      "open-source",
      "AI agents",
      "workflow",
      "self-hosted"
    ]
  },
  {
    "id": "langchain",
    "name": "LangChain",
    "category": "AI Agent Framework",
    "hq": "San Francisco, CA, USA",
    "lat": 37.7849,
    "lng": -122.4094,
    "website": "https://langchain.com",
    "founded": 2022,
    "employees": "100+",
    "stage": "Series B",
    "description": "Leading AI agent engineering platform \u2014 LangChain framework, LangGraph orchestration, LangSmith observability.",
    "newest_products": [
      {
        "name": "LangGraph",
        "url": "https://langchain.com/langgraph",
        "desc": "Multi-agent orchestration with stateful graph workflows"
      },
      {
        "name": "LangSmith",
        "url": "https://smith.langchain.com",
        "desc": "LLM observability, testing, and deployment platform"
      },
      {
        "name": "LangGraph Platform",
        "url": "https://langchain.com/langgraph-platform",
        "desc": "Production deployment for LangGraph agents"
      }
    ],
    "funding": [
      {
        "round": "Series B",
        "amount": "$125M",
        "date": "Oct 2025",
        "source": "Sequoia, Benchmark"
      },
      {
        "round": "Series A",
        "amount": "$25M",
        "date": "2023",
        "source": "Sequoia"
      }
    ],
    "latest_valuation": "$1.25B (Oct 2025)",
    "key_notes": "Most popular AI agent framework, LangGraph for multi-agent, unicorn status 2025",
    "regions": [
      "Global"
    ],
    "tags": [
      "framework",
      "AI agents",
      "orchestration",
      "open-source"
    ]
  },
  {
    "id": "crewai",
    "name": "CrewAI",
    "category": "AI Agent Framework",
    "hq": "Middletown, DE, USA",
    "lat": 39.456,
    "lng": -75.716,
    "website": "https://crewai.com",
    "founded": 2024,
    "employees": "50+",
    "stage": "Series A",
    "description": "Role-based multi-agent AI framework enabling teams of AI agents to collaborate on complex tasks.",
    "newest_products": [
      {
        "name": "CrewAI Enterprise",
        "url": "https://crewai.com/enterprise",
        "desc": "Enterprise multi-agent deployment platform"
      },
      {
        "name": "CrewAI Studio",
        "url": "https://crewai.com/studio",
        "desc": "No-code agent builder and orchestrator"
      },
      {
        "name": "CrewAI Flows",
        "url": "https://crewai.com/flows",
        "desc": "Structured agent workflow pipelines"
      }
    ],
    "funding": [
      {
        "round": "Series A",
        "amount": "$18M",
        "date": "Oct 2024",
        "source": "Various investors"
      },
      {
        "round": "Seed",
        "amount": "$5.5M",
        "date": "2024",
        "source": "Boldstart Ventures"
      }
    ],
    "latest_valuation": "~$100M (2024)",
    "key_notes": "Fast-growing, role-based agent design, 100k+ developers, founded 2024",
    "regions": [
      "Global"
    ],
    "tags": [
      "multi-agent",
      "framework",
      "AI agents",
      "open-source"
    ]
  },
  {
    "id": "uipath",
    "name": "UiPath",
    "category": "RPA / Enterprise Automation",
    "hq": "New York City, NY, USA",
    "lat": 40.7128,
    "lng": -74.006,
    "website": "https://uipath.com",
    "founded": 2005,
    "employees": "4,000+",
    "stage": "Public (NYSE: PATH)",
    "description": "Leading enterprise RPA and agentic automation platform with AI-powered robots and process mining.",
    "newest_products": [
      {
        "name": "UiPath Agentic Automation",
        "url": "https://uipath.com/agentic-automation",
        "desc": "AI agents that work alongside RPA robots"
      },
      {
        "name": "UiPath Autopilot",
        "url": "https://uipath.com/autopilot",
        "desc": "AI copilot for business users"
      },
      {
        "name": "UiPath Process Mining",
        "url": "https://uipath.com/process-mining",
        "desc": "AI-powered process discovery and optimization"
      }
    ],
    "funding": [
      {
        "round": "IPO",
        "amount": "$1.3B raised",
        "date": "Apr 2021",
        "source": "NYSE"
      },
      {
        "round": "Series F",
        "amount": "$750M",
        "date": "Feb 2021",
        "source": "Alkeon, Coatue"
      }
    ],
    "latest_valuation": "~$7B market cap (2024)",
    "key_notes": "Public company, 10,000+ enterprise customers, pivoting to agentic AI",
    "regions": [
      "Global"
    ],
    "tags": [
      "RPA",
      "enterprise",
      "public",
      "agentic"
    ]
  },
  {
    "id": "automation-anywhere",
    "name": "Automation Anywhere",
    "category": "RPA / Enterprise Automation",
    "hq": "San Jose, CA, USA",
    "lat": 37.3382,
    "lng": -121.8863,
    "website": "https://automationanywhere.com",
    "founded": 2003,
    "employees": "3,000+",
    "stage": "Private (Pre-IPO)",
    "description": "Enterprise-grade intelligent automation platform with AI-powered bots and process orchestration.",
    "newest_products": [
      {
        "name": "AutomationAnywhere AI Agent",
        "url": "https://automationanywhere.com/products/ai-agent",
        "desc": "Cognitive AI agents for enterprise workflows"
      },
      {
        "name": "Automation Co-Pilot",
        "url": "https://automationanywhere.com/products/automation-co-pilot",
        "desc": "AI assistant embedded in enterprise apps"
      },
      {
        "name": "Process Discovery",
        "url": "https://automationanywhere.com/products/process-discovery",
        "desc": "AI-powered process mining and discovery"
      }
    ],
    "funding": [
      {
        "round": "Series B",
        "amount": "$250M",
        "date": "2024",
        "source": "Various"
      },
      {
        "round": "Series A",
        "amount": "$840M",
        "date": "2021",
        "source": "SoftBank, Salesforce"
      }
    ],
    "latest_valuation": "$6.8B (2024)",
    "key_notes": "22+ years old, 5,000+ enterprise customers, AI-first pivot 2024",
    "regions": [
      "Global"
    ],
    "tags": [
      "RPA",
      "enterprise",
      "AI agents",
      "process automation"
    ]
  },
  {
    "id": "microsoft-copilot",
    "name": "Microsoft Copilot Studio",
    "category": "Enterprise AI Platform",
    "hq": "Redmond, WA, USA",
    "lat": 47.674,
    "lng": -122.1215,
    "website": "https://microsoft.com/copilot-studio",
    "founded": 2023,
    "employees": "220,000+ (Microsoft)",
    "stage": "Public (NASDAQ: MSFT)",
    "description": "Microsoft's low-code platform for building custom AI copilots and autonomous agents integrated with Microsoft 365.",
    "newest_products": [
      {
        "name": "Copilot Studio Agents",
        "url": "https://microsoft.com/copilot-studio",
        "desc": "Autonomous AI agents for enterprise workflows"
      },
      {
        "name": "Microsoft 365 Copilot",
        "url": "https://microsoft.com/microsoft-365/copilot",
        "desc": "AI assistant across Word, Excel, Teams, Outlook"
      },
      {
        "name": "Azure AI Agent Service",
        "url": "https://azure.microsoft.com/ai-agent-service",
        "desc": "Cloud-native AI agent orchestration"
      }
    ],
    "funding": [
      {
        "round": "OpenAI Investment",
        "amount": "$13B",
        "date": "2023-2024",
        "source": "Microsoft"
      },
      {
        "round": "Market Cap",
        "amount": "~$3T",
        "date": "2024",
        "source": "NASDAQ"
      }
    ],
    "latest_valuation": "~$3T market cap",
    "key_notes": "Massive distribution via M365, OpenAI partnership, 300M+ users",
    "regions": [
      "Global"
    ],
    "tags": [
      "enterprise",
      "AI agents",
      "public",
      "Microsoft 365"
    ]
  },
  {
    "id": "salesforce-agentforce",
    "name": "Salesforce Agentforce",
    "category": "Enterprise AI Platform",
    "hq": "San Francisco, CA, USA",
    "lat": 37.7944,
    "lng": -122.396,
    "website": "https://salesforce.com/agentforce",
    "founded": 2024,
    "employees": "70,000+ (Salesforce)",
    "stage": "Public (NYSE: CRM)",
    "description": "Salesforce's autonomous AI agent platform for sales, service, marketing, and commerce automation.",
    "newest_products": [
      {
        "name": "Agentforce 2.0",
        "url": "https://salesforce.com/agentforce",
        "desc": "Autonomous agents across all business functions"
      },
      {
        "name": "Einstein Copilot",
        "url": "https://salesforce.com/einstein",
        "desc": "AI assistant embedded in Salesforce CRM"
      },
      {
        "name": "Data Cloud",
        "url": "https://salesforce.com/data-cloud",
        "desc": "Real-time data platform powering agent decisions"
      }
    ],
    "funding": [
      {
        "round": "Market Cap",
        "amount": "~$250B",
        "date": "2024",
        "source": "NYSE"
      },
      {
        "round": "Slack Acquisition",
        "amount": "$27.7B",
        "date": "2021",
        "source": "Salesforce"
      }
    ],
    "latest_valuation": "~$250B market cap",
    "key_notes": "150,000+ customers, GA Oct 2024, massive CRM distribution advantage",
    "regions": [
      "Global"
    ],
    "tags": [
      "enterprise",
      "CRM",
      "AI agents",
      "public"
    ]
  },
  {
    "id": "openai",
    "name": "OpenAI",
    "category": "Foundation AI / Agents",
    "hq": "San Francisco, CA, USA",
    "lat": 37.79,
    "lng": -122.4,
    "website": "https://openai.com",
    "founded": 2015,
    "employees": "3,000+",
    "stage": "Private",
    "description": "Creator of GPT-4, ChatGPT, and Operator \u2014 the dominant AI foundation powering most AI products.",
    "newest_products": [
      {
        "name": "Operator",
        "url": "https://openai.com/operator",
        "desc": "AI agent that browses the web and completes tasks autonomously"
      },
      {
        "name": "GPT-4o",
        "url": "https://openai.com/gpt-4o",
        "desc": "Multimodal model with vision, voice, and reasoning"
      },
      {
        "name": "Responses API",
        "url": "https://platform.openai.com/docs/api-reference/responses",
        "desc": "Stateful API for building AI agents with built-in tools"
      }
    ],
    "funding": [
      {
        "round": "Series G",
        "amount": "$40B",
        "date": "Mar 2025",
        "source": "SoftBank, Microsoft"
      },
      {
        "round": "Series F",
        "amount": "$6.6B",
        "date": "Oct 2024",
        "source": "Thrive Capital, Microsoft"
      }
    ],
    "latest_valuation": "$300B (Mar 2025)",
    "key_notes": "$300B valuation, 300M+ weekly users, Operator competes directly with IRIS",
    "regions": [
      "Global"
    ],
    "tags": [
      "foundation model",
      "AI agents",
      "browser automation",
      "voice"
    ]
  },
  {
    "id": "anthropic",
    "name": "Anthropic",
    "category": "Foundation AI / Agents",
    "hq": "San Francisco, CA, USA",
    "lat": 37.785,
    "lng": -122.405,
    "website": "https://anthropic.com",
    "founded": 2021,
    "employees": "1,000+",
    "stage": "Private",
    "description": "AI safety company building Claude \u2014 the leading enterprise AI assistant with 200K context window.",
    "newest_products": [
      {
        "name": "Claude 3.5 Sonnet",
        "url": "https://anthropic.com/claude",
        "desc": "State-of-the-art reasoning model with computer use"
      },
      {
        "name": "Claude Computer Use",
        "url": "https://anthropic.com/computer-use",
        "desc": "AI that controls computers like a human operator"
      },
      {
        "name": "Claude Enterprise",
        "url": "https://anthropic.com/enterprise",
        "desc": "500K context, SSO, GitHub integration"
      }
    ],
    "funding": [
      {
        "round": "Series G",
        "amount": "$30B",
        "date": "2024",
        "source": "Google, Amazon"
      },
      {
        "round": "Series F",
        "amount": "$4B",
        "date": "Apr 2024",
        "source": "Amazon"
      }
    ],
    "latest_valuation": "$61B (2024)",
    "key_notes": "Claude Computer Use directly competes, $61B valuation, Google+Amazon backed",
    "regions": [
      "Global"
    ],
    "tags": [
      "foundation model",
      "computer use",
      "enterprise",
      "AI safety"
    ]
  },
  {
    "id": "relevance-ai",
    "name": "Relevance AI",
    "category": "AI Workforce Platform",
    "hq": "Sydney, Australia",
    "lat": -33.8688,
    "lng": 151.2093,
    "website": "https://relevanceai.com",
    "founded": 2020,
    "employees": "100+",
    "stage": "Series B",
    "description": "No-code AI workforce platform \u2014 build, deploy, and manage teams of AI agents without coding.",
    "newest_products": [
      {
        "name": "AI Workforce",
        "url": "https://relevanceai.com/ai-workforce",
        "desc": "Deploy teams of AI agents as a digital workforce"
      },
      {
        "name": "AI Tools Builder",
        "url": "https://relevanceai.com/tools",
        "desc": "No-code builder for custom AI tools and agents"
      },
      {
        "name": "BDR Agent",
        "url": "https://relevanceai.com/bdr-agent",
        "desc": "AI sales development rep agent"
      }
    ],
    "funding": [
      {
        "round": "Series B",
        "amount": "$24M",
        "date": "2025",
        "source": "Bessemer Venture Partners"
      },
      {
        "round": "Series A",
        "amount": "$10M",
        "date": "2023",
        "source": "King River Capital"
      }
    ],
    "latest_valuation": "~$150M (2025)",
    "key_notes": "No-code AI workforce, strong in Australia/APAC, Bessemer-backed",
    "regions": [
      "APAC",
      "Global"
    ],
    "tags": [
      "no-code",
      "AI workforce",
      "multi-agent",
      "enterprise"
    ]
  },
  {
    "id": "temporal",
    "name": "Temporal",
    "category": "AI Orchestration / Durable Execution",
    "hq": "Bellevue, WA, USA",
    "lat": 47.6101,
    "lng": -122.2015,
    "website": "https://temporal.io",
    "founded": 2019,
    "employees": "300+",
    "stage": "Series D",
    "description": "Durable execution platform for building reliable, long-running AI agents and workflows at scale.",
    "newest_products": [
      {
        "name": "Temporal Cloud",
        "url": "https://temporal.io/cloud",
        "desc": "Managed durable workflow execution at scale"
      },
      {
        "name": "Temporal AI",
        "url": "https://temporal.io/ai",
        "desc": "AI agent orchestration with durable execution"
      },
      {
        "name": "Nexus",
        "url": "https://temporal.io/nexus",
        "desc": "Cross-namespace service registry for agent coordination"
      }
    ],
    "funding": [
      {
        "round": "Series D",
        "amount": "$300M",
        "date": "Feb 2026",
        "source": "a16z"
      },
      {
        "round": "Secondary",
        "amount": "$105M",
        "date": "2025",
        "source": "GIC"
      }
    ],
    "latest_valuation": "$5B (Feb 2026)",
    "key_notes": "$5B valuation, a16z-backed, powers Netflix/Snap/Stripe workflows, AI-native pivot",
    "regions": [
      "Global"
    ],
    "tags": [
      "orchestration",
      "durable execution",
      "AI agents",
      "developer"
    ]
  },
  {
    "id": "adept-ai",
    "name": "Adept AI",
    "category": "AI Agent / Computer Use",
    "hq": "San Francisco, CA, USA",
    "lat": 37.765,
    "lng": -122.41,
    "website": "https://adept.ai",
    "founded": 2022,
    "employees": "100+",
    "stage": "Acquired (Microsoft)",
    "description": "AI agent that learns to use software like a human \u2014 key team acquired by Microsoft in 2024.",
    "newest_products": [
      {
        "name": "ACT-2",
        "url": "https://adept.ai",
        "desc": "Multimodal model for computer use and software automation"
      },
      {
        "name": "Adept Fuyu",
        "url": "https://adept.ai/blog/fuyu-8b",
        "desc": "Open-source multimodal model for UI understanding"
      }
    ],
    "funding": [
      {
        "round": "Series B",
        "amount": "$350M",
        "date": "2023",
        "source": "General Catalyst, Spark Capital"
      },
      {
        "round": "Series A",
        "amount": "$65M",
        "date": "2022",
        "source": "General Catalyst"
      }
    ],
    "latest_valuation": "$1B (2023)",
    "key_notes": "Key team hired by Microsoft 2024, pioneered computer-use AI agents",
    "regions": [
      "Global"
    ],
    "tags": [
      "computer use",
      "AI agents",
      "acquired",
      "multimodal"
    ]
  },
  {
    "id": "multion",
    "name": "MultiOn",
    "category": "AI Agent / Browser Automation",
    "hq": "San Francisco, CA, USA",
    "lat": 37.775,
    "lng": -122.415,
    "website": "https://multion.ai",
    "founded": 2023,
    "employees": "30+",
    "stage": "Seed/Series A",
    "description": "AI agent platform for autonomous web browsing and task completion \u2014 API-first browser agent.",
    "newest_products": [
      {
        "name": "MultiOn API",
        "url": "https://multion.ai/api",
        "desc": "API for embedding autonomous browser agents"
      },
      {
        "name": "MultiOn Agent",
        "url": "https://multion.ai",
        "desc": "Personal AI agent for web tasks"
      },
      {
        "name": "Agent Q",
        "url": "https://multion.ai/blog/agent-q",
        "desc": "Self-improving agent with Monte Carlo tree search"
      }
    ],
    "funding": [
      {
        "round": "Series A",
        "amount": "$20M",
        "date": "2024",
        "source": "General Catalyst, Nat Friedman"
      },
      {
        "round": "Seed",
        "amount": "$2.5M",
        "date": "2023",
        "source": "Various"
      }
    ],
    "latest_valuation": "~$100M (2024)",
    "key_notes": "Browser-use pioneer, API-first, Agent Q self-improvement research",
    "regions": [
      "Global"
    ],
    "tags": [
      "browser automation",
      "AI agents",
      "API",
      "web"
    ]
  },
  {
    "id": "orby-ai",
    "name": "Orby AI",
    "category": "AI Workflow Automation",
    "hq": "Mountain View, CA, USA",
    "lat": 37.3861,
    "lng": -122.0839,
    "website": "https://orby.ai",
    "founded": 2022,
    "employees": "50+",
    "stage": "Series A",
    "description": "Large Action Model (LAM) for enterprise workflow automation \u2014 learns from human demonstrations.",
    "newest_products": [
      {
        "name": "Large Action Model",
        "url": "https://orby.ai",
        "desc": "Foundation model trained on enterprise workflow actions"
      },
      {
        "name": "Orby Automation",
        "url": "https://orby.ai/product",
        "desc": "AI-powered process automation from recorded demos"
      }
    ],
    "funding": [
      {
        "round": "Series A",
        "amount": "$30M",
        "date": "Jun 2024",
        "source": "NEA, Wing VC, WndrCo"
      }
    ],
    "latest_valuation": "~$150M (2024)",
    "key_notes": "First Large Action Model, learns from human demos, NEA-backed",
    "regions": [
      "North America"
    ],
    "tags": [
      "LAM",
      "workflow automation",
      "enterprise",
      "AI"
    ]
  },
  {
    "id": "lindy-ai",
    "name": "Lindy AI",
    "category": "AI Automation Platform",
    "hq": "San Francisco, CA, USA",
    "lat": 37.78,
    "lng": -122.4,
    "website": "https://lindy.ai",
    "founded": 2023,
    "employees": "50+",
    "stage": "Series B",
    "description": "Personal and enterprise AI assistant that automates workflows via natural language \u2014 no coding required.",
    "newest_products": [
      {
        "name": "Lindy Agents",
        "url": "https://lindy.ai",
        "desc": "AI agents for email, scheduling, CRM, and research"
      },
      {
        "name": "Lindy Medical Scribe",
        "url": "https://lindy.ai/medical-scribe",
        "desc": "AI scribe that converts patient visits to EMR notes"
      },
      {
        "name": "Lindy Teams",
        "url": "https://lindy.ai/teams",
        "desc": "Multi-agent collaboration for business workflows"
      }
    ],
    "funding": [
      {
        "round": "Series B",
        "amount": "~$50M total",
        "date": "2024-2025",
        "source": "Battery Ventures"
      },
      {
        "round": "Series A",
        "amount": "$10.6M",
        "date": "2023",
        "source": "a16z"
      }
    ],
    "latest_valuation": "~$200M (est.)",
    "key_notes": "Natural language automation, medical scribe vertical, a16z + Battery backed",
    "regions": [
      "Global"
    ],
    "tags": [
      "no-code",
      "AI assistant",
      "workflow",
      "voice"
    ]
  },
  {
    "id": "aisera",
    "name": "Aisera",
    "category": "Enterprise AI Automation",
    "hq": "Palo Alto, CA, USA",
    "lat": 37.4419,
    "lng": -122.143,
    "website": "https://aisera.com",
    "founded": 2017,
    "employees": "500+",
    "stage": "Series D",
    "description": "AI service management platform with domain-specific LLMs, AI copilots, and agentic automation for IT/HR/CS.",
    "newest_products": [
      {
        "name": "AiseraGPT",
        "url": "https://aisera.com/products/aisera-gpt",
        "desc": "Enterprise LLM with ITSM/HR/CS specialization"
      },
      {
        "name": "AI Copilot",
        "url": "https://aisera.com/products/ai-copilot",
        "desc": "Employee-facing AI assistant for IT and HR"
      },
      {
        "name": "Agentic AI Platform",
        "url": "https://aisera.com/agentic-ai",
        "desc": "Autonomous agents for enterprise service management"
      }
    ],
    "funding": [
      {
        "round": "Series D",
        "amount": "$90M",
        "date": "2023",
        "source": "Goldman Sachs, Icon Ventures"
      },
      {
        "round": "Series C",
        "amount": "$50M",
        "date": "2022",
        "source": "Thoma Bravo"
      }
    ],
    "latest_valuation": "~$500M (2023)",
    "key_notes": "Enterprise ITSM focus, AiseraGPT, Goldman Sachs backed, 100+ enterprise customers",
    "regions": [
      "North America",
      "Europe"
    ],
    "tags": [
      "enterprise",
      "ITSM",
      "AI copilot",
      "agentic"
    ]
  },
  {
    "id": "servicenow",
    "name": "ServiceNow",
    "category": "Enterprise AI Platform",
    "hq": "Santa Clara, CA, USA",
    "lat": 37.3541,
    "lng": -121.9552,
    "website": "https://servicenow.com",
    "founded": 2004,
    "employees": "22,000+",
    "stage": "Public (NYSE: NOW)",
    "description": "Enterprise workflow platform with AI Control Tower and AI Agent Fabric for orchestrating intelligent agents.",
    "newest_products": [
      {
        "name": "AI Control Tower",
        "url": "https://servicenow.com/ai",
        "desc": "Centralized management for enterprise AI agents"
      },
      {
        "name": "AI Agent Fabric",
        "url": "https://servicenow.com/ai-agent-fabric",
        "desc": "Orchestrate and scale AI agents across enterprise"
      },
      {
        "name": "Now Assist",
        "url": "https://servicenow.com/now-assist",
        "desc": "Generative AI assistant across ServiceNow platform"
      }
    ],
    "funding": [
      {
        "round": "Market Cap",
        "amount": "~$200B",
        "date": "2024",
        "source": "NYSE"
      },
      {
        "round": "Public",
        "amount": "IPO 2012",
        "date": "2012",
        "source": "NYSE"
      }
    ],
    "latest_valuation": "~$200B market cap",
    "key_notes": "$10B+ ARR, AI Agent Fabric for orchestration, 85% of Fortune 500 customers",
    "regions": [
      "Global"
    ],
    "tags": [
      "enterprise",
      "ITSM",
      "AI orchestration",
      "public"
    ]
  },
  {
    "id": "cohere",
    "name": "Cohere",
    "category": "Enterprise AI / LLM",
    "hq": "Toronto, Canada",
    "lat": 43.6532,
    "lng": -79.3832,
    "website": "https://cohere.com",
    "founded": 2019,
    "employees": "500+",
    "stage": "Series D",
    "description": "Enterprise-focused LLM platform with on-prem deployment, RAG, and AI agent capabilities.",
    "newest_products": [
      {
        "name": "Command R+",
        "url": "https://cohere.com/command",
        "desc": "Enterprise RAG and multi-step agent model"
      },
      {
        "name": "Cohere Toolkit",
        "url": "https://cohere.com/toolkit",
        "desc": "Open-source enterprise AI deployment framework"
      },
      {
        "name": "North",
        "url": "https://cohere.com/north",
        "desc": "Enterprise AI assistant for knowledge work"
      }
    ],
    "funding": [
      {
        "round": "Series D",
        "amount": "$500M+",
        "date": "2024",
        "source": "Nvidia, Salesforce, Oracle"
      },
      {
        "round": "Series C",
        "amount": "$270M",
        "date": "2023",
        "source": "Inovia, NVIDIA"
      }
    ],
    "latest_valuation": "$5.5B (2024)",
    "key_notes": "Enterprise-only, on-prem deployment, Nvidia/Salesforce backed, Canadian unicorn",
    "regions": [
      "North America",
      "Europe"
    ],
    "tags": [
      "LLM",
      "enterprise",
      "RAG",
      "on-prem"
    ]
  },
  {
    "id": "autogen",
    "name": "AutoGen (Microsoft Research)",
    "category": "AI Agent Framework",
    "hq": "Redmond, WA, USA",
    "lat": 47.674,
    "lng": -122.1215,
    "website": "https://microsoft.github.io/autogen",
    "founded": 2023,
    "employees": "N/A (Open Source)",
    "stage": "Open Source",
    "description": "Microsoft's open-source multi-agent conversation framework for building complex AI agent systems.",
    "newest_products": [
      {
        "name": "AutoGen 0.4",
        "url": "https://microsoft.github.io/autogen",
        "desc": "Async, event-driven multi-agent framework"
      },
      {
        "name": "AutoGen Studio",
        "url": "https://microsoft.github.io/autogen/docs/autogen-studio",
        "desc": "No-code UI for building AutoGen workflows"
      }
    ],
    "funding": [
      {
        "round": "Microsoft R&D",
        "amount": "N/A",
        "date": "2023",
        "source": "Microsoft Research"
      }
    ],
    "latest_valuation": "N/A (Open Source)",
    "key_notes": "Most starred AI agent repo, async event-driven v0.4, Microsoft-backed",
    "regions": [
      "Global"
    ],
    "tags": [
      "open-source",
      "multi-agent",
      "framework",
      "Microsoft"
    ]
  },
  {
    "id": "cognosys",
    "name": "Cognosys",
    "category": "AI Agent Platform",
    "hq": "San Francisco, CA, USA",
    "lat": 37.78,
    "lng": -122.41,
    "website": "https://cognosys.ai",
    "founded": 2023,
    "employees": "20+",
    "stage": "Seed",
    "description": "AI agent platform that decomposes complex goals into executable sub-tasks with web research and tool use.",
    "newest_products": [
      {
        "name": "Cognosys Agent",
        "url": "https://cognosys.ai",
        "desc": "Goal-oriented AI agent with web search and tool use"
      },
      {
        "name": "Enterprise API",
        "url": "https://cognosys.ai/enterprise",
        "desc": "API for embedding AI agents in enterprise workflows"
      }
    ],
    "funding": [
      {
        "round": "Seed",
        "amount": "$2M",
        "date": "May 2023",
        "source": "Google Ventures (GV)"
      }
    ],
    "latest_valuation": "~$20M (2023)",
    "key_notes": "Google Ventures backed, early autonomous agent pioneer, goal decomposition",
    "regions": [
      "Global"
    ],
    "tags": [
      "AI agents",
      "goal-oriented",
      "seed",
      "web research"
    ]
  },
  {
    "id": "mimica",
    "name": "Mimica",
    "category": "AI Process Learning",
    "hq": "London, UK",
    "lat": 51.5074,
    "lng": -0.1278,
    "website": "https://mimica.ai",
    "founded": 2018,
    "employees": "100+",
    "stage": "Series B",
    "description": "AI that learns from watching humans work \u2014 records processes and builds automation automatically.",
    "newest_products": [
      {
        "name": "Mim Recorder",
        "url": "https://mimica.ai/mim-recorder",
        "desc": "Records human work to build process maps and automation"
      },
      {
        "name": "Mim Automate",
        "url": "https://mimica.ai/mim-automate",
        "desc": "Auto-generates RPA bots from recorded processes"
      }
    ],
    "funding": [
      {
        "round": "Series B",
        "amount": "$26.2M",
        "date": "Sep 2025",
        "source": "Accel"
      },
      {
        "round": "Series A",
        "amount": "$14M",
        "date": "2022",
        "source": "Accel"
      }
    ],
    "latest_valuation": "~$150M (2025)",
    "key_notes": "Process mining from observation, Accel-backed, London-based, RPA auto-generation",
    "regions": [
      "Europe",
      "North America"
    ],
    "tags": [
      "process mining",
      "RPA",
      "AI learning",
      "automation"
    ]
  },
  {
    "id": "cassidy",
    "name": "Cassidy AI",
    "category": "AI Workflow Automation",
    "hq": "New York, NY, USA",
    "lat": 40.758,
    "lng": -73.9855,
    "website": "https://cassidy.ai",
    "founded": 2023,
    "employees": "30+",
    "stage": "Seed/Series A",
    "description": "AI-powered business workflow automation \u2014 connect your tools, build AI assistants, automate repetitive tasks.",
    "newest_products": [
      {
        "name": "Cassidy Workflows",
        "url": "https://cassidy.ai/workflows",
        "desc": "AI-powered workflow builder with 100+ integrations"
      },
      {
        "name": "Cassidy Assistant",
        "url": "https://cassidy.ai",
        "desc": "Company-aware AI assistant for teams"
      }
    ],
    "funding": [
      {
        "round": "Series A",
        "amount": "$10M",
        "date": "Sep 2024",
        "source": "Various"
      }
    ],
    "latest_valuation": "~$50M (2024)",
    "key_notes": "Fast-growing SMB automation, company knowledge base AI, 100+ integrations",
    "regions": [
      "North America"
    ],
    "tags": [
      "workflow",
      "AI assistant",
      "SMB",
      "no-code"
    ]
  }
];

export const CATEGORIES = [...new Set(COMPETITORS.map(c => c.category))].sort();
export const REGIONS = [...new Set(COMPETITORS.flatMap(c => c.regions))].sort();
export const STAGES = [...new Set(COMPETITORS.map(c => c.stage))].sort();
