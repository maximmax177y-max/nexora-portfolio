"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  ["Services", "/services"],
  ["Work", "/work"],
  ["About", "/about"],
  ["FAQ", "/faq"]
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container nav">
        <Link href="/" className="brand" aria-label="NEXORA home">
          <span className="brand-mark">N</span>
          <span><span className="brand-name">NEXORA</span><br/><span className="brand-sub">DIGITAL SOLUTIONS</span></span>
        </Link>
        <nav className="nav-links" aria-label="Main navigation">
          {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <Link className="nav-cta" href="/contact">Start a project <span>↗</span></Link>
        <button className="mobile-menu button secondary" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">{open ? "Close" : "Menu"}</button>
      </div>
      {open && <nav className="container" style={{display:"grid",gap:14,paddingBottom:18}}>{links.map(([label,href])=><Link key={href} href={href} onClick={()=>setOpen(false)}>{label}</Link>)}<Link href="/contact" onClick={()=>setOpen(false)}>Start a project ↗</Link></nav>}
    </header>
  );
}
