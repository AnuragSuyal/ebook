This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

---

## Razorpay Orders API & Webhooks Integration

### Architectural Compliance
Per `CLAUDE.md` security rules, this application **strictly avoids static `razorpay.me` payment links**. Instead, it implements a full end-to-end server-side purchase engine using the **Razorpay Orders API (`/v1/orders`)** and **HMAC SHA256 Cryptographic Webhooks (`/v1/webhooks`)**:
1. **Authenticated Checkout (`/api/orders/create`)**: Users must be authenticated before purchasing. Prices (`amount`) are fetched exclusively from the database in paise (never trusted from frontend input). Prevents duplicate purchases via server-side `Purchase` model checks.
2. **Timing-Safe Signature Verification (`/api/orders/verify`)**: Once payment completes in the Razorpay Checkout widget, server-side verification validates the cryptographic signature (`Expected HMAC SHA256 == razorpay_signature`) using `crypto.timingSafeEqual` to eliminate timing attacks.
3. **Webhook Authoritative Fulfillment (`/api/webhooks/razorpay`)**: Raw body bytes (`req.text()`) are verified against `x-razorpay-signature` using `RAZORPAY_WEBHOOK_SECRET`. Handles `payment.captured` and `order.paid` idempotently to unlock digital PDF blueprints into the customer's vault even if the client browser disconnects prematurely.

---

## Keep-Alive / Render Free-Tier Cold Starts

### Why This Exists
Limitless Looks is currently deployed on Render's free tier for staging and development testing. Render free-tier web services spin down automatically after ~15 minutes of no inbound HTTP traffic. When a sleeping service receives a request, the initial cold start incurs a 30 to 60+ second latency. This delay breaks Razorpay webhook delivery timing (leading to payment verification race conditions or webhook retries) and degrades the initial user experience during demos.

### How It Works
To maintain warm container status without adding external cost or security risk, this repository includes an external scheduler driven by a GitHub Actions scheduled cron workflow (`.github/workflows/keep-alive.yml`).
- Every 10 minutes (`*/10 * * * *`), the scheduled workflow sends a lightweight `GET` ping to `/api/health`.
- The `/api/health` API route is explicitly engineered on the Node.js runtime (`export const runtime = "nodejs"`) to ensure the actual Node process and event loop remain active.
- To prevent exhausting free-tier database connection limits, `/api/health` performs **zero PostgreSQL, Prisma, or cloud storage queries**. It returns a clean JSON payload (`{ status: "ok", timestamp, uptimeSeconds }`) with strict `Cache-Control: no-store` headers and sliding-window rate limiting.

### Configuration
The target endpoint URL is decoupled from source code and managed via GitHub Repository Secrets:
1. Navigate to **GitHub Repository -> Settings -> Secrets and variables -> Actions**.
2. Create or update a repository secret named `KEEP_ALIVE_URL` with your full deployment health URL (e.g., `https://limitless-looks.onrender.com/api/health`).
3. If your Render deployment URL changes (or if you move to a custom domain), simply update the `KEEP_ALIVE_URL` secret without modifying codebase code.

### Verification & Monitoring
You can verify and monitor the keep-alive scheduler directly in GitHub:
- Go to the **Actions** tab in the GitHub repository.
- Select the **Keep Alive** workflow on the left sidebar to inspect run history, logs, or trigger a manual test via **Run workflow** (`workflow_dispatch`).
- If a health check ping fails (status code `!= 200`), the workflow fails loudly with a red status badge and sends a built-in failure notification email.

*Note on GitHub Actions Cron Jitter*: GitHub Actions scheduled workflows are not guaranteed to run at the exact second specified; under heavy load, executions may delay by 2 to 5 minutes. Because Render spins down after ~15 minutes and our cron runs every 10 minutes, this cadence provides a comfortable 5-minute safety margin against platform jitter.

---

> **NOTE (Lifecycle & Removal Path)**: This keep-alive workflow is a temporary infrastructure measure required solely while hosting on Render's free tier. If/when the project upgrades to a paid Render plan with "no sleep" enabled, or migrates to Vercel/Railway for production deployment, this scheduled workflow (`.github/workflows/keep-alive.yml`) should be disabled or deleted.
