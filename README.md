# TrustLoop

Security questionnaire and trust center automation.

This is a first-pass interactive MVP starter for the SaaS opportunity brief. It is intentionally narrow: a workflow command center with seeded domain records, local state, prioritization logic, status filtering, an assistant draft panel, and deployment-ready CI.

## MVP wedge

- Buyer: Security Lead and RevOps
- Promise: Draft buyer-ready security answers with citations, approvals, and a living trust center for every deal.
- First action: Draft answer packet
- Integrations to prove first: Google Drive, SharePoint, Salesforce, HubSpot, DocuSign

## Run locally

```bash
npm install
npm run test
npm run build
npm run dev
```

## Ship path

The repo includes a committed `docs` build for GitHub Pages. Configure Pages to serve from `main` / `docs`.

## Money path

The first sale should be a paid pilot, not a free demo.

- Pilot hook: Sell a paid questionnaire rescue: ingest one SIG or CAIQ packet and return answer drafts with citations in 72 hours.
- Close script: Pilot offer: deliver an approved answer library for one buyer packet or credit the setup fee toward the next packet.
- Checkout: Stripe Payment Links through `VITE_STRIPE_PILOT_URL`, `VITE_STRIPE_SCALE_URL`, and `VITE_STRIPE_ENTERPRISE_URL` at build time
- Fallback lead capture: GitHub Issues prefilled from the in-app checkout CTA when Stripe links are not configured
- Recommended first outreach: 25 hand-picked buyers with the ROI calculator screenshot and one workflow-specific audit offer

### Pricing

- Pilot: 1800/mo, 18000 annual - Security-led SaaS teams
- Scale: 5400/mo, 54000 annual - RevOps plus security
- Enterprise: 12000/mo, 120000 annual - High-volume security review teams
