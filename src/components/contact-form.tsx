"use client";
import { FormEvent, useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle"|"sending"|"success"|"error">("idle");
  const [message, setMessage] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending"); setMessage("");
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const response = await fetch("/api/contact", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to send your message.");
      setStatus("success"); setMessage("Thanks — your inquiry has been submitted.");
      event.currentTarget.reset();
    } catch (error) {
      setStatus("error"); setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }
  return <form onSubmit={submit}>
    <div className="form-grid">
      <div className="field"><label htmlFor="name">Your name *</label><input id="name" name="name" required maxLength={100} autoComplete="name" placeholder="Full name"/></div>
      <div className="field"><label htmlFor="email">Email address *</label><input id="email" name="email" type="email" required maxLength={180} autoComplete="email" placeholder="you@example.com"/></div>
      <div className="field"><label htmlFor="service">Service *</label><select id="service" name="service" required defaultValue=""><option value="" disabled>Select a service</option><option>Full website development</option><option>Backend development</option><option>Web application</option><option>Custom dashboard / admin panel</option><option>Bug fixing & maintenance</option><option>Not sure yet</option></select></div>
      <div className="field"><label htmlFor="budget">Estimated budget</label><select id="budget" name="budget" defaultValue=""><option value="">Choose a range (optional)</option><option>Under $250</option><option>$250–$500</option><option>$500–$1,000</option><option>$1,000–$3,000</option><option>$3,000+</option><option>Not sure yet</option></select></div>
      <div className="field full"><label htmlFor="details">Tell us about your project *</label><textarea id="details" name="details" required minLength={20} maxLength={5000} placeholder="What are you looking to build, improve or fix? Include any important features or deadlines."/></div>
      <div className="field full" style={{position:"absolute",left:"-10000px"}} aria-hidden="true"><label htmlFor="website">Leave this field empty</label><input id="website" name="website" tabIndex={-1} autoComplete="off"/></div>
      <div className="field full"><button className="button" type="submit" disabled={status==="sending"}>{status==="sending" ? "Sending..." : "Submit project inquiry ↗"}</button>{message && <p className="form-note" role="status" style={{color:status==="error"?"#f1a2a2":"#bfc9d4"}}>{message}</p>}</div>
    </div>
  </form>;
}
