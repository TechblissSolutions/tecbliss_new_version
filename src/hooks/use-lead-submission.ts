import { useEffect, useRef, useState, type FormEvent } from "react";

type SubmissionStatus = "idle" | "submitting" | "sent" | "error" | "unavailable";

export const leadSubmissionErrors = {
  error: "We couldn't send your message. Please try again or call us directly.",
  unavailable: "Online submissions are unavailable. Please call us directly.",
};

export function useLeadSubmission(source: string, includeRole = false) {
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const activeRequest = useRef<AbortController | null>(null);

  useEffect(() => () => activeRequest.current?.abort(), []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (activeRequest.current) return;

    const form = new FormData(event.currentTarget);
    const value = (name: string) => String(form.get(name) ?? "").trim();
    const [firstName = "", ...lastName] = value("name").split(/\s+/);
    const message = value("message");
    const request = new AbortController();
    activeRequest.current = request;
    setStatus("submitting");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: request.signal,
        body: JSON.stringify({
          firstName,
          lastName: lastName.join(" "),
          phone: value("phone"),
          email: value("email"),
          message: includeRole ? `Role: ${value("subject")}\n\n${message}` : message,
          source,
        }),
      });
      if (!request.signal.aborted) {
        setStatus(response.ok ? "sent" : response.status === 503 ? "unavailable" : "error");
      }
    } catch {
      if (!request.signal.aborted) setStatus("error");
    } finally {
      if (activeRequest.current === request) activeRequest.current = null;
    }
  }

  const error = status === "error" || status === "unavailable" ? leadSubmissionErrors[status] : null;
  return { submit, sent: status === "sent", submitting: status === "submitting", error };
}
