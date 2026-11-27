import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = { title: "Services" };
const items = [
  ["Full website development","Business websites, landing pages and multi-page experiences built to look professional, load quickly and guide visitors toward action.",["Responsive layouts","Custom UI implementation","CMS or content integration","SEO foundations"]],
  ["Backend development","The systems behind your product: structured APIs, data models, authentication and integrations.",["REST API development","Database design","Authentication and permissions","Third-party integrations"]],
  ["Web applications","Custom browser-based applications designed around the way your team or customers actually work.",["Workflow-focused interfaces","User accounts and roles","Data-driven functionality","Deployment guidance"]],
  ["Custom dashboards & admin panels","A clear operational view of the information and actions that matter to your business.",["Admin and staff views","User and content management","Analytics and reporting","Access-control design"]],
  ["Bug fixing & maintenance","Practical support for existing websites and applications, from isolated bugs to ongoing improvements.",["Bug investigation","Responsive and UI fixes","Performance improvements","Maintenance and updates"]]
];
export default function ServicesPage() {
  return <>
    <section className="page-hero"><div className="container"><span className="eyebrow">Our services</span><h1>Thoughtful development.<br/><span className="gradient-text">Practical outcomes.</span></h1><p>Choose a focused service or combine capabilities into a complete solution. The technology is selected to fit the project, not the other way around.</p></div></section>
    <section className="section"><div className="container"><div className="grid-2">{items.map(([title,desc,features],i)=><article className="card" key={title as string}><span className="service-number">0{i+1} / CAPABILITY</span><h3>{title as string}</h3><p>{desc as string}</p><div className="tags" style={{marginTop:22}}>{(features as string[]).map(f=><span className="tag" key={f}>{f}</span>)}</div></article>)}</div><div style={{marginTop:55}}><Link href="/contact" className="button">Tell us about your project ↗</Link></div></div></section>
  </>;
}
