import type { WorkItem } from "./domain";

export const product = {
  "name": "TrustLoop",
  "short": "TrustLoop",
  "tagline": "Security questionnaire and trust center automation",
  "buyer": "Security Lead and RevOps",
  "accent": "#2856d8",
  "accentSoft": "#e8edff",
  "accentDark": "#18388f",
  "icon": "ShieldCheck",
  "mission": "Draft buyer-ready security answers with citations, approvals, and a living trust center for every deal.",
  "primaryAction": "Draft answer packet",
  "heroStat": "19 hours saved this week",
  "insights": [
    "Encryption and AI data-use answers drive the longest approval cycles.",
    "Accepted answer rate is highest when citations include policy and control owner.",
    "Next integration: Salesforce opportunity risk score."
  ],
  "integrations": [
    "Google Drive",
    "SharePoint",
    "Salesforce",
    "HubSpot",
    "DocuSign"
  ],
  "repo": "saas-trustloop",
  "githubOwner": "P4ND4907",
  "pricingPlans": [
    {
      "name": "Pilot",
      "monthlyPrice": 1800,
      "annualPrice": 18000,
      "bestFor": "Security-led SaaS teams",
      "promise": "Cut one enterprise questionnaire cycle below one week.",
      "features": [
        "Prior-answer ingest",
        "Evidence citations",
        "Approval workflow"
      ]
    },
    {
      "name": "Scale",
      "monthlyPrice": 5400,
      "annualPrice": 54000,
      "bestFor": "RevOps plus security",
      "promise": "Run the trust-center workflow across active deals.",
      "features": [
        "Trust portal",
        "Salesforce routing",
        "Answer variant control"
      ]
    },
    {
      "name": "Enterprise",
      "monthlyPrice": 12000,
      "annualPrice": 120000,
      "bestFor": "High-volume security review teams",
      "promise": "Govern questionnaires, evidence, and NDA access at scale.",
      "features": [
        "SSO and RBAC",
        "Custom evidence vault",
        "Deal desk reporting"
      ]
    }
  ],
  "money": {
    "painLabel": "Monthly deal value slowed by reviews",
    "improvementLabel": "Expected cycle-time recovery",
    "defaultMonthlyPain": 42000,
    "minMonthlyPain": 5000,
    "maxMonthlyPain": 300000,
    "painStep": 5000,
    "defaultImprovementRate": 0.35,
    "proof": "Sell a paid questionnaire rescue: ingest one SIG or CAIQ packet and return answer drafts with citations in 72 hours.",
    "guarantee": "Pilot offer: deliver an approved answer library for one buyer packet or credit the setup fee toward the next packet."
  }
};

export const initialRecords: WorkItem[] = [
  {
    "id": "SIG-088",
    "title": "Fortune 500 SIG Lite due Friday",
    "owner": "Priya",
    "status": "In review",
    "priority": "Critical",
    "value": 48000,
    "ageHours": 30,
    "signal": "Twenty-one answers need evidence citations before legal approval.",
    "channel": "Salesforce",
    "stage": "Security approval"
  },
  {
    "id": "CAIQ-031",
    "title": "Cloud security CAIQ refresh",
    "owner": "Mateo",
    "status": "Queued",
    "priority": "High",
    "value": 26000,
    "ageHours": 14,
    "signal": "Cloud encryption and logging answers changed after the latest SOC 2 control update.",
    "channel": "Drive",
    "stage": "Evidence sync"
  },
  {
    "id": "NDA-442",
    "title": "Trust center access request",
    "owner": "Nia",
    "status": "Ready",
    "priority": "Medium",
    "value": 9100,
    "ageHours": 5,
    "signal": "Buyer requested SOC 2, pen test, and AI data-use policy under NDA.",
    "channel": "HubSpot",
    "stage": "Portal invite"
  },
  {
    "id": "SEC-210",
    "title": "Vendor privacy annex",
    "owner": "Owen",
    "status": "Resolved",
    "priority": "Low",
    "value": 3200,
    "ageHours": 3,
    "signal": "Approved answer variant saved for future EU prospects.",
    "channel": "SharePoint",
    "stage": "Approved"
  }
];
