import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Link href="/" className="brand"><span className="brand-mark">N</span><span><span className="brand-name">NEXORA</span><br/><span className="brand-sub">DIGITAL SOLUTIONS</span></span></Link>
            <p className="footer-copy">Independent web development for businesses ready to move forward. Built Beyond Expectations.</p>
          </div>
          <div className="footer-links">
            <Link href="/services">Services</Link><Link href="/work">Portfolio</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link>
          </div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} NEXORA Digital Solutions. All rights reserved.</span><span>Designed with intent. Built with precision.</span></div>
      </div>
    </footer>
  );
}
