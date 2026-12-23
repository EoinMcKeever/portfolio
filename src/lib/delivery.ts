import { createHmac, randomUUID } from "node:crypto";
import { isIP } from "node:net";
import { z } from "zod";
import type { Enquiry } from "./contact";

const config = z.object({
  VERCEL_ENV: z.literal("production"),
  CONTACT_ENABLED: z.literal("true"),
  SITE_ORIGIN: z.url({ protocol: /^https$/ }).refine((value) => new URL(value).origin === value),
  CONTACT_TO: z.email(),
  CONTACT_FROM: z.email(),
  RESEND_API_KEY: z.string().min(1),
  UPSTASH_REDIS_REST_URL: z
    .url({ protocol: /^https$/, hostname: /^[a-z0-9-]+\.upstash\.io$/ })
    .refine((value) => new URL(value).origin === value),
  UPSTASH_REDIS_REST_TOKEN: z.string().min(1),
  CONTACT_HASH_KEY: z.string().min(32),
});
type Config = z.infer<typeof config>;
export function getDeliveryConfig() {
  const result = config.safeParse(process.env);

  if (!result.success) {
    console.error(
      "[Contact] Invalid configuration fields:",
      JSON.stringify(
        result.error.issues.map((issue) => ({
          variable: issue.path.join("."),
          code: issue.code,
        })),
      ),
    );

    return null;
  }

  return result.data;
}

export function clientId(headers: Headers, config: Config) {
  const address = headers.get("x-vercel-forwarded-for")?.trim();
  if (!address || !isIP(address)) return null;
  return createHmac("sha256", config.CONTACT_HASH_KEY).update(address).digest("hex");
}

// Check all counters and reserve the request atomically. TTL starts on the first hit.
const quotaScript = `
local retry = 0
for i, key in ipairs(KEYS) do
  local count = tonumber(redis.call("GET", key) or "0")
  if count >= tonumber(ARGV[i+1]) then
    retry = math.max(retry, redis.call("TTL", key), 1)
  end
end
if retry > 0 then return retry end
for i, key in ipairs(KEYS) do
  if redis.call("INCR", key) == 1 then redis.call("EXPIRE", key, ARGV[1]) end
end
return 0`;

export async function quota(config: Config, client: string, stage: "attempt" | "send") {
  const keys =
    stage === "attempt" ? ["emk:attempt:" + client] : ["emk:send:" + client, "emk:global"];
  const limits = stage === "attempt" ? [900, 5] : [86400, 10, 50];
  const response = await fetch(config.UPSTASH_REDIS_REST_URL, {
    method: "POST",
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(3000),
    headers: {
      Authorization: "Bearer " + config.UPSTASH_REDIS_REST_TOKEN,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(["EVAL", quotaScript, keys.length, ...keys, ...limits]),
  });
  if (!response.ok) throw Error("Quota service unavailable");
  return z.object({ result: z.int().nonnegative() }).parse(await response.json()).result;
}

export async function deliver(config: Config, enquiry: Enquiry) {
  const reply = await fetch("https://api.resend.com/emails", {
    method: "POST",
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(8000),
    headers: {
      Authorization: "Bearer " + config.RESEND_API_KEY,
      "Content-Type": "application/json",
      "Idempotency-Key": randomUUID(),
    },
    body: JSON.stringify({
      from: config.CONTACT_FROM,
      to: [config.CONTACT_TO],
      reply_to: enquiry.email,
      subject: "Portfolio enquiry — " + enquiry.reason,
      text: [enquiry.name, enquiry.email, "", enquiry.message].join("\n"),
    }),
  });
  if (!reply.ok) throw Error("Provider unavailable");
  z.object({ id: z.string().min(1) }).parse(await reply.json());
}
