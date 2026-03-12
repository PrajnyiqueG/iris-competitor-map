# IRIS Competitor Intelligence Map

An interactive world map of 24+ competitors in the AI orchestration, automation, and labor automation space.

## Stack
- **Next.js 14** (App Router)
- **React Leaflet** + CartoDB dark tiles
- **Tailwind CSS**
- **TypeScript**

## Features
- Interactive dark-themed world map with custom markers
- Click/hover tooltips with full company details
- Sidebar with search, category filters, and company list
- Outbound links to company websites and product pages
- Funding rounds, product info, key notes per company
- Fully responsive

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

```bash
npx vercel --prod
```

Or connect GitHub repo to Vercel for auto-deploy.

## Dataset

Competitor data lives in `src/data/competitors.ts`. To update:
1. Edit the `COMPETITORS` array
2. Each entry has: `name, category, hq, lat, lng, website, founded, employees, stage, description, newest_products, funding, latest_valuation, key_notes, regions, tags`

## Competitors Included

| Company | Category | HQ |
|---------|----------|----|
| UiPath | RPA / Enterprise Automation | New York, NY |
| Automation Anywhere | RPA / Enterprise Automation | San Jose, CA |
| Microsoft Power Automate | Enterprise AI Automation | Redmond, WA |
| Zapier | Workflow Automation | San Francisco, CA |
| Make (Integromat) | Workflow Automation | Prague, CZ |
| n8n | AI Workflow Automation | Berlin, DE |
| LangChain | AI Agent Framework | San Francisco, CA |
| CrewAI | AI Agent Framework | San Francisco, CA |
| AutoGen (Microsoft) | AI Agent Framework | Redmond, WA |
| Relevance AI | AI Agent Platform | Sydney, AU |
| Lindy AI | AI Workforce Platform | San Francisco, CA |
| Beam AI | AI Workforce Platform | San Francisco, CA |
| Cognosys | AI Automation Platform | San Francisco, CA |
| Temporal | AI Orchestration / Durable Execution | San Francisco, CA |
| Bardeen | AI Agent / Browser Automation | San Francisco, CA |
| Browserbase | AI Agent / Browser Automation | San Francisco, CA |
| Anthropic | Foundation AI / Agents | San Francisco, CA |
| OpenAI | Foundation AI / Agents | San Francisco, CA |
| ServiceNow | Enterprise AI Platform | Santa Clara, CA |
| Salesforce Einstein | Enterprise AI Platform | San Francisco, CA |
| IBM watsonx | Enterprise AI / LLM | Armonk, NY |
| Cohere | Enterprise AI / LLM | Toronto, CA |
| Leapfrog AI | AI Process Learning | San Francisco, CA |
| Workato | AI Workflow Automation | Mountain View, CA |

## License

MIT
