export type ChapterConfig = {
  id: string;
  title: string;
  summaryOneLiner: string;
  diagram: { type: 'svg' | 'png' | 'mermaid'; src: string };
  hoverInfo: string[];
  tools: string[];
  pricing: { costUSD: number; implHours: number };
  savings: { hoursPerWeek: number; dollarsPerYear: number };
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
      includedChapterIds: ['chapter-1', 'chapter-2'],
      priceUSD: 7500,
      description: 'Essential signal routing and assisted responses for lean teams.',
    },
    {
      tier: 'Growth',
      includedChapterIds: ['chapter-1', 'chapter-2', 'chapter-3'],
      priceUSD: 10500,
      description: 'Full journey with insights ledger and ROI instrumentation.',
    },
    {
      tier: 'Scale',
      includedChapterIds: ['chapter-1', 'chapter-2', 'chapter-3'],
      priceUSD: 14200,
      description: 'Includes enablement workshops, premium support, and rollout playbooks.',
    },
  ],
};
