export const pricingConfig = {
  botpress:  { base: 750, included: 1500, overage: 0.5 },
  zendesk:   { seatPerAgent: 165, aiResolution: 1.0 },
  intercom:  { seatPerAgent: 114, aiResolution: 0.99 },
};

export const toolContextLines = {
  fin:     "If you're evaluating Fin and wondering whether it'll handle your most complex support cases — here's what's different.",
  zendesk: "If you're on Zendesk AI and finding it's a separate configuration, a separate bill, and not delivering the deflection you expected — here's what's different.",
  both:    "If you're juggling Fin and a Zendesk AI add-on and still not getting the deflection rates you need — here's what's different.",
  other:   "If your current AI tool is handling a fraction of your tickets and you're not sure why it's not doing more — here's what's different.",
};

export const segments = {
  ceiling: {
    headline:    "AI support that handles your hardest tickets — live in days, at a fraction of the cost.",
    subheadline: "Live in days. No per-seat cost. No technical ceiling.",
    pillar1Title: "Works on your stack, live in days",
    pillar1Features: [
      {
        name:    "Non-intrusive integration",
        outcome: "Connects on top of your existing Zendesk, Intercom, or Freshdesk. No migration, no rip-and-replace. Your agents keep using what they know.",
      },
      {
        name:    "Live in days",
        outcome: "From contract to first ticket deflected in days, not months. Done-for-you implementation available if your ops resource is tied up in the queue.",
      },
      {
        name:    "Botpress Desk — full helpdesk included",
        outcome: "Start layered on your current helpdesk. Consolidate into Botpress Desk when you're ready — or never. Your call.",
      },
    ],
    ctaStep: "Demo focused on the ticket type you described — show you the ceiling breaking",
  },
  email: {
    headline:    "AI support and a full helpdesk. Day one. One platform.",
    subheadline: "No per-seat cost. Live in days. Skip the Zendesk phase entirely.",
    contextLine: "If you're about to buy a helpdesk and figure out AI later — here's why the sequence matters.",
    pillar1Title: "Helpdesk + AI, from day one",
    pillar1Features: [
      {
        name:    "Full helpdesk, out of the box",
        outcome: "Don't buy a helpdesk and then figure out AI six months later. Botpress Desk is a complete helpdesk with AI already built in — tickets, routing, analytics, agents.",
      },
      {
        name:    "Connects to your email inbox",
        outcome: "Migrate from your shared inbox without a disruptive project. Existing email threads carry over. Your team is live within days.",
      },
      {
        name:    "Done-for-you implementation",
        outcome: "No dedicated ops resource? We handle the full setup. You focus on the tickets, not the tooling.",
      },
    ],
    ctaStep: "Demo of the full helpdesk + AI workflow from a shared inbox starting point",
  },
};

export const pillar2Features = [
  {
    name:    "Handles the hard tickets",
    outcome: "Multi-step workflows, custom product logic, complex billing disputes. The tickets that Fin's architecture escalates — Botpress resolves.",
  },
  {
    name:    "Open integrations — 75+ native",
    outcome: "HubSpot, Salesforce, Zendesk, Linear, Slack, and more. AI gets more capable as it's wired deeper into your stack.",
  },
  {
    name:    "Agents never start cold",
    outcome: "Every escalated ticket arrives pre-enriched with account context. First reply is a resolution, not a question.",
  },
  {
    name:    "Multi-language, out of the box",
    outcome: "Tickets arrive in any language. Agents read and reply in their own. No configuration required.",
  },
];

export const pillar3Features = [
  {
    name:    "No per-seat cost",
    outcome: "Unlimited agents on the Team plan. Every hire doesn't grow your bill.",
  },
  {
    name:    "AI included — not a separate add-on",
    outcome: "Zendesk and Intercom bill for AI separately because they built it separately. Botpress was built with AI from the start.",
  },
  {
    name:    "Conversation-based pricing",
    outcome: "Automating more doesn't grow your bill. Deflecting tickets saves money — it doesn't create a new cost centre.",
  },
  {
    name:    "Predictable costs",
    outcome: 'Use the TCO calculator live in any call. The answer to "what will we pay?" is always a specific number, never "it depends."',
  },
];

export const proofPoints = [
  {
    metric:  "70%",
    context: "Deflection rate — from 2,400 to 850 daily interactions — on a 45,000-article knowledge base with complex white-label workflows.",
    source:  "Extendly — chose Botpress over Crew and Wordware for complexity at scale",
  },
  {
    metric:  "Days",
    context: '"Same day or same week to get up and running." Junior team members operational after 5–6 hours of onboarding — no lengthy implementation project.',
    source:  "Customer references, board due diligence 2026",
  },
  {
    metric:  "4.5 / 5",
    context: 'G2 rating across 481 reviews. "Created a complex use case that couldn\'t be solved for acceptable costs with other bot software."',
    source:  "G2 + Capterra, April 2026",
  },
];

// Shared steps; segment-specific step is inserted at index 2 by app.js
export const sharedCtaSteps = [
  "Connect your existing stack — we show you what your ticket mix looks like in Botpress",
  "We show you the exact cost for your team size — specific numbers, no guesswork",
  "If done-for-you implementation makes sense: scope that in the same call",
];

export const painMatches = [
  {
    keywords: ["escalat", "complex", "ceiling", "logic", "workflow"],
    feature:  "Multi-step workflows and custom logic — handles the tickets simpler AI tools escalate back to your team",
  },
  {
    keywords: ["fin", "intercom", "zendesk", "tool", "stack"],
    feature:  "Works on top of your existing stack — no rip-and-replace, no migration project",
  },
  {
    keywords: ["implement", "stall", "resource", "ops", "build"],
    feature:  "Done-for-you implementation — we handle the build, your team is live in days",
  },
  {
    keywords: ["cost", "price", "expensive", "seat", "bill"],
    feature:  "No per-seat cost — unlimited agents, AI included, predictable pricing that doesn't grow with every hire",
  },
  {
    keywords: ["deflect", "volume", "ticket", "automat"],
    feature:  "Higher deflection rates — handles the full range of ticket types, not just the easy ones",
  },
  {
    keywords: ["context", "cold", "handoff", "agent"],
    feature:  "Agents never start cold — every ticket arrives pre-enriched with account context and issue history",
  },
  {
    keywords: ["integrat", "crm", "hubspot", "salesforce", "connect"],
    feature:  "75+ native integrations — AI wired into every system your team uses, not isolated from your stack",
  },
];

export const painDefaults = [
  "Works on your existing stack — connected in hours, live in days",
  "Handles complex tickets that simpler AI tools can't — no ceiling on what you can build",
  "No per-seat cost — pricing that stays flat as your team grows",
];
