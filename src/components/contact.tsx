"use client";
import Link from "next/link";
import { Copy, Send } from "lucide-react";
import { useState, useRef, type FormEvent } from "react";
import { contactSchema, reasons } from "@/lib/contact";

export function Draft() {
  const [notice, setNotice] = useState("");
  const message = useRef<HTMLTextAreaElement>(null);
  async function copy(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const area = message.current!;
    if (!area.value.trim()) {
      area.focus();
      setNotice("Write a message first.");
      return;
    }
    try {
      await navigator.clipboard.writeText(area.value.trim());
      setNotice("Copied. Open LinkedIn to paste and send your message.");
    } catch {
      area.focus();
      area.select();
      setNotice("Your text is selected. Copy it and paste it into LinkedIn.");
    }
  }
  return (
    <form id="draft" onSubmit={copy}>
      <h2>
        Draft a message<span className="stop">.</span>
      </h2>
      <p>Write here, then copy your message into LinkedIn. Your draft stays on this device.</p>
      <label>
        Message
        <textarea rows={6} ref={message} maxLength={3000} onChange={() => setNotice("")} required />
      </label>
      <button className="button primary" type="submit">
        <Copy />
        Copy message
      </button>
      <p role="status">{notice}</p>
    </form>
  );
}

export function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, setPending] = useState(false);
  const busy = useRef(false);
  const [status, setStatus] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy.current) return;
    const form = e.currentTarget;
    const result = contactSchema.safeParse(Object.fromEntries(new FormData(form)));
    setStatus("");
    if (!result.success) {
      const next: Record<string, string> = {};
      for (const issue of result.error.issues) next[String(issue.path[0])] ??= issue.message;
      setErrors(next);
      const first = form.elements.namedItem(Object.keys(next)[0]);
      if (first instanceof HTMLElement) first.focus();
      return;
    }
    setErrors({});
    busy.current = true;
    setPending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
        signal: AbortSignal.timeout(18000),
      });
      if (res.status === 429) {
        setStatus("Too many enquiries. Please try later or contact me on LinkedIn.");
        return;
      }
      if (!res.ok || (await res.json()).code !== "ACCEPTED") throw Error();
      form.reset();
      setStatus("Thank you. Your message was accepted for delivery.");
    } catch {
      setStatus(
        "Delivery couldn’t be confirmed. Your message is still here. You can also reach me on LinkedIn.",
      );
    } finally {
      setPending(false);
      busy.current = false;
    }
  }
  function field(name: string) {
    return {
      name,
      readOnly: pending,
      required: true,
      "aria-invalid": !!errors[name],
      "aria-describedby": errors[name] ? name + "-error" : undefined,
    };
  }
  function feedback(name: string) {
    return (
      errors[name] && (
        <span role="alert" id={name + "-error"}>
          {errors[name]}
        </span>
      )
    );
  }
  return (
    <form onSubmit={submit} noValidate method="post" action="/api/contact">
      <h2>
        Send a message<span className="stop">.</span>
      </h2>
      <div className="form-row">
        <label>
          Name
          <input {...field("name")} autoComplete="name" maxLength={100} />
          {feedback("name")}
        </label>
        <label>
          Email
          <input {...field("email")} type="email" autoComplete="email" maxLength={254} />
          {feedback("email")}
        </label>
      </div>
      <label>
        Reason
        <select
          name="reason"
          required
          disabled={pending}
          aria-invalid={!!errors.reason}
          aria-describedby={errors.reason ? "reason-error" : undefined}
          defaultValue=""
        >
          <option value="" disabled>
            Select a reason
          </option>
          {reasons.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
        {feedback("reason")}
      </label>
      <label>
        Message
        <textarea {...field("message")} rows={5} minLength={10} maxLength={3000} />
        {feedback("message")}
      </label>
      <div hidden>
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <p>
        I’ll use your details to respond to your enquiry.{" "}
        <Link href="/privacy">Privacy information</Link>
      </p>
      <button type="submit" className="button primary" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
        <Send />
      </button>
      <p role="status">{status}</p>
    </form>
  );
}
