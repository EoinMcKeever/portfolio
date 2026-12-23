import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET, POST } from "@/app/api/contact/route";
import { getDeliveryConfig } from "@/lib/delivery";

const origin = "https://portfolio.example.org";
const address = "192.0.2.1";
const fields = {
  name: "Alex",
  email: "alex@example.org",
  reason: "Other",
  message: "Can we discuss this project?",
  website: "",
};
const json = JSON.stringify(fields);
const http = vi.fn<typeof fetch>();
function request(body: string | null = json, headers: Record<string, string> = {}) {
  return new Request(origin + "/api/contact", {
    method: "POST",
    body,
    headers: {
      "content-type": "application/json; charset=utf-8",
      origin,
      "x-vercel-forwarded-for": address,
      ...headers,
    },
  });
}
function allow() {
  return http.mockResolvedValueOnce(Response.json({ result: 0 }));
}
beforeEach(() => {
  for (const [key, value] of Object.entries({
    VERCEL_ENV: "production",
    CONTACT_ENABLED: "true",
    SITE_ORIGIN: origin,
    CONTACT_TO: "private@example.org",
    CONTACT_FROM: "inbox@send.example.org",
    CONTACT_HASH_KEY: "x".repeat(32),
    RESEND_API_KEY: "test",
    UPSTASH_REDIS_REST_TOKEN: "test",
    UPSTASH_REDIS_REST_URL: "https://test.upstash.io",
  }))
    vi.stubEnv(key, value);
  vi.stubGlobal("fetch", http);
});
afterEach(() => {
  http.mockReset();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("FR-07 /api/contact", () => {
  it("declines reads, without caching or disclosing data", async () => {
    const result = GET();
    expect(result.status).toBe(405);
    expect(result.headers.get("allow")).toBe("POST");
    expect(result.headers.get("cache-control")).toBe("no-store");
    expect((await result.json()).requestId).toBeTruthy();
  });
  it.each([
    ["VERCEL_ENV", "preview"],
    ["CONTACT_ENABLED", "false"],
    ["RESEND_API_KEY", ""],
    ["UPSTASH_REDIS_REST_URL", "https://bad.example.org"],
    ["UPSTASH_REDIS_REST_URL", "https://test.upstash.io/path"],
    ["SITE_ORIGIN", origin + "/path"],
  ])("fails closed with %s misconfigured", async (key, value) => {
    vi.stubEnv(key, value);
    expect(getDeliveryConfig()).toBeNull();
    expect((await POST(request())).status).toBe(503);
    expect(http).not.toHaveBeenCalled();
  });
  it.each([
    [{ origin: "https://other.example.org" }, 403],
    [{ "content-type": "text/plain" }, 415],
    [{ "content-length": "17000" }, 413],
    [{ "x-vercel-forwarded-for": "", "x-forwarded-for": address }, 503],
    [{ "x-vercel-forwarded-for": "bad" }, 503],
  ] as const)("rejects request headers %# without network access", async (headers, status) => {
    expect((await POST(request(json, headers))).status).toBe(status);
    expect(http).not.toHaveBeenCalled();
  });
  it.each([
    [null, 400],
    ["{", 400],
    ["x".repeat(16385), 413],
    [JSON.stringify({ ...fields, website: "spam" }), 403],
    [JSON.stringify({ ...fields, email: "x" }), 400],
    [JSON.stringify({ ...fields, cc: "other@example.org" }), 400],
  ] as const)("rejects invalid body %# before reserving email quota", async (body, status) => {
    allow();
    const res = await POST(request(body));
    expect(res.status).toBe(status);
    expect(http).toHaveBeenCalledTimes(1);
  });
  it.each(["attempt", "send"])("enforces the %s quota", async (stage) => {
    if (stage === "send") allow();
    http.mockResolvedValueOnce(Response.json({ result: 48 }));
    const res = await POST(request());
    expect(res.status).toBe(429);
    expect(res.headers.get("retry-after")).toBe("48");
    expect(http.mock.calls.every(([url]) => String(url).endsWith("upstash.io"))).toBe(true);
  });
  it.each(["quota", "quota-format", "network", "email", "email-format"])(
    "returns a safe error for %s failure",
    async (which) => {
      if (which.startsWith("email")) {
        allow();
        allow();
      }
      if (which === "network") http.mockRejectedValueOnce(Error("private information"));
      else
        http.mockResolvedValueOnce(
          Response.json(
            { details: "private information" },
            { status: which.endsWith("format") ? 200 : 500 },
          ),
        );
      const res = await POST(request());
      expect(res.status).toBe(503);
      expect(await res.text()).not.toContain("private information");
      expect(http).toHaveBeenCalledTimes(which.startsWith("email") ? 3 : 1);
    },
  );
  it("submits a single plain-text email to the configured recipient after both checks", async () => {
    allow();
    allow();
    http.mockResolvedValueOnce(Response.json({ id: "test-accepted" }));
    const res = await POST(request());
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ ok: true, code: "ACCEPTED" });
    expect(res.headers.get("cache-control")).toBe("no-store");
    expect(http).toHaveBeenCalledTimes(3);
    for (const [, init] of http.mock.calls.slice(0, 2)) {
      expect(init?.body).not.toContain(fields.email);
      expect(init?.body).not.toContain(address);
      expect(init?.body).not.toContain(fields.message);
    }
    expect(http.mock.calls[2][0]).toBe("https://api.resend.com/emails");
    const mail = JSON.parse(String(http.mock.calls[2][1]?.body));
    expect(mail).toMatchObject({
      reply_to: fields.email,
      to: ["private@example.org"],
      from: "inbox@send.example.org",
    });
    expect(mail.text).toContain(fields.message);
    expect(mail.html).toBeUndefined();
  });
});
