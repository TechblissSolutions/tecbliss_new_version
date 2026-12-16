import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useLeadSubmission } from "@/hooks/use-lead-submission";

function LeadForm({ source = "contact-page", includeRole = false }) {
  const { submit, sent, submitting, error } = useLeadSubmission(source, includeRole);
  return sent ? <p role="status">Sent</p> : (
    <form aria-label="Enquiry" onSubmit={submit}>
      <input name="name" defaultValue="  Test  Person  " />
      <input name="email" defaultValue="test@example.invalid" />
      <input name="phone" defaultValue="+10000000000" />
      <input name="subject" defaultValue="Sales" />
      <textarea name="message" defaultValue="Mock submission" />
      <button type="submit" disabled={submitting}>Send</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
});

function submitForm() {
  const form = container.querySelector("form");
  if (!form) throw new Error("Expected an enquiry form");
  form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
}

describe("lead submission", () => {
  const endpoint = "/api/enquiry";

  it("sends the Careers payload and confirms success only after a successful response", async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 204 }));
    vi.stubGlobal("fetch", fetchMock);
    act(() => root.render(<LeadForm source="careers-page" includeRole />));

    act(submitForm);
    expect(container.querySelector("button")).toBeDisabled();
    await act(async () => {});
    expect(container.querySelector('[role="status"]')).toHaveTextContent("Sent");
    expect(fetchMock).toHaveBeenCalledWith(endpoint, expect.objectContaining({
      method: "POST",
      body: JSON.stringify({ firstName: "Test", lastName: "Person", phone: "+10000000000", email: "test@example.invalid", message: "Role: Sales\n\nMock submission", source: "careers-page" }),
    }));
  });

  it("keeps the filled form available after an HTTP error and accepts a retry", async () => {
    const fetchMock = vi.fn<typeof fetch>()
      .mockResolvedValueOnce(new Response(null, { status: 502 }))
      .mockResolvedValueOnce(new Response(null, { status: 204 }));
    vi.stubGlobal("fetch", fetchMock);
    act(() => root.render(<LeadForm />));

    await act(async () => submitForm());
    expect(container.querySelector('[role="alert"]')).toHaveTextContent("Please try again");
    expect(container.querySelector('[role="status"]')).toBeNull();
    expect(container.querySelector('input[name="email"]')).toHaveValue("test@example.invalid");
    await act(async () => submitForm());
    expect(container.querySelector('[role="status"]')).toHaveTextContent("Sent");
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("reports a network error and leaves the form enabled", async () => {
    vi.stubGlobal("fetch", vi.fn<typeof fetch>().mockRejectedValue(new TypeError("Connection lost")));
    act(() => root.render(<LeadForm />));

    await act(async () => submitForm());
    expect(container.querySelector('[role="alert"]')).toHaveTextContent("Please try again");
    expect(container.querySelector("button")).toBeEnabled();
  });

  it("reports unavailable when the server has no configured webhook", async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 503 }));
    vi.stubGlobal("fetch", fetchMock);
    act(() => root.render(<LeadForm />));

    await act(async () => submitForm());
    expect(container.querySelector('[role="alert"]')).toHaveTextContent("Online submissions are unavailable");
    expect(fetchMock).toHaveBeenCalledWith(endpoint, expect.objectContaining({ method: "POST" }));
  });
});
