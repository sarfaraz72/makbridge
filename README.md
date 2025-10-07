
# MakBridge — Starter Repo (MVP)

This repo contains a Next.js frontend, API routes, Firebase skeleton, and sample Class 8 Science lessons.
**Domain:** makbridge.in
**Demo license price:** ₹1 (test mode)

## What I generated for you
- Next.js app scaffold (landing page, license page, demo AI explain API)
- Firebase helper files (client & admin)
- API routes (create_order, verify_payment, webhook placeholder)
- Sample lessons (10 Class 8 Science entries) in `src/data/sampleLessons.json`
- Deployment & setup instructions below

---

## Quick local run (developer machine)
1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env.local` and fill values (see env section)
3. Run dev server: `npm run dev`
4. Visit `http://localhost:3000`

## Environment variables (.env.local)
- NEXT_PUBLIC_FIREBASE_API_KEY
- NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
- NEXT_PUBLIC_FIREBASE_PROJECT_ID
- NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
- FIREBASE_SERVICE_ACCOUNT (stringified JSON)
- OPENAI_API_KEY (optional)
- RAZORPAY_KEY_ID (test)
- RAZORPAY_KEY_SECRET (test)
- RAZORPAY_WEBHOOK_SECRET (optional)

## Deploy to Vercel (step-by-step)
1. Push this repo to GitHub.
2. Create a Vercel account and connect your GitHub repo.
3. In Vercel, set the environment variables listed above.
4. Import the project in Vercel and deploy. Vercel will build and give you a preview URL.
5. To add custom domain `makbridge.in`, go to Vercel project > Domains > Add `makbridge.in` and follow DNS instructions from your registrar.

## Firebase setup (for backend services)
1. Install Firebase CLI: `npm i -g firebase-tools`
2. Login: `firebase login`
3. Create a Firebase project in the Firebase Console and note the project id.
4. Initialize locally: `firebase init` -> select Firestore, Functions (optional), Hosting (optional).
5. For server-side admin operations, set `FIREBASE_SERVICE_ACCOUNT` env var in Vercel as a stringified JSON of a service account key.

## Razorpay test flow (₹1)
1. Create Razorpay account and generate test keys in Dashboard -> Settings -> API Keys.
2. Use `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` in environment variables.
3. Add a webhook in Razorpay dashboard pointing to: `https://<your-deployed-domain>/api/webhook_razorpay` and set a webhook secret. Put the same secret into `RAZORPAY_WEBHOOK_SECRET` env var.
4. Use the License page to start the checkout flow (in test mode).

## Next steps I can do for you
1. Create Firebase Functions code for order creation & license issuance (I added a placeholder).
2. Generate PDF worksheets for each sample lesson and upload to Firebase Storage (I can produce PDFs and include them in the ZIP).
3. Create a GitHub-ready ZIP (done below) and provide download link.

---
Generated on 2025-10-07T20:22:38.692907 UTC
