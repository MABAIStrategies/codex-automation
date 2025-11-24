export type ChapterConfig = {
  id: string;
  title: string;
  summaryOneLiner: string;
  diagram: { type: 'svg' | 'png' | 'mermaid'; src: string };
  hoverInfo: string[];
  tools: string[];
  pricing: { costUSD: number; implHours: number };
  savings: { hoursPerWeek: number; dollarsPerYear: number };
  preview?: {
    headline: string;
    detail: string;
    miniDemo: string;
  };
};

export type ROIConfig = {
  assumptions: string;
  sliders: { id: string; label: string; min: number; max: number; step: number; default: number }[];
  formulas: {
    annualValue: string;
    paybackWeeks: string;
    adoptionAdjustment: string;
  };
};

export type PackageConfig = {
  tier: string;
  includedChapterIds: string[];
  priceUSD: number;
  description: string;
};

export type PlaybookPreset = {
  id: string;
  name: string;
  description: string;
  roiInputs: Record<string, number>;
  packageTier?: string;
};

export type AutomationJourneyConfig = {
  brand: {
    companyName: string;
    logoUrl: string;
    colorScheme: { parchment: string; ink: string; gold: string };
  };
  viewer: { firstNamePlaceholder: string };
  chapters: ChapterConfig[];
  roi: ROIConfig;
  packages: PackageConfig[];
  playbooks: PlaybookPreset[];
};

