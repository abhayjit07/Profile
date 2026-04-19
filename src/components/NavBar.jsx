import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "Experience", path: "/projects" },
  { label: "Blogs", path: "/funprojects" },
];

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
        background: "rgba(240,235,224,0.95)",
        borderBottom: "2px solid #2c2416",
        backdropFilter: "blur(4px)",
      }}
    >
      <div style={{ height: "3px", background: "#c49a2c" }} />
      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
          padding: "12px 40px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", gap: "28px" }}>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              style={{
                fontFamily: "'Courier New',monospace",
                fontSize: "0.78rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: location.pathname === link.path ? "#17130c" : "#9a8a74",
                textDecoration: "none",
                borderBottom:
                  location.pathname === link.path
                    ? "1.5px solid #2c2416"
                    : "1.5px solid transparent",
                paddingBottom: "2px",
                transition: "color 0.2s, border-color 0.2s",
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
