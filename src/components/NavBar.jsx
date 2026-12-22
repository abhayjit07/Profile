import { Link, useLocation } from "react-router-dom";

const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "Experience", path: "/projects" },
  { label: "Education", path: "/education" },
  { label: "Projects", path: "/funprojects" },
  { label: "Beyond", path: "/beyond" },
  { label: "Contact", path: "/contact" },
];

const THEME = {
  bg: "rgba(0, 0, 0, 0.6)",
  text: "#f5f5f5",
  muted: "#8a8a8a",
  border: "#1f1f1f",
};

function NavBar() {
  const location = useLocation();

  return (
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
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "20px 32px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", gap: "40px" }}>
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
      </div>
    </nav>
  );
}

export default NavBar;