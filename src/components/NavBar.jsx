import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "Projects", path: "/projects" },
  { label: "About", path: "/about" },
  { label: "Research", path: "/research" },
  { label: "Publications", path: "/publications" },
  { label: "Contact", path: "/contact" },
];

function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      display: "flex", justifyContent: "space-between", alignItems: "center",
      padding: "16px 48px",
      background: scrolled ? "rgba(0,0,0,0.85)" : "transparent",
      backdropFilter: scrolled ? "blur(6px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(0,255,65,0.1)" : "none",
      transition: "all 0.4s",
    }}>
      <div style={{
        fontFamily: "'Share Tech Mono', monospace",
        color: "#00ff41", fontSize: "1.1rem",
        letterSpacing: "0.2em",
        textShadow: "0 0 10px rgba(0,255,65,0.6)",
      }}>
        &gt; MORPHEUS_
      </div>
      <div style={{ display: "flex", gap: "32px" }}>
        {NAV_LINKS.map((link) => (
          <Link
            key={link.label}
            to={link.path}
            style={{
              background: "none", border: "none",
              color: location.pathname === link.path ? "#00ff41" : "#4a7c59",
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: "0.8rem", letterSpacing: "0.15em",
              textTransform: "uppercase", cursor: "pointer",
              textShadow: location.pathname === link.path ? "0 0 8px rgba(0,255,65,0.5)" : "none",
              transition: "color 0.2s", padding: "4px 0",
              borderBottom: location.pathname === link.path ? "1px solid #00ff41" : "1px solid transparent",
              textDecoration: "none",
            }}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export default NavBar;
