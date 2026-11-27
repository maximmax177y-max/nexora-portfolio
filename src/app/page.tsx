import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/data/projects";

const services = [
  ["01","✧","Full website development","Responsive, polished websites designed around your business goals and customer journey."],
  ["02","⌘","Backend development","Reliable APIs, databases, authentication and server-side systems built for your requirements."],
  ["03","▣","Web applications","Custom browser-based tools that turn complex workflows into simple experiences."],
  ["04","▤","Dashboards & admin panels","Purpose-built control panels for managing users, content, operations and data."],
  ["05","⌁","Bug fixing & maintenance","Focused troubleshooting, improvements, performance checks and ongoing technical support."]
];

export default function HomePage() {
  return <>
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">Independent development · Worldwide</span>
          <h1>Digital ideas.<br/><span className="gradient-text">Built beyond</span><br/>expectations.</h1>
          <p>NEXORA creates purposeful websites, web applications and backend systems for businesses that expect more from their digital presence.</p>
          <div className="hero-actions"><Link className="button" href="/contact">Start a project <span>↗</span></Link><Link className="button secondary" href="/work">Explore our work</Link></div>
          <div className="hero-meta"><span>Direct developer communication</span><span>Tailored technology choices</span><span>Built for real workflows</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract NEXORA brand illustration">
          <div className="orbit"><div className="orbit-core">N</div><span className="orbit-label one">WEB DEVELOPMENT</span><span className="orbit-label two">BACKEND SYSTEMS</span><span className="orbit-label three">CUSTOM SOLUTIONS</span></div>
        </div>
      </div>
    </section>
    <section className="section-sm">
      <div className="container"><SectionHeading eyebrow="What we do" title="Development that solves real problems." description="From a first business website to a custom platform, every solution starts with understanding what you need to achieve."/>
        <div className="grid-3">{services.map(([n,icon,title,desc])=><article className="card" key={n}><span className="service-number">{n} / SERVICE</span><div className="service-icon">{icon}</div><h3>{title}</h3><p>{desc}</p></article>)}</div>
      </div>
    </section>
    <section className="section">
      <div className="container"><SectionHeading eyebrow="Selected work" title="Ideas shaped into digital products." description="A growing collection of independent concept builds, designed to demonstrate our approach to product thinking and development."/>
        <div className="grid-2">{projects.slice(0,2).map((p,i)=><Link href={`/work/${p.slug}`} className="project-card" key={p.slug}><div className="project-visual"><div className="mock-window"><div className="mock-bar"><i/><i/><i/></div><div className="mock-content"><div className="mock-block tall"/><div className="mock-block"/><div className="mock-block"/></div></div></div><div className="project-info"><div className="project-topline"><span>{p.category}</span><span>0{i+1}</span></div><h3>{p.name}</h3><p>{p.summary}</p><div className="tags">{p.stack.slice(0,3).map(t=><span className="tag" key={t}>{t}</span>)}</div></div></Link>)}</div>
        <div style={{marginTop:28}}><Link className="text-link" href="/work">View all projects <span>→</span></Link></div>
      </div>
    </section>
    <section className="section-sm">
      <div className="container"><SectionHeading eyebrow="How we work" title="A clear process. No unnecessary complexity."/>
        <div className="process-list">{[["01","Discover","We clarify the goal, audience, scope and success criteria."],["02","Plan","We define the right technical approach and delivery milestones."],["03","Build","We develop, review and refine the solution with your feedback."],["04","Launch","We test, deploy and provide a clear handover."]].map(([n,t,d])=><div className="process-item" key={n}><b>{n} / 04</b><h3>{t}</h3><p>{d}</p></div>)}</div>
      </div>
    </section>
    <section className="section-sm"><div className="container"><div className="cta-panel"><div><span className="eyebrow">Have a project in mind?</span><h2>Let's build something that works beautifully.</h2><p>Tell us what you're planning. We'll help turn the requirements into a practical development plan.</p></div><Link className="button" href="/contact">Discuss your project ↗</Link></div></div></section>
  </>;
}
