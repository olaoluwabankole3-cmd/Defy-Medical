import { BenefitItem, WorkflowStep, Testimonial } from './types';

export const BENEFITS_DATA: BenefitItem[] = [
  {
    id: 'declutter',
    title: 'Unified Digital Intake Architecture',
    description: 'Replaces text-heavy legacy onboarding documents and PDF-based forms with an elite, intuitive digital sign-up flow. Specifically designed to eliminate paperwork drop-off and capture modern, high-intent traffic.',
    badge: 'Operational Efficiency',
    icon: 'Columns4',
    comparisonBefore: 'High drop-out rates during multi-step manual onboarding. Long delays and complex forms cause patients to abandon the signup funnel entirely.',
    comparisonAfter: 'Streamlined multi-step digital intake. Beautiful interactive guides reduce friction and capture patients immediately to maximize conversion rates.',
    mockScreen: 'declutter'
  },
  {
    id: 'accessibility',
    title: 'Asynchronous Care Delivery Bridge',
    description: 'A high-fidelity patient portal framework that smoothly routes complex diagnostic lab results and medical histories straight to your extensive nursing and physician networks, cutting manual admin friction in half.',
    badge: 'Seamless Convenience',
    icon: 'Clock',
    comparisonBefore: 'Inconvenient pharmacy counter interactions and public phone calls. Disorganized tracking leaves patients unsure about their active prescription status.',
    comparisonAfter: 'Discreet and secure digital dashboard. Patients track active protocols and manage automated refills privately at any time with total security.',
    mockScreen: 'portal'
  },
  {
    id: 'adherence',
    title: 'Multi-Protocol Script Retention',
    description: 'A dynamic frontend layout built to systematically manage recurring high-ticket protocols—including HRT, specialized peptides, and automated script refill notifications—maximizing patient retention and LTV.',
    badge: 'Clinical Success',
    icon: 'BellRing',
    comparisonBefore: 'Disjointed follow-ups lead to treatment abandonment. Patients lose track of their wellness cycles, and subscriber drop-offs erode long-term customer value.',
    comparisonAfter: 'Predictive retention system automatically coordinates refills and schedules recurring protocols, boosting patient compliance and extending lifetime value.',
    mockScreen: 'adherence'
  }
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 1,
    phase: 'Step 01: Onboarding',
    title: '01 / Friction-Free Patient Onboarding',
    description: 'New patients seamlessly complete comprehensive medical histories through a beautiful, 2026-level user interface, instantly scheduling local or at-home diagnostic blood panels.',
    impactNote: 'Designed with elite minimal interfaces. Eliminates compliance delay bottlenecks.',
    actionDetails: [
      { label: 'Time to Submit', value: '18 Seconds' },
      { label: 'Symptom Profiling', value: 'Instant Map' },
      { label: 'UX Friction', value: '0%' }
    ],
    mockUp: {
      status: 'Active Evaluation',
      stepTitle: 'Symptom Profile',
      bodyText: 'Submit details to initiate your personalized TRT clinical evaluation flow.',
      graphicType: 'rx-upload'
    }
  },
  {
    id: 2,
    phase: 'Step 02: Integration',
    title: '02 / Legacy Data & EHR Synthesis',
    description: 'Raw biomarker data, clinical surveys, and historical patient records are consolidated into a highly scannable, secure internal dashboard for rapid clinical review.',
    impactNote: 'Bridges bloodwork payloads directly to partner EHR structures, cutting coordination times.',
    actionDetails: [
      { label: 'Review Time', value: '<45 Seconds' },
      { label: 'Compliance Routing', value: 'Cross-State' },
      { label: 'Coordination Lift', value: '40% Faster' }
    ],
    mockUp: {
      status: 'Awaiting MD Review',
      stepTitle: 'Physician Review',
      bodyText: 'Intake and symptom payload mapped. Verified: Defy Medical Program. Ready for licensed physician review.',
      graphicType: 'verification-screen'
    }
  },
  {
    id: 3,
    phase: 'Step 03: Retention',
    title: '03 / Automated Pharmacy Refill Cycles',
    description: 'The automated tracking engine engages active patients 14 days before protocol depletion, seamlessly guiding them through follow-up bloodwork and prescription renewals to protect recurring pipeline revenue.',
    impactNote: 'Visually guides patients through TRT, Peptides, and Longevity protocol cycles.',
    actionDetails: [
      { label: 'Medication Loop', value: '14-Day Alert' },
      { label: 'Adherence Lift', value: '18% Increase' },
      { label: 'Patient Retention', value: 'Predictable LTV' }
    ],
    mockUp: {
      status: 'Refill Sequence',
      stepTitle: 'Membership Hub',
      bodyText: 'TRT prescription scheduled. Autopay verified. Re-ordering continuous cycle automatically.',
      graphicType: 'delivery-route'
    }
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "By migrating our chronic refilling accounts to our digital app, we solved counter overload entirely. Our local delivery volume exploded by 34%, and patients are happier than ever.",
    author: "Dr. Sarah Henderson, PharmD",
    role: "Chief Pharmacist & Co-Founder",
    pharmacy: "Oakwood Medical & Compounding"
  },
  {
    quote: "The revenue engine was our primary validation. Getting a 20% lift in chronic medication adherence meant over $11,000 in additional recurring monthly revenue that we previously lost to simple patient forgetfulness.",
    author: "Preston Miller",
    role: "Director of Retail Operations",
    pharmacy: "Cascade Health Networks"
  }
];

// Financial impact defaults scaled for Defy Medical
export const REVENUE_DEFAULTS = {
  minPatients: 1000,
  maxPatients: 250000,
  defaultPatients: 25000,
  minValue: 100,
  maxValue: 5000,
  defaultValue: 1200,
  adherenceLift: 0.20, // 20%
  acquisitionLift: 0.15, // 15%
  otcLift: 0.12, // 12% attachment rate
  otcAverageValue: 18 // $18 average cart upsell
};
