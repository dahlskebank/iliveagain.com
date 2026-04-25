function SplashGate({ onStart }) {
  return /* @__PURE__ */ React.createElement(
    "div",
    {
      onClick: onStart,
      style: {
        position: "absolute",
        inset: 0,
        background: "#000",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        userSelect: "none",
        zIndex: 100
      }
    },
    /* @__PURE__ */ React.createElement("div", { style: {
      fontFamily: "Cinzel, serif",
      fontSize: "clamp(28px, 5vw, 56px)",
      fontWeight: 600,
      letterSpacing: "0.32em",
      color: "rgba(216, 200, 168, 0.85)",
      textAlign: "center",
      marginBottom: "clamp(36px, 5vh, 72px)",
      lineHeight: 1.2
    } }, "I LIVE", /* @__PURE__ */ React.createElement("br", null), "AGAIN"),
    /* @__PURE__ */ React.createElement("div", { style: {
      fontFamily: "JetBrains Mono, ui-monospace, monospace",
      fontSize: "clamp(12px, 1.4vw, 16px)",
      letterSpacing: "0.4em",
      color: "rgba(184, 169, 138, 0.7)",
      textAlign: "center",
      textTransform: "uppercase",
      animation: "splash-pulse 2.4s ease-in-out infinite"
    } }, "Tap to begin"),
    /* @__PURE__ */ React.createElement("style", null, `
        @keyframes splash-pulse {
          0%, 100% { opacity: 0.45; }
          50%      { opacity: 1; }
        }
      `)
  );
}
window.SplashGate = SplashGate;
