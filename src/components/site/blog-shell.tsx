import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Menu as MenuIcon, X } from "lucide-react";
import { WindStreams } from "@/components/site/wind-streams";

const sectionsBefore = [
  { label: "Why Roe", hash: "why" },
  { label: "Threats", hash: "threats" },
  { label: "Features", hash: "features" },
];

const sectionsAfter = [
  { label: "Editions", hash: "editions" },
  { label: "FAQ", hash: "faq" },
];

export function BlogShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <div className="blog-shell">
      <header className="blog-header">
        <div className="blog-header-inner">
          <Link className="blog-wordmark" to="/" aria-label="Roe home">
            ROE
          </Link>
          <nav
            className={`blog-nav${menuOpen ? " is-open" : ""}`}
            id="blog-nav"
            aria-label="Main navigation"
          >
            {sectionsBefore.map((item) => (
              <Link to="/" hash={item.hash} key={item.hash} onClick={closeMenu}>
                {item.label}
              </Link>
            ))}
            <Link className="is-current" to="/blogs" onClick={closeMenu}>
              Blogs
            </Link>
            {sectionsAfter.map((item) => (
              <Link to="/" hash={item.hash} key={item.hash} onClick={closeMenu}>
                {item.label}
              </Link>
            ))}
          </nav>
          <Link className="blog-cta" to="/" hash="get-started">
            Get started
          </Link>
          <button
            type="button"
            className="blog-menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="blog-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <MenuIcon aria-hidden="true" />}
          </button>
        </div>
      </header>

      {children}

      <footer className="site-footer wind-host">
        <WindStreams />
        <div className="footer-word-wrap">
          <Link className="footer-word" to="/" aria-label="WindSec, home page">
            WindSec
          </Link>
        </div>
        <div className="footer-row">
          <nav className="footer-links" aria-label="Footer navigation">
            {[...sectionsBefore, ...sectionsAfter].map((item) => (
              <Link to="/" hash={item.hash} key={item.hash}>
                {item.label}
              </Link>
            ))}
            <Link to="/blogs">Blogs</Link>
            <a href="https://github.com/WindSecurity/roe">GitHub</a>
          </nav>
          <span className="footer-copyright">ROE 0.5 · ENTERPRISE 0.5.0 · OPEN SOURCE</span>
        </div>
      </footer>
    </div>
  );
}
