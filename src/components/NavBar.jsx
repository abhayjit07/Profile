import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "Experience", path: "/projects" },
  { label: "Education", path: "/education" },
  { label: "Projects", path: "/funprojects" },
  { label: "Beyond", path: "/beyond" },
  { label: "Contact", path: "/contact" },
];

const THEME = {
  bg: "rgba(0, 0, 0, 0.72)",
  drawerBg: "rgba(5, 5, 5, 0.96)",
  text: "#f5f5f5",
  muted: "#8a8a8a",
  border: "#1f1f1f",
};

const NAV_STYLES = `
  .nav-inner {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px 32px;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .nav-desktop {
    display: flex;
    align-items: center;
    gap: 40px;
  }

  .nav-mobile-bar {
    display: none;
    width: 100%;
    align-items: center;
    justify-content: space-between;
  }

  .nav-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    border: 1px solid #262626;
    border-radius: 8px;
    padding: 8px;
    color: #f5f5f5;
    cursor: pointer;
    transition: border-color 0.2s ease, background 0.2s ease;
  }

  .nav-toggle:hover {
    border-color: #3f3f3f;
    background: rgba(255, 255, 255, 0.04);
  }

  .nav-drawer {
    display: none;
  }

  @media (max-width: 820px) and (min-width: 681px) {
    .nav-inner {
      padding: 18px 24px;
    }

    .nav-desktop {
      gap: 26px;
    }
  }

  @media (max-width: 680px) {
    .nav-inner {
      padding: 14px 20px;
      justify-content: space-between;
    }

    .nav-desktop {
      display: none;
    }

    .nav-mobile-bar {
      display: flex;
    }

    .nav-drawer {
      display: flex;
      flex-direction: column;
      background: ${THEME.drawerBg};
      backdrop-filter: blur(14px);
      border-top: 1px solid ${THEME.border};
      padding: 8px 20px 18px;
      animation: navSlideDown 0.18s ease both;
    }
  }

  @keyframes navSlideDown {
    from {
      opacity: 0;
      transform: translateY(-6px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

function NavBar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const activeLink = NAV_LINKS.find((l) => l.path === location.pathname);

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <style>{NAV_STYLES}</style>

      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: THEME.bg,
          backdropFilter: "blur(10px)",
          borderBottom: `1px solid ${THEME.border}`,
        }}
      >
        <div className="nav-inner">
          {/* DESKTOP LINKS */}
          <div className="nav-desktop">
            {NAV_LINKS.map((link) => {
              const active = location.pathname === link.path;

              return (
                <Link
                  key={link.label}
                  to={link.path}
                  style={{
                    position: "relative",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.7rem",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    whiteSpace: "nowrap",
                    color: active ? THEME.text : THEME.muted,
                    textDecoration: "none",
                    transition: "color 0.25s ease",
                  }}
                >
                  {link.label}

                  {/* Underline animation */}
                  <span
                    style={{
                      position: "absolute",
                      left: 0,
                      bottom: -8,
                      height: "1px",
                      width: active ? "100%" : "0%",
                      background: THEME.text,
                      transition: "width 0.3s ease",
                    }}
                  />
                </Link>
              );
            })}
          </div>

          {/* MOBILE HEADER BAR */}
          <div className="nav-mobile-bar">
            <Link
              to="/"
              onClick={() => setOpen(false)}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.72rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: THEME.text,
                textDecoration: "none",
              }}
            >
              {activeLink ? activeLink.label : "Menu"}
            </Link>

            <button
              type="button"
              className="nav-toggle"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav-menu"
              onClick={() => setOpen((prev) => !prev)}
            >
              {open ? (
                <X size={18} strokeWidth={1.75} />
              ) : (
                <Menu size={18} strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        {/* MOBILE DROPDOWN */}
        {open && (
          <div id="mobile-nav-menu" className="nav-drawer">
            {NAV_LINKS.map((link, idx) => {
              const active = location.pathname === link.path;
              return (
                <Link
                  key={link.label}
                  to={link.path}
                  onClick={() => setOpen(false)}
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.8rem",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: active ? THEME.text : THEME.muted,
                    textDecoration: "none",
                    padding: "14px 4px",
                    borderBottom:
                      idx < NAV_LINKS.length - 1
                        ? `1px solid ${THEME.border}`
                        : "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    transition: "color 0.2s ease",
                  }}
                >
                  <span>{link.label}</span>
                  {active && (
                    <span
                      style={{
                        width: 5,
                        height: 5,
                        borderRadius: "50%",
                        background: THEME.text,
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </div>
        )}
      </nav>
    </>
  );
}

export default NavBar;
