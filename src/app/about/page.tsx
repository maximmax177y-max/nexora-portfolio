import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "About" };
export default function AboutPage() {
  return <>
    <section className="page-hero"><div className="container"><span className="eyebrow">About NEXORA</span><h1>Independent by design.<br/><span className="gradient-text">Focused on your goals.</span></h1><p>NEXORA Digital Solutions is an independent development brand delivering tailored web experiences, application functionality and backend systems.</p></div></section>
    <section className="section"><div className="container detail-grid"><div><span className="eyebrow">Our approach</span><h2 style={{margin:"15px 0 24px"}}>The right solution starts with the right questions.</h2><p>Every project has different constraints, users and priorities. We start by understanding the problem, then choose an appropriate technology stack and delivery plan. The goal is not to add complexity. It is to build something useful, maintainable and clear.</p><p style={{marginTop:18}}>Clients work directly with the developer throughout the process, with clear communication around scope, progress and handover.</p></div><aside className="detail-sidebar"><h3>What to expect</h3><p>Direct communication</p><p>Project-specific technology choices</p><p>Clear scope and milestones</p><p>Responsive implementation</p><p>Practical handover documentation</p></aside></div></section>
    <section className="section-sm"><div className="container"><div className="cta-panel"><div><span className="eyebrow">Built Beyond Expectations</span><h2>Have a challenge worth solving?</h2><p>Let's discuss what you need and whether NEXORA is the right fit.</p></div><Link href="/contact" className="button">Get in touch ↗</Link></div></div></section>
  </>;
}
