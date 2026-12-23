import { randomUUID } from "node:crypto";
import { contactSchema } from "@/lib/contact";
import { clientId, deliver, getDeliveryConfig, quota } from "@/lib/delivery";

export const runtime = "nodejs";
const maxBytes = 16 * 1024;

function response(status: number, code: string, extra?: Record<string, string>) {
  return Response.json(
    { ok: status === 200, code, requestId: randomUUID() },
    { status, headers: { "Cache-Control": "no-store", ...extra } },
  );
}

async function parseBody(request: Request) {
  const stream = request.body?.getReader();

  if (!stream) return response(400, "INVALID_JSON");

  const chunks = [];
  let size = 0;

  while (true) {
    const { done, value } = await stream.read();

    if (done) break;

    size += value.byteLength;

    if (size > maxBytes) {
      await stream.cancel();
      return response(413, "TOO_LARGE");
    }

    chunks.push(value);
  }

  const raw: unknown = JSON.parse(
    new TextDecoder("utf-8", { fatal: true }).decode(Buffer.concat(chunks)),
  );

  if (raw && typeof raw === "object" && "website" in raw && raw.website)
    return response(403, "REJECTED");

  const result = contactSchema.safeParse(raw);

  return result.success ? result.data : response(400, "INVALID_FIELDS");
}

export async function POST(request: Request) {
  const config = getDeliveryConfig();

  if (!config) {
    console.error("[Contact] Invalid delivery configuration");
    return response(503, "UNAVAILABLE");
  }

  if (request.headers.get("origin") !== config.SITE_ORIGIN) return response(403, "REJECTED");

  if (
    request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json"
  )
    return response(415, "JSON_REQUIRED");

  if (Number(request.headers.get("content-length")) > maxBytes) return response(413, "TOO_LARGE");

  const id = clientId(request.headers, config);

  if (!id) {
    console.error("[Contact] Missing or invalid client IP");
    return response(503, "UNAVAILABLE");
  }

  let stage = "attempt quota";

  try {
    const blocked = await quota(config, id, "attempt");

    if (blocked)
      return response(429, "RATE_LIMITED", {
        "Retry-After": String(blocked),
      });

    stage = "request validation";

    const data = await parseBody(request).catch(() => response(400, "INVALID_JSON"));

    if (data instanceof Response) return data;

    stage = "send quota";

    const wait = await quota(config, id, "send");

    if (wait)
      return response(429, "RATE_LIMITED", {
        "Retry-After": String(wait),
      });

    stage = "Resend delivery";

    await deliver(config, data);

    return response(200, "ACCEPTED");
  } catch (error) {
    console.error("[Contact] Service failure:", {
      stage,
      error: error instanceof Error ? error.name : "Unknown error",
    });

    return response(503, "UNAVAILABLE");
  }
}

export function GET() {
  return response(405, "METHOD_NOT_ALLOWED", { Allow: "POST" });
}

export { GET as DELETE, GET as PUT, GET as PATCH, GET as OPTIONS };
