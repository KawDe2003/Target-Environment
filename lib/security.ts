import { z } from "zod";

// Strict Zod validation schema for cleaning quote & lead inquiries
export const QuoteLeadSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name cannot exceed 100 characters")
    .regex(/^[a-zA-Z\s.'-]+$/, "Name contains invalid characters")
    .transform((val) => val.trim()),
  phone: z
    .string()
    .min(9, "Phone number must be at least 9 digits")
    .max(16, "Phone number cannot exceed 16 digits")
    .regex(/^[+0-9\s()-]+$/, "Phone number contains invalid characters")
    .transform((val) => val.trim()),
  email: z
    .string()
    .email("Please provide a valid email address")
    .max(120, "Email cannot exceed 120 characters")
    .optional()
    .or(z.literal("")),
  service: z
    .string()
    .min(2, "Service name is required")
    .max(100, "Service name too long")
    .transform((val) => val.trim()),
  propertyType: z
    .string()
    .max(80)
    .optional()
    .default("residential"),
  size: z
    .string()
    .max(80)
    .optional()
    .default("Standard"),
  suburb: z
    .string()
    .max(120)
    .optional()
    .default("Colombo 14 Grandpass HQ"),
  preferredDate: z
    .string()
    .max(60)
    .optional()
    .default("Earliest Available"),
  notes: z
    .string()
    .max(1000, "Notes cannot exceed 1000 characters")
    .optional()
    .default(""),
  // Honeypot fields to trap malicious spam bots
  website: z.string().max(0, "Bot detected").optional().default(""),
  company_website: z.string().max(0, "Bot detected").optional().default(""),
  timestamp: z.number().optional(),
});

export type QuoteLeadInput = z.infer<typeof QuoteLeadSchema>;

// In-memory sliding window rate limiter (10 requests per minute per IP)
const ipRequestHistory = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 10;

export function checkRateLimit(ip: string): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const timestamps = ipRequestHistory.get(ip) || [];

  // Filter timestamps within the rolling window
  const activeTimestamps = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);

  if (activeTimestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    ipRequestHistory.set(ip, activeTimestamps);
    return { allowed: false, remaining: 0 };
  }

  activeTimestamps.push(now);
  ipRequestHistory.set(ip, activeTimestamps);

  // Periodically cleanup stale IPs to prevent memory leaks
  if (ipRequestHistory.size > 2000) {
    for (const [key, tsList] of ipRequestHistory.entries()) {
      if (tsList.every((t) => now - t > RATE_LIMIT_WINDOW_MS)) {
        ipRequestHistory.delete(key);
      }
    }
  }

  return {
    allowed: true,
    remaining: MAX_REQUESTS_PER_WINDOW - activeTimestamps.length,
  };
}

// Clean and sanitize string for safe logs and WhatsApp URL generation
export function sanitizeText(val: string): string {
  return val
    .replace(/[<>'"\\;`]/g, "") // strip code/markup delimiters
    .replace(/[\r\n\t]+/g, " ") // collapse linebreaks to spaces
    .trim();
}
