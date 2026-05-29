# TrustLoop

Security questionnaire and trust center automation.

This is a shippable static SaaS MVP for the opportunity brief. It includes the workflow command center, seeded domain records, prioritization logic, status filtering, ROI calculator, paid-pilot packaging, Stripe checkout wiring, tests, and a committed GitHub Pages build.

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

The repo serves GitHub Pages from `main` / `docs`. Use this when you update code or Stripe links:

```bash
npm run pages:build
git add -A
git commit -m "Update shipped site"
git push
```

## Money path

Checkout is Stripe-only. Buyers are not sent to GitHub Issues.

- Pilot hook: Sell a paid questionnaire rescue: ingest one SIG or CAIQ packet and return answer drafts with citations in 72 hours.
- Close script: Pilot offer: deliver an approved answer library for one buyer packet or credit the setup fee toward the next packet.
- Checkout links: `VITE_STRIPE_PILOT_URL`, `VITE_STRIPE_SCALE_URL`, and `VITE_STRIPE_ENTERPRISE_URL` at build time
- Recommended first outreach: 25 hand-picked buyers with the ROI calculator screenshot and one workflow-specific audit offer

Create live Stripe subscription Payment Links from the pricing table:

```bash
$env:STRIPE_SECRET_KEY="sk_live_your_key"
npm run stripe:links
npm run pages:build
git add -A
git commit -m "Ship live Stripe checkout"
git push
```

The Stripe script writes `.env.production.local` for Vite and `stripe-links.json` for your records. The secret key is never committed.

### Pricing

- Pilot: 1800/mo, 18000 annual - Security-led SaaS teams
- Scale: 5400/mo, 54000 annual - RevOps plus security
- Enterprise: 12000/mo, 120000 annual - High-volume security review teams
