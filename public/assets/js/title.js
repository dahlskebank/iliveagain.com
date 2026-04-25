function BoldTitle({ palette, intensity = 1, mobile = false }) {
  const { localTime, duration } = useSprite();
  const text = "I LIVE AGAIN";
  const letters = text.split("");
  const perLetterDelay = 0.06;
  const entryDur = 0.45;
  const fadeOut = 1.2;
  const exitStart = Math.max(0, duration - fadeOut);
  const baseOpacity = localTime > exitStart ? 1 - Easing.easeInCubic(clamp((localTime - exitStart) / fadeOut, 0, 1)) : 1;
  return /* @__PURE__ */ React.createElement("div", { style: {
    position: "absolute",
    left: 0,
    right: 0,
    top: "50%",
    transform: "translateY(-50%)",
    textAlign: "center",
    fontFamily: '"Cinzel", "Trajan Pro", serif',
    fontWeight: 800,
    fontSize: mobile ? 96 : 152,
    letterSpacing: mobile ? "0.08em" : "0.12em",
    color: palette.titleColor,
    lineHeight: 1,
    opacity: baseOpacity,
    textShadow: "0 4px 32px rgba(0,0,0,0.8)"
  } }, letters.map((ch, i) => {
    const start = i * perLetterDelay;
    let o = 0, ty = 24, blur = 8;
    if (localTime >= start) {
      const t = Easing.easeOutCubic(clamp((localTime - start) / entryDur, 0, 1));
      o = t;
      ty = (1 - t) * 24;
      blur = (1 - t) * 8;
    }
    return /* @__PURE__ */ React.createElement("span", { key: i, style: {
      display: "inline-block",
      opacity: o,
      transform: `translateY(${ty}px)`,
      filter: `blur(${blur}px)`,
      whiteSpace: "pre"
    } }, ch);
  }));
}
function ExhaustedTitle({ palette, mobile = false }) {
  const { localTime, duration } = useSprite();
  const phaseILive = clamp(localTime / 1.4, 0, 1);
  const iLiveOpacity = Easing.easeOutCubic(phaseILive) * 0.92;
  const dotTimes = [2.5, 3.8, 5.1];
  const dots = dotTimes.map((start) => {
    if (localTime < start) return 0;
    return Easing.easeOutCubic(clamp((localTime - start) / 0.4, 0, 1)) * 0.92;
  });
  const againStart = 6.5;
  const againOpacity = localTime < againStart ? 0 : Easing.easeOutCubic(clamp((localTime - againStart) / 1.5, 0, 1)) * 0.92;
  const periodStart = 8.5;
  const periodOpacity = localTime < periodStart ? 0 : Easing.easeOutCubic(clamp((localTime - periodStart) / 1, 0, 1)) * 0.92;
  const fadeOut = 2.5;
  const exitStart = Math.max(0, duration - fadeOut);
  const exitOpacity = localTime > exitStart ? 1 - Easing.easeInCubic(clamp((localTime - exitStart) / fadeOut, 0, 1)) : 1;
  const drift = Math.min(localTime, duration) * 1.2;
  const lineColor = palette.titleColor;
  const baseStyle = {
    fontFamily: '"EB Garamond", Garamond, serif',
    fontStyle: "italic",
    fontWeight: 400,
    fontSize: mobile ? 56 : 68,
    letterSpacing: "0.01em",
    color: lineColor,
    textShadow: "0 2px 24px rgba(0,0,0,0.85)"
  };
  return /* @__PURE__ */ React.createElement("div", { style: {
    position: "absolute",
    left: 0,
    right: 0,
    top: "50%",
    transform: `translateY(calc(-50% + ${drift}px))`,
    textAlign: "center",
    lineHeight: 1,
    opacity: exitOpacity,
    whiteSpace: "nowrap"
  } }, /* @__PURE__ */ React.createElement("span", { style: { ...baseStyle, opacity: iLiveOpacity } }, "i live"), /* @__PURE__ */ React.createElement("span", { style: { ...baseStyle, opacity: dots[0], display: "inline-block", width: "0.32em", textAlign: "left" } }, "."), /* @__PURE__ */ React.createElement("span", { style: { ...baseStyle, opacity: dots[1], display: "inline-block", width: "0.32em", textAlign: "left" } }, "."), /* @__PURE__ */ React.createElement("span", { style: { ...baseStyle, opacity: dots[2], display: "inline-block", width: "0.4em", textAlign: "left" } }, "."), /* @__PURE__ */ React.createElement("span", { style: { ...baseStyle, opacity: againOpacity, marginLeft: "0.15em" } }, " again"), /* @__PURE__ */ React.createElement("span", { style: { ...baseStyle, opacity: periodOpacity } }, "."));
}
window.BoldTitle = BoldTitle;
window.ExhaustedTitle = ExhaustedTitle;
