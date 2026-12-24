"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { courses, getCourse } from "@/data/courses";
import { departments } from "@/data/departments";
import { ebooks, getEbook } from "@/data/ebooks";
import { validateEnquiry, type Enquiry, type EnquiryErrors } from "@/lib/enquiry";

type State = "idle" | "sending" | "sent" | "failed" | "not-connected";

export function ContactForm({ connected, course, book }: { connected: boolean; course?: string; book?: string }) {
  const initial = (course && getCourse(course)?.title) || (book && getEbook(book)?.title) || "";
  const [values, setValues] = useState<Enquiry>({ name: "", email: "", topic: initial, message: "" });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [state, setState] = useState<State>("idle");
  const form = useRef<HTMLFormElement>(null);

  const set = (key: keyof Enquiry) => (e: { target: { value: string } }) => {
    const next = { ...values, [key]: e.target.value };
    setValues(next);
    if (errors[key]) setErrors({ ...errors, [key]: validateEnquiry(next)[key] });
  };

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const found = validateEnquiry(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      setState("idle");
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const website = new FormData(e.currentTarget).get("website");
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website }),
      });
      if (res.ok) {
        setValues({ name: "", email: "", topic: "", message: "" });
        setState("sent");
      } else setState(res.status === 503 ? "not-connected" : "failed");
    } catch {
      setState("failed");
    }
  }

  if (state === "sent") {
    return (
      <div role="status" className="mt-8 border-l-2 border-gold pl-6">
        <h3 className="t-sub">Thank you. Your enquiry has been sent.</h3>
        <p className="mt-2 text-navy/80">We will reply to the email address you gave us.</p>
        <button type="button" className="btn btn-line mt-6" onClick={() => setState("idle")}>Send another</button>
      </div>
    );
  }

  const field = (key: keyof Enquiry) => ({
    id: `enquiry-${key}`,
    name: key,
    value: values[key],
    onChange: set(key),
    required: true,
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `enquiry-${key}-error` : undefined,
    className: "field mt-2",
  });
  const error = (key: keyof Enquiry) =>
    errors[key] && <p id={`enquiry-${key}-error`} className="t-small mt-2 font-semibold">{errors[key]}</p>;
  const label = "block font-display font-semibold";

  return (
    <form ref={form} onSubmit={submit} noValidate className="mt-8 space-y-6">
      {!connected && (
        <p className="t-small border-l-2 border-gold bg-ivory-shade p-4" data-placeholder>
          This form is not connected to an inbox yet, so enquiries cannot be delivered. It will work once Elevora Global’s contact address is added.
        </p>
      )}
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className={label}>Your name</label>
          <input {...field("name")} type="text" autoComplete="name" maxLength={120} />
          {error("name")}
        </div>
        <div>
          <label htmlFor="enquiry-email" className={label}>Email address</label>
          <input {...field("email")} type="email" autoComplete="email" maxLength={254} />
          {error("email")}
        </div>
      </div>
      <div>
        <label htmlFor="enquiry-topic" className={label}>What is it about?</label>
        <select {...field("topic")}>
          <option value="">Choose a subject</option>
          <option>General question</option>
          {departments.map((d) => (
            <optgroup key={d.id} label={d.name}>
              {courses.filter((c) => c.department === d.id).map((c) => <option key={c.slug}>{c.title}</option>)}
            </optgroup>
          ))}
          <optgroup label="E-books">{ebooks.map((b) => <option key={b.slug}>{b.title}</option>)}</optgroup>
        </select>
        {error("topic")}
      </div>
      <div>
        <label htmlFor="enquiry-message" className={label}>Your message</label>
        <textarea {...field("message")} rows={6} maxLength={4000} />
        {error("message")}
      </div>
      <div className="hidden" aria-hidden>
        <label>Leave this empty<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <p className="t-small text-navy/80">We use these details only to answer you. Read our <Link href="/privacy-policy" className="underline underline-offset-4">Privacy Policy</Link>.</p>
      <button type="submit" className="btn btn-primary" aria-disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send Enquiry"}</button>
      <div role="alert">
        {state === "failed" && <p className="border-l-2 border-gold pl-4">Your enquiry was not sent. Your message is still here, so please try again in a moment.</p>}
        {state === "not-connected" && <p className="border-l-2 border-gold pl-4">Your enquiry was not sent, because this form is not connected to an inbox yet. Your message is still here if you would like to copy it.</p>}
      </div>
    </form>
  );
}
