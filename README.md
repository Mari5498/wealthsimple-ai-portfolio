# WealthSimple AI Portfolio Chat

> ⚠️ **Disclaimer**: This is a demo implementation built as part of my **"Build Features For Companies Until They Hire Me"** series. This project was vibecoded for demonstration purposes and is not affiliated with or endorsed by Wealthsimple.

## What is this?

A React-based prototype showcasing an AI-powered portfolio chat feature for Wealthsimple. Users can have natural conversations with an AI assistant that has access to their portfolio data for personalized financial insights.

**Built using Wealthsimple's actual tech stack** (React, TypeScript, GraphQL) to demonstrate how this feature could integrate into their existing codebase.

**This is a proof-of-concept demo** — it uses mock data and pattern-matched responses to demonstrate what a real implementation could look like.

## Demo Features

- 📱 Mobile-first UI styled to match Wealthsimple's design language
- 💬 AI chat interface with portfolio-aware responses
- 📊 Mock portfolio data with holdings, accounts, and performance metrics
- 🎨 Dark theme with Wealthsimple's color palette

## Tech Stack

Built to match Wealthsimple's production stack:

| Technology | Wealthsimple Uses | This Demo |
|------------|:-----------------:|:---------:|
| React 18 | ✓ | ✓ |
| TypeScript | ✓ | ✓ |
| GraphQL | ✓ | ✓ |
| Yarn | ✓ | ✓ |
| Tailwind CSS | — | ✓ (for rapid prototyping) |
| Vite | — | ✓ (build tool) |

## Running the Demo

```bash
# Install dependencies
yarn install

# Start the dev server
yarn dev

# Open http://localhost:5173
```

## Enterprise Design Documentation

While this demo is vibecoded, I've included design documentation outlining what an enterprise-grade implementation would look like:

- [**DESIGN_DOC_AI_PRIVACY.md**](./DESIGN_DOC_AI_PRIVACY.md) — Privacy architecture for integrating AI with sensitive financial data
- [**PLAN.md**](./PLAN.md) — Technical planning document with phased implementation approach

These docs cover considerations like:
- Data privacy and PII handling
- Authentication and authorization
- Rate limiting and abuse prevention
- Production-ready architecture patterns

## About the Series

I build feature prototypes for companies I'd love to work for. The goal is to demonstrate both technical ability and product thinking — showing not just that I *can* build something, but that I understand *what* to build and *why*.

---

**Built with ☕ and curiosity**
