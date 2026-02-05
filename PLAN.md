# WealthSimple AI Portfolio Chat - MVP Plan

## Overview
Build a React web app (styled like WealthSimple mobile) featuring an AI chat interface where users can talk to an AI assistant with direct access to their portfolio data for personalized financial insights.

## Tech Stack (Matching WealthSimple)

| Technology | WealthSimple Uses | Our MVP | Status |
|------------|-------------------|---------|--------|
| React 18 | ✓ | ✓ | Done |
| TypeScript | ✓ | ✓ | Done |
| Redux Toolkit | ✓ | ✗ | Not needed for MVP (using React hooks) |
| GraphQL | ✓ | ✗ | Using mock data |
| Tailwind CSS | - | ✓ | For rapid styling |
| Vite | - | ✓ | Build tool |
| Yarn | ✓ | ✓ | Package manager |

**Note:** For production, Redux would manage portfolio state and GraphQL would fetch real data from WealthSimple's APIs.

## UI Design Reference
Based on WealthSimple app screenshots:
- Dark theme: `#0A0A0A` background, `#1C1C1E` cards
- Green accent: `#57C84D` (positive values, borders)
- Red accent: `#FF3B30` (negative values)
- Rounded cards with 16px border radius
- Mobile-first viewport (max-width 430px centered)
- SF Pro Display/Text typography

---

## Current Implementation

### Landing Page (Home Screen)
- Header with bell, "Home" pill, gift, profile icons
- Total balance with privacy toggle (eye icon)
- Spend / Invest cards
- Holdings row with stock icons
- Accounts list (Chequing, TFSA, RRSP, Trading)
- Floating green chat button (bottom-right)
- Bottom navigation (Home, Search, Transfer, Activity)

### AI Chat Interface
- Back arrow to return home
- "AI Chat" header pill
- Scrollable message area with:
  - Welcome message with portfolio summary
  - User messages (green bubbles)
  - AI messages (dark card bubbles)
  - Portfolio cards embedded in responses
- Suggested prompt chips
- Input bar with send button

### Mock AI Responses
Pattern-matched responses with real portfolio data:

| User asks about | AI returns |
|----------------|------------|
| "portfolio" / "how am I doing" | Summary with total value, % change |
| "best" / "top performer" | Top performing holding with details |
| "worst" / "losing" | Underperforming holdings list |
| "sector" / "allocation" | Sector breakdown with progress bars |
| "strategy" | Investment strategy analysis |
| "costco" / stock fit | Whether stock fits user's strategy |

---

## Key Demo Conversation

**User:** "Describe what my investment strategy looks like based on my portfolio"

**AI Response:**
> Based on your holdings, your investment strategy appears to be **growth-oriented with a tech tilt**:
>
> **Strategy Profile:**
> - **48% Growth ETFs** (VFV, QQQ) - Betting on broad market growth
> - **39% Individual Tech** (NVDA, AAPL) - Higher conviction tech plays
> - **13% Speculative** (IREN, APLD) - High-risk AI infrastructure
>
> Your TFSA holds the growth ETFs (tax-efficient), while your Trading account has speculative picks. Smart tax positioning.

**User:** "Does investing in Costco fit into this strategy?"

**AI Response:**
> Costco (COST) would be a **diversification play** rather than a fit:
>
> - **Sector:** Consumer Staples (you're 0% currently)
> - **Style:** Defensive value vs your growth orientation
>
> **My take:** If you want to stay true to your strategy, COST isn't the best fit. But for risk reduction, it's solid.

---

## File Structure
```
wealthsimple-ai-portfolio/
├── src/
│   ├── components/
│   │   ├── Chat/
│   │   │   ├── ChatHeader.tsx
│   │   │   ├── ChatMessages.tsx
│   │   │   ├── ChatMessage.tsx
│   │   │   ├── ChatInput.tsx
│   │   │   └── SuggestedPrompts.tsx
│   │   ├── BottomNav.tsx
│   │   └── LandingPage.tsx
│   ├── data/
│   │   └── portfolio.ts
│   ├── hooks/
│   │   └── useChat.ts
│   ├── services/
│   │   └── mockAI.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── PLAN.md (this file)
├── DESIGN_DOC_AI_PRIVACY.md
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

---

## Running the Demo
```bash
cd wealthsimple-ai-portfolio
yarn install
yarn dev
# Open http://localhost:5173
```

---

## Future Enhancements (For Real Implementation)

### Phase 2: Real AI Integration
- Replace mockAI.ts with Claude API
- Streaming responses for real-time typing
- Conversation memory across messages

### Phase 3: Real Data
- GraphQL integration with WealthSimple APIs
- Redux Toolkit for state management
- Real-time portfolio updates

### Phase 4: Production Features
- Authentication/authorization
- Rate limiting for AI requests
- Analytics for common queries
- A/B testing the feature

### Privacy Architecture
See [DESIGN_DOC_AI_PRIVACY.md](./DESIGN_DOC_AI_PRIVACY.md) for enterprise-grade privacy considerations when integrating AI with financial data.