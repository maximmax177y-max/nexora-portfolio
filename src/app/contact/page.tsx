import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
export const metadata: Metadata = { title: "Contact" };
export default function ContactPage() {
  return <>
    <section className="page-hero"><div className="container"><span className="eyebrow">Start a conversation</span><h1>Tell us what you're<br/><span className="gradient-text">looking to build.</span></h1><p>Share a little about your project. We'll review the details and follow up to discuss scope, priorities and next steps.</p></div></section>
    <section className="section"><div className="container detail-grid"><div><h2 style={{fontSize:"2rem",marginBottom:14}}>Project inquiry</h2><p style={{marginBottom:30}}>The more context you provide, the more useful the initial response can be.</p><ContactForm/></div><aside className="detail-sidebar"><h3>What happens next?</h3><p><strong>01 — Review</strong><br/>Your project details are reviewed.</p><p><strong>02 — Clarify</strong><br/>We'll ask any necessary follow-up questions.</p><p><strong>03 — Plan</strong><br/>We'll outline a suitable scope and next steps.</p><p style={{fontSize:".8rem"}}>Please don't include passwords, payment details or other sensitive information in this form.</p></aside></div></section>
  </>;
}
