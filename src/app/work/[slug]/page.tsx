import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return { title: project?.name ?? "Project" };
}
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((item) => item.slug === slug);
  if (!p) notFound();
  return <>
    <section className="page-hero"><div className="container"><Link className="text-link" href="/work">← Back to work</Link><div style={{marginTop:30}}><span className="eyebrow">{p.category} · {p.status}</span><h1>{p.name}</h1><p>{p.summary}</p></div></div></section>
    <section className="section"><div className="container detail-grid"><div className="content-narrow"><span className="eyebrow">Project overview</span><h2 style={{margin:"14px 0 22px"}}>The thinking behind the build.</h2><p>{p.description}</p><h3 style={{margin:"38px 0 18px"}}>Key capabilities</h3><ul style={{color:"#b9bec7",paddingLeft:20,lineHeight:2.1}}>{p.features.map(f=><li key={f}>{f}</li>)}</ul><h3 style={{margin:"34px 0 16px"}}>Implementation approach</h3><p>The final architecture, integrations and hosting configuration should be confirmed against the project requirements before production development begins.</p></div><aside className="detail-sidebar"><h3>Project details</h3><p><strong>Type</strong><br/>{p.category}</p><p><strong>Status</strong><br/>{p.status}</p><p><strong>Technology direction</strong><br/>{p.stack.join(", ")}</p><p><strong>Project type</strong><br/>Self-initiated portfolio concept</p><Link className="button" style={{width:"100%",marginTop:20}} href="/contact">Build something similar ↗</Link></aside></div></section>
  </>;
}