export const automationJourneyConfig: AutomationJourneyConfig = {
  brand: {
    companyName: 'MAB AI Strategies LLC',
    logoUrl: '/assets/logo.svg',
    colorScheme: { parchment: '#F6E7C1', ink: '#2B1B0E', gold: '#D4AF37' },
  },
  viewer: { firstNamePlaceholder: '{{FIRST_NAME}}' },
  chapters: [
    {
      id: 'chapter-1',
      title: 'Chapter 1: Scout the Signal Path',
      summaryOneLiner: 'Centralize inbound client signals across email, CRM, and webhooks to trigger heroic automations.',
      diagram: { type: 'svg', src: '/assets/chapters/1.svg' },
      hoverInfo: ['Routes leads with context-aware tags', 'Prevents dropped handoffs while teams sleep'],
      tools: ['Webhook Gateway', 'CRM API', 'Notification Agent'],
      pricing: { costUSD: 2500, implHours: 6 },
      savings: { hoursPerWeek: 5, dollarsPerYear: 12000 },
      preview: {
        headline: 'Signals flow into one clean stream',
        detail: 'Auto-triage inbound across email, CRM, and webhooks with guardrails.',
        miniDemo: 'Animated marker pulses as signals converge into a single queue.',
      },
    },
    {
      id: 'chapter-2',
      title: 'Chapter 2: Quill of Rapid Replies',
      summaryOneLiner: 'Draft tailored responses with agent memory and send only when humans approve.',
      diagram: { type: 'svg', src: '/assets/chapters/2.svg' },
      hoverInfo: ['Cuts response latency by hours', 'Maintains brand-safe voice'],
      tools: ['Gmail', 'Knowledge Base', 'Guardrail LLM'],
      pricing: { costUSD: 3200, implHours: 7 },
      savings: { hoursPerWeek: 7, dollarsPerYear: 18000 },
      preview: {
        headline: 'Approve-ready drafts appear instantly',
        detail: 'Templates adapt tone to persona with optional human-in-the-loop approvals.',
        miniDemo: 'Feather quill draws lines into an envelope badge.',
      },
    },
    {
      id: 'chapter-3',
      title: 'Chapter 3: Ledger of Living Insights',
      summaryOneLiner: 'Auto-summarize calls, categorize intents, and update forecasts in real time.',
      diagram: { type: 'svg', src: '/assets/chapters/3.svg' },
      hoverInfo: ['Creates forecasting readiness', 'Reduces manual entry risk'],
      tools: ['Voice-to-Text', 'Sheets', 'Analytics Agent'],
      pricing: { costUSD: 3800, implHours: 8 },
      savings: { hoursPerWeek: 9, dollarsPerYear: 24000 },
      preview: {
        headline: 'Forecasts refresh as calls end',
        detail: 'Intent detection and rollups keep ops leaders aligned in real time.',
        miniDemo: 'Rising bars shimmer as a quill writes totals beneath.',
      },
    },
    {
      id: 'chapter-4',
      title: 'Chapter 4: The Capture — Estimating & Proposals',
      summaryOneLiner:
        'Collect voice-notes and material lists, price them against supplier APIs, and generate signable proposals without extra paper.',
      diagram: { type: 'svg', src: '/assets/chapters/4.svg' },
      hoverInfo: ['Mobile-friendly capture with validations', 'Automated pricing logic with markup controls'],
      tools: ['AI Processing Engine', 'Pricing APIs', 'DocuSign Integration'],
      pricing: { costUSD: 4200, implHours: 9 },
      savings: { hoursPerWeek: 8, dollarsPerYear: 26000 },
      preview: {
        headline: 'Capture every detail without paperwork',
        detail: 'Voice-notes and material lists transcribe into structured scope with instant markups.',
        miniDemo: 'A scroll unfurls while gold checkmarks appear on each line.',
      },
    },
    {
      id: 'chapter-5',
      title: 'Chapter 5: The Bridge — Dispatch & Work Orders',
      summaryOneLiner: 'Parse scope of work, sync contractors, and push clean work orders to mobile without paperwork bottlenecks.',
      diagram: { type: 'svg', src: '/assets/chapters/5.svg' },
      hoverInfo: ['Webhook listener with AI validation', 'Mobile sync keeps techs updated in real time'],
      tools: ['Webhook Listener', 'AI Processing', 'Mobile App Sync'],
      pricing: { costUSD: 4600, implHours: 10 },
      savings: { hoursPerWeek: 11, dollarsPerYear: 32000 },
      preview: {
        headline: 'Dispatch without bottlenecks',
        detail: 'AI validates scope, then pushes orders to every mobile device with sync status.',
        miniDemo: 'Horseshoe route lights up as riders depart toward nodes.',
      },
    },
    {
      id: 'chapter-6',
      title: 'Chapter 6: The Close — Billing & Collections',
      summaryOneLiner: 'Automate billing, tiered collections, and follow-ups with reminders tailored by invoice size.',
      diagram: { type: 'svg', src: '/assets/chapters/6.svg' },
      hoverInfo: ['Auto-billing with payment links', 'Tiered collection logic with reminders'],
      tools: ['Invoicing Bot', 'Collections Logic', 'Email + Payment APIs'],
      pricing: { costUSD: 4300, implHours: 9 },
      savings: { hoursPerWeek: 10, dollarsPerYear: 30000 },
      preview: {
        headline: 'Bill and collect with empathy',
        detail: 'Smart reminders adjust tone and cadence by invoice size and age.',
        miniDemo: 'Coins stack as a parchment seal stamps “Paid.”',
      },
    },
  ],
  roi: {
    assumptions:
      'Estimates assume a blended fully-loaded hourly rate, a 48-week operating year, and 70% initial adoption ramp that improves with enablement.',
    sliders: [
      { id: 'avgHourlyCost', label: 'Avg hourly cost', min: 20, max: 200, step: 5, default: 65 },
      { id: 'hoursSavedPerWeek', label: 'Hours saved per week', min: 1, max: 100, step: 1, default: 10 },
      { id: 'automationUptakeRate', label: 'Adoption rate (%)', min: 10, max: 100, step: 5, default: 70 },
    ],
    formulas: {
      annualValue: 'annualValue = avgHourlyCost * hoursSavedPerWeek * 48 * (automationUptakeRate/100)',
      paybackWeeks: 'paybackWeeks = (packageCost / (avgHourlyCost * hoursSavedPerWeek))',
      adoptionAdjustment: 'adoptionAdj = value * (automationUptakeRate/100)',
    },
  },
  packages: [
    {
      tier: 'Core',
      includedChapterIds: ['chapter-1', 'chapter-2', 'chapter-4'],
      priceUSD: 8200,
      description: 'Signal routing, rapid replies, and paperless estimating for lean teams.',
    },
    {
      tier: 'Growth',
      includedChapterIds: ['chapter-1', 'chapter-2', 'chapter-3', 'chapter-4', 'chapter-5'],
      priceUSD: 12900,
      description: 'Full journey through insights plus dispatch orchestration.',
    },
    {
      tier: 'Scale',
      includedChapterIds: ['chapter-1', 'chapter-2', 'chapter-3', 'chapter-4', 'chapter-5', 'chapter-6'],
      priceUSD: 16800,
      description: 'Adds collections automation with premium support, enablement, and rollout playbooks.',
    },
  ],
  playbooks: [
    {
      id: 'field-ops',
      name: 'Field Ops Precision',
      description: 'Prioritize dispatch, work orders, and collections with balanced ROI.',
      roiInputs: { avgHourlyCost: 85, hoursSavedPerWeek: 16, automationUptakeRate: 80 },
      packageTier: 'Scale',
    },
    {
      id: 'supportdesk',
      name: 'Support Desk Velocity',
      description: 'Lean into rapid replies plus insight ledger for faster resolutions.',
      roiInputs: { avgHourlyCost: 60, hoursSavedPerWeek: 12, automationUptakeRate: 75 },
      packageTier: 'Growth',
    },
    {
      id: 'finance-forward',
      name: 'Finance Forward',
      description: 'Maximize capture-to-cash efficiency across proposals and billing.',
      roiInputs: { avgHourlyCost: 95, hoursSavedPerWeek: 18, automationUptakeRate: 82 },
      packageTier: 'Scale',
    },
  ],
};
