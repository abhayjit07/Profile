import React from "react";

export default function PageFooter() {
  return (
    <footer
      style={{
        borderTop: "2px solid #2c2416",
        paddingTop: "28px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontFamily: "'Courier New', monospace",
        fontSize: "0.6rem",
        color: "#9a8a74",
        letterSpacing: "0.12em",
        textTransform: "uppercase",
      }}
    >
      <span>Property of The Archive</span>
      <span>✦ Do Not Duplicate ✦</span>
      <span>All Rights Withheld</span>
    </footer>
  );
}
