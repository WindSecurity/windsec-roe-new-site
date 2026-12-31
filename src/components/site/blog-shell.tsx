import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu as MenuIcon, X } from "lucide-react";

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

      <footer className="site-footer">
        <div className="footer-banner" aria-label="Roe by Windsec, open source">
          <a className="footer-banner-side" href="https://windsec.space">
            WINDSEC <ArrowUpRight aria-hidden="true" />
          </a>
          <Link className="footer-banner-title" to="/">
            Roe
          </Link>
          <a
            className="footer-banner-side footer-banner-open-source"
            href="https://github.com/WindSecurity/roe"
          >
            OPEN SOURCE <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          {[...sectionsBefore, ...sectionsAfter].map((item) => (
            <Link to="/" hash={item.hash} key={item.hash}>
              {item.label}
            </Link>
          ))}
          <Link to="/blogs">Blogs</Link>
          <a href="https://github.com/WindSecurity/roe">GitHub</a>
        </nav>
        <span className="footer-copyright">ROE 0.5 · ENTERPRISE 0.5.0</span>
      </footer>
    </div>
  );
}
