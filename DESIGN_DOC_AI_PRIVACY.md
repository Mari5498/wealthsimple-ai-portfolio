# Design Document: Privacy-Preserving AI Integration for Fintech

## Executive Summary

Financial companies face a unique challenge when integrating AI assistants: **users expect personalized insights, but sending raw financial data to third-party AI providers creates significant privacy, regulatory, and security risks.**

This document outlines a production-ready architecture for integrating LLM-based AI features within an enterprise fintech context while protecting user data.

---

## The Problem

### Why This Matters

When a user asks "How is my portfolio doing?", the naive implementation sends their entire portfolio to an external AI API:

```
User Query: "How is my portfolio doing?"

❌ Naive Approach (sends to OpenAI/Anthropic):
{
  "user_id": "usr_12345",
  "name": "John Smith",
  "sin": "123-456-789",
  "holdings": [
    {"symbol": "AAPL", "shares": 150, "value": 28500},
    {"symbol": "NVDA", "shares": 50, "value": 67000}
  ],
  "total_value": 95500
}
```

### Risks of the Naive Approach

| Risk Category | Description |
|--------------|-------------|
| **Regulatory** | Violates PIPEDA, GDPR, SOC2 requirements for data minimization |
| **Data Residency** | User data may be processed/stored in non-compliant jurisdictions |
| **Third-Party Trust** | AI provider could be breached, training on user data, or compelled to disclose |
| **Aggregation Risk** | AI provider accumulates financial profiles across millions of users |
| **Audit Trail** | No visibility into what data was sent or how it was processed |

---

## Proposed Architecture: "Retrieval-Augmented Privacy" (RAP)

### Core Principle

**Never send identifiable financial data to external AI. Instead, compute insights locally and send only anonymized summaries or natural language descriptions.**

### Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        USER DEVICE                               │
│  ┌─────────────┐                                                │
│  │  User Query │                                                │
│  └──────┬──────┘                                                │
└─────────┼───────────────────────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────────────────────────┐
│                    WEALTHSIMPLE BACKEND                          │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │                 AI GATEWAY SERVICE                        │   │
│  │                                                           │   │
│  │  1. Parse user intent (local classification)              │   │
│  │  2. Fetch relevant data from internal DBs                 │   │
│  │  3. Compute analytics locally (returns, allocations)      │   │
│  │  4. Generate ANONYMIZED context summary                   │   │
│  │  5. Send sanitized prompt to LLM                          │   │
│  │  6. Receive response, inject real values, return to user  │   │
│  │                                                           │   │
│  └──────────────────────────────────────────────────────────┘   │
│           │                              │                       │
│           ▼                              ▼                       │
│  ┌─────────────────┐          ┌─────────────────────────┐       │
│  │ Portfolio DB    │          │  Analytics Engine       │       │
│  │ (Real Data)     │          │  (Local Computation)    │       │
│  └─────────────────┘          └─────────────────────────┘       │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
          │
          │ Sanitized prompt only
          ▼
┌─────────────────────────────────────────────────────────────────┐
│                    EXTERNAL LLM (Claude/GPT)                     │
│                                                                  │
│  Receives:                                                       │
│  - User intent (not raw query)                                  │
│  - Anonymized portfolio description                             │
│  - Pre-computed analytics (percentages, not dollar values)      │
│  - NO: names, account numbers, exact values, PII                │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Implementation Strategies

### Strategy 1: Template-Based Anonymization

The AI Gateway transforms user data into anonymized natural language before sending to the LLM.

**Before (Raw Data):**
```json
{
  "user": "John Smith",
  "portfolio_value": 95500,
  "holdings": [
    {"symbol": "AAPL", "shares": 150, "value": 28500, "gain": 12.5},
    {"symbol": "NVDA", "shares": 50, "value": 67000, "gain": 45.2}
  ]
}
```

**After (Anonymized Context Sent to LLM):**
```
The user has a growth-oriented portfolio with 2 holdings:
- Holding A: Large-cap tech, 30% of portfolio, +12.5% gain
- Holding B: Large-cap semiconductor, 70% of portfolio, +45.2% gain

Overall portfolio performance: +32% YTD
Risk profile: High (concentrated in technology sector)
```

The LLM responds with generic analysis. The AI Gateway then **re-hydrates** the response with actual ticker symbols and values before returning to the user.

### Strategy 2: Local Intent Classification + Structured Retrieval

Use a small, locally-hosted model (or rule-based system) to classify user intent, then fetch pre-computed insights.

```
User: "What's my best performing stock?"

1. LOCAL CLASSIFIER → Intent: "top_performer"

2. LOCAL QUERY →
   SELECT symbol, gain_pct
   FROM holdings
   WHERE user_id = ?
   ORDER BY gain_pct DESC
   LIMIT 1

3. LOCAL TEMPLATE → "Your best performer is {symbol} at +{gain}%"

4. LLM CALL (optional) → Only for complex follow-ups requiring reasoning
```

**Benefit:** Most queries never hit the external LLM at all.

### Strategy 3: Differential Privacy for Aggregate Insights

