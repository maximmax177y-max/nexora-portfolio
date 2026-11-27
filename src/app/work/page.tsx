import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/projects";
export const metadata: Metadata = { title: "Portfolio" };
export default function WorkPage() {
  return <>
    <section className="page-hero"><div className="container"><span className="eyebrow">Selected work</span><h1>Built to demonstrate.<br/><span className="gradient-text">Designed to deliver.</span></h1><p>Explore concept projects and technical demonstrations. Each case study clearly identifies its status and the capabilities it is intended to showcase.</p></div></section>
    <section className="section"><div className="container"><div className="grid-2">{projects.map((p,i)=><Link href={`/work/${p.slug}`} className="project-card" key={p.slug}><div className="project-visual"><div className="mock-window"><div className="mock-bar"><i/><i/><i/></div><div className="mock-content"><div className="mock-block tall"/><div className="mock-block"/><div className="mock-block"/></div></div></div><div className="project-info"><div className="project-topline"><span>{p.category}</span><span>{p.status}</span></div><h3>{p.name}</h3><p>{p.summary}</p><div className="tags">{p.stack.map(t=><span className="tag" key={t}>{t}</span>)}</div></div></Link>)}</div><p style={{fontSize:".8rem",marginTop:25}}>Portfolio integrity: concept and planned demonstration projects are labeled honestly and are not represented as commissioned client work.</p></div></section>
  </>;
}
