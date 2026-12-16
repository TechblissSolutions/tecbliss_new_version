import { afterEach, describe, expect, it, vi } from "vitest";
import { submitLead } from "@/lib/lead-webhook.server";

const origin = "https://techbliss.example.invalid";
const webhook = "https://crm.example.invalid/inbound/test-secret";
const payload = { firstName: "Test", lastName: "Person", email: "test@example.invalid", phone: "", message: "Test lead", source: "careers-page" };

function request(body: unknown = payload, from = origin) {
  return new Request(`${origin}/api/enquiry`, {
    method: "POST",
    headers: { "content-type": "application/json", origin: from },
    body: JSON.stringify(body),
  });
}

afterEach(() => vi.unstubAllGlobals());

describe("server lead webhook", () => {
  it("forwards only lead fields and returns 204 after upstream success", async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 204 }));
    vi.stubGlobal("fetch", fetchMock);
    const response = await submitLead(request({ ...payload, extra: "not a lead field" }), webhook);
    expect(response.status).toBe(204);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(fetchMock).toHaveBeenCalledWith(new URL(webhook), expect.objectContaining({
      method: "POST", redirect: "error",
    }));
    expect(JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body))).toEqual(payload);
  });

  it("returns an anonymous delivery error for upstream HTTP and network failures", async () => {
    vi.stubGlobal("fetch", vi.fn<typeof fetch>()
      .mockResolvedValueOnce(new Response("contains private upstream details", { status: 503 }))
      .mockRejectedValueOnce(new TypeError("Network error")));
    for (const response of [await submitLead(request(), webhook), await submitLead(request(), webhook)]) {
      expect(response.status).toBe(502);
      expect(await response.json()).toEqual({ code: "delivery_error" });
    }
  });

  it("does not post malformed, cross-origin or unconfigured requests", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    expect((await submitLead(request({ email: "test@example.invalid" }), webhook)).status).toBe(400);
    expect((await submitLead(request(payload, "https://other.example.invalid"), webhook)).status).toBe(403);
    expect((await submitLead(request(), undefined)).status).toBe(503);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