When the AI needs to reason about portfolio characteristics, apply differential privacy:

```python
# Instead of sending exact values:
portfolio_value = 95500

# Send a noised range:
noise = laplace_noise(scale=5000)
portfolio_range = "90k-100k"  # Or just "mid-five-figures"
```

### Strategy 4: Self-Hosted LLM for Sensitive Operations

For queries requiring detailed financial reasoning, route to a self-hosted model within WealthSimple's infrastructure:

```
┌────────────────────────────────────────────┐
│           QUERY ROUTER                      │
│                                            │
│  Simple queries ──────► External LLM       │
│  (general finance questions)               │
│                                            │
│  Portfolio-specific ──► Self-hosted LLM    │
│  (user data involved)   (Llama/Mistral)    │
│                                            │
└────────────────────────────────────────────┘
```

---

## Data Classification Framework

### What CAN be sent to external LLM:

| Data Type | Example | Rationale |
|-----------|---------|-----------|
| User intent | "wants portfolio analysis" | No PII |
| Anonymized allocations | "60% equities, 40% bonds" | Percentages only |
| Public market data | "AAPL is up 2% today" | Publicly available |
| Generic questions | "What is a TFSA?" | Educational, no user data |
| Sentiment indicators | "user seems risk-averse" | Derived, not raw |

### What MUST NOT be sent to external LLM:

| Data Type | Example | Risk |
|-----------|---------|------|
| Dollar values | "$95,500 portfolio" | Financial profile |
| Share counts | "150 shares of AAPL" | Position sizing |
| Account numbers | "TFSA #12345" | Direct identifier |
| Transaction history | "Bought NVDA on Jan 15" | Behavioral pattern |
| User identity | Name, email, SIN | Direct PII |
| Exact timestamps | "Query at 2:34pm EST" | Behavioral fingerprint |

---

## Audit & Compliance

### Logging Requirements

Every AI interaction must log:

```json
{
  "request_id": "uuid",
  "timestamp": "2026-01-31T17:45:00Z",
  "user_id_hash": "sha256(user_id + salt)",
  "intent_classified": "portfolio_analysis",
  "data_sent_to_llm": {
    "pii_included": false,
    "dollar_values_included": false,
    "fields_sent": ["sector_allocation_pct", "risk_profile"]
  },
  "llm_provider": "anthropic",
  "model": "claude-3-sonnet",
  "response_tokens": 245
}
```

### User Consent & Transparency

- **Opt-in:** Users must explicitly enable AI features
- **Explainability:** "This insight was generated using AI. [Learn how we protect your data]"
- **Data access:** Users can request logs of what was sent to AI
- **Opt-out:** Easy toggle to disable AI features entirely

---

## Regulatory Alignment

| Regulation | Requirement | How This Architecture Complies |
|------------|-------------|-------------------------------|
| **PIPEDA** | Data minimization | Only anonymized summaries sent externally |
| **GDPR** | Right to explanation | Audit logs show exactly what was processed |
| **SOC2** | Access controls | AI Gateway enforces data classification |
| **OSFI B-13** | Third-party risk | Sensitive data never leaves WealthSimple infra |

---

## Trade-offs & Considerations

### What We Gain:
- Regulatory compliance by design
- User trust through transparency
- Reduced third-party risk exposure
- Audit trail for every AI interaction

### What We Trade:
- **Complexity:** More infrastructure to build and maintain
- **Latency:** Additional processing step before LLM call
- **AI Quality:** Anonymized context may reduce response quality
- **Cost:** Self-hosted LLM option requires GPU infrastructure

### Mitigation for Quality Loss:

The anonymization can be "lossy" - the LLM doesn't know the user holds AAPL specifically. To mitigate:

1. **Rich descriptions:** Instead of "Holding A", say "Large-cap tech company known for consumer devices and services"
2. **Pre-computed insights:** Do heavy analytics locally, use LLM only for natural language generation
3. **Hybrid approach:** Use external LLM for reasoning, self-hosted for data-heavy operations

---

## Recommended Implementation Phases

### Phase 1: Foundation (MVP)
- Build AI Gateway service
- Implement template-based anonymization
- Log all AI interactions
- Ship with conservative data classification (minimal data to LLM)

### Phase 2: Intelligence
- Add local intent classifier
- Build pre-computed insight library
- Reduce external LLM calls by 60-70%

### Phase 3: Scale
- Deploy self-hosted LLM for sensitive queries
- Implement differential privacy for aggregate stats
- Add real-time audit dashboard for compliance team

---

## Conclusion

Integrating AI into financial products isn't just a technical challenge—it's a trust challenge. Users are sharing their most sensitive financial information, and they deserve to know that information isn't being shipped to third parties.

This architecture provides a **privacy-by-design** approach that enables powerful AI features while maintaining the trust that fintech companies depend on. The key insight is that **the LLM doesn't need raw data to be useful**—it needs context, and that context can be carefully constructed to protect user privacy.

---

*Document Author: [Demo/Proposal]*
*Last Updated: January 2026*
*Status: Design Proposal*
