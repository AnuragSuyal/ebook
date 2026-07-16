import { NextRequest, NextResponse } from "next/server";

// -----------------------------------------------------------------------------
// RUNTIME CONFIGURATION
// -----------------------------------------------------------------------------
// We explicitly select the "nodejs" runtime rather than "edge".
// Reason: Our core API routes (e.g. Prisma database queries, Razorpay checkout,
// pdf-lib watermarking) run on the Node.js container runtime. Pinging a Node.js
// health endpoint guarantees that the actual Node container process and Node event
// loop remain warm and active on Render, preventing 30-60s cold starts across all
// primary e-commerce backend functions.
export const runtime = "nodejs";

// -----------------------------------------------------------------------------
// STRICT TYPE DEFINITIONS
// -----------------------------------------------------------------------------
export interface HealthCheckResponse {
  status: "ok";
  timestamp: string; // ISO 8601
  uptimeSeconds: number; // process.uptime()
}

interface RateLimitStore {
  [ip: string]: number[]; // Timestamps of requests within the sliding window
}

// -----------------------------------------------------------------------------
// IN-MEMORY SLIDING-WINDOW RATE LIMITER
// -----------------------------------------------------------------------------
// NOTE FOR FUTURE MAINTAINERS:
// This is a minimal, self-contained in-memory sliding-window rate limiter tailored
// specifically for this lightweight health route (max 30 requests/minute per IP).
// If/when a distributed or Redis-backed rate limiter (e.g., Upstash) is introduced
// to the project for shared rate limiting across multi-instance deployments, this
// in-memory limiter should be migrated to use the shared rate limiting middleware.
const rateLimitStore: RateLimitStore = {};
const WINDOW_MS = 60 * 1000; // 60 seconds
const MAX_REQUESTS_PER_WINDOW = 30; // Max 30 pings per minute per client IP

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - WINDOW_MS;

  // Initialize or prune old request timestamps outside the sliding window
  if (!rateLimitStore[ip]) {
    rateLimitStore[ip] = [];
  } else {
    rateLimitStore[ip] = rateLimitStore[ip].filter((ts) => ts > windowStart);
  }

  // Check if IP exceeds the allowed threshold
  if (rateLimitStore[ip].length >= MAX_REQUESTS_PER_WINDOW) {
    return false;
  }

  // Record current request timestamp
  rateLimitStore[ip].push(now);

  // Periodic garbage collection: prune IPs that have zero active timestamps
  // to prevent memory leaks over long container uptimes
  if (Object.keys(rateLimitStore).length > 500) {
    for (const key of Object.keys(rateLimitStore)) {
      if (rateLimitStore[key].length === 0 || rateLimitStore[key].every((ts) => ts <= windowStart)) {
        delete rateLimitStore[key];
      }
    }
  }

  return true;
}

// Helper to extract client IP address cleanly
function getClientIp(req: NextRequest): string {
  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  return req.headers.get("x-real-ip") || "127.0.0.1";
}

// -----------------------------------------------------------------------------
// GET HANDLER (Authorized Keep-Alive & Health Ping Endpoint)
// -----------------------------------------------------------------------------
export async function GET(req: NextRequest): Promise<NextResponse> {
  const clientIp = getClientIp(req);

  // Enforce sliding-window rate limit
  if (!checkRateLimit(clientIp)) {
    // Only log warnings when rate limiting kicks in (no spam on successful pings)
    console.warn(`[Health Check] Rate limit exceeded for IP: ${clientIp}`);
    return NextResponse.json(
      { error: "Too Many Requests. Rate limit exceeded for health endpoint." },
      {
        status: 429,
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
          "Retry-After": "60"
        }
      }
    );
  }

  // Build strict HealthCheckResponse object
  // CRITICAL: Must NOT query PostgreSQL, Prisma, or cloud storage (S3/R2/Supabase)
  // to avoid exhausting free-tier database connections during frequent pings.
  const payload: HealthCheckResponse = {
    status: "ok",
    timestamp: new Date().toISOString(),
    uptimeSeconds: Number(process.uptime().toFixed(2))
  };

  // Return clean 200 OK with strict no-store headers
  return NextResponse.json(payload, {
    status: 200,
    headers: {
      "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
      "Pragma": "no-cache",
      "Expires": "0"
    }
  });
}

// -----------------------------------------------------------------------------
// REJECT ALL OTHER METHODS WITH 405 METHOD NOT ALLOWED
// -----------------------------------------------------------------------------
function methodNotAllowed(): NextResponse {
  return NextResponse.json(
    { error: "Method Not Allowed. Only GET requests are permitted on the health check endpoint." },
    {
      status: 405,
      headers: {
        "Allow": "GET",
        "Cache-Control": "no-store"
      }
    }
  );
}

export async function POST(): Promise<NextResponse> {
  return methodNotAllowed();
}

export async function PUT(): Promise<NextResponse> {
  return methodNotAllowed();
}

export async function DELETE(): Promise<NextResponse> {
  return methodNotAllowed();
}

export async function PATCH(): Promise<NextResponse> {
  return methodNotAllowed();
}
