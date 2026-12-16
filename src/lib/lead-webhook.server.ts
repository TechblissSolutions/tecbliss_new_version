const leadFields = ["firstName", "lastName", "phone", "email", "message", "source"] as const;

function result(status: number, code?: string) {
  const headers = { "cache-control": "no-store" };
  return code
    ? Response.json({ code }, { status, headers })
    : new Response(null, { status, headers });
}

export async function submitLead(request: Request, webhookUrl: string | undefined) {
  if (request.method !== "POST") {
    return new Response(null, { status: 405, headers: { allow: "POST", "cache-control": "no-store" } });
  }

  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return result(403, "invalid_origin");
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return result(415, "invalid_content_type");
  }

  let endpoint: URL;
  try {
    endpoint = new URL(webhookUrl ?? "");
    if (endpoint.protocol !== "https:") return result(503, "unavailable");
  } catch {
    return result(503, "unavailable");
  }

  let input: Record<string, unknown>;
  try {
    input = await request.json();
    if (!input || typeof input !== "object" || Array.isArray(input)) return result(400, "invalid_lead");
  } catch {
    return result(400, "invalid_lead");
  }

  const fields = leadFields.map((field) => input[field]);
  if (!fields.every((field) => typeof field === "string")) return result(400, "invalid_lead");
  const [firstName, lastName, phone, email, message, source] = fields.map((field) => field.trim());
  if (!firstName || !email || !source) return result(400, "invalid_lead");

  try {
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      redirect: "error",
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({ firstName, lastName, phone, email, message, source }),
    });
    await upstream.body?.cancel();
    return upstream.ok ? result(204) : result(502, "delivery_error");
  } catch {
    return result(502, "delivery_error");
  }
}
