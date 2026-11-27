import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "FAQ" };
const faqs = [
["What kinds of projects do you take on?","Business websites, backend development, web applications, custom dashboards and admin panels, plus bug fixing and maintenance."],
["How do you choose the technology?","The stack is selected based on requirements such as functionality, scale, integrations, maintainability, hosting and budget."],
["Can you work with an existing website or codebase?","Yes. Existing projects can be reviewed for bug fixes, improvements, integrations or ongoing maintenance. Access and scope are agreed before work begins."],
["How does the project process work?","We clarify requirements, agree on scope and milestones, build and review the work, then test and prepare a handover."],
["Do you provide hosting?","NEXORA can deploy to an agreed hosting environment, including a client-provided VPS. Hosting, domain and third-party service costs are separate unless explicitly included in a proposal."],
["Are the portfolio projects client projects?","The initial showcase includes self-initiated concepts and planned demonstrations. They are labeled transparently and are not presented as paid client work."]
];
export default function FAQPage() {
  return <>
    <section className="page-hero"><div className="container"><span className="eyebrow">Frequently asked questions</span><h1>Good questions.<br/><span className="gradient-text">Clear answers.</span></h1><p>A few details about how NEXORA approaches projects and collaboration.</p></div></section>
    <section className="section"><div className="container content-narrow">{faqs.map(([q,a])=><article className="faq-item" key={q}><h3>{q}</h3><p>{a}</p></article>)}<div style={{marginTop:40}}><Link className="button" href="/contact">Ask about your project ↗</Link></div></div></section>
  </>;
}
