// title.jsx
// The two-beat title: bold "I LIVE AGAIN" → exhausted "i live... again."
// This is the non-negotiable centerpiece. The dots must arrive one at a time,
// with real pauses, and "again." must land like exhaustion.

// Letter-by-letter rise for the bold title.
function BoldTitle({ palette, intensity = 1, mobile = false }) {
  const { localTime, duration } = useSprite();
  const text = 'I LIVE AGAIN';
  const letters = text.split('');

  // Per-letter entry timing (staggered)
  const perLetterDelay = 0.06;
  const entryDur = 0.45;
  const fadeOut = 1.2;
  const exitStart = Math.max(0, duration - fadeOut);

  const baseOpacity = localTime > exitStart
    ? 1 - Easing.easeInCubic(clamp((localTime - exitStart) / fadeOut, 0, 1))
    : 1;

  return (
    <div style={{
      position: 'absolute',
      left: 0, right: 0, top: '50%',
      transform: 'translateY(-50%)',
      textAlign: 'center',
      fontFamily: '"Cinzel", "Trajan Pro", serif',
      fontWeight: 800,
      fontSize: mobile ? 96 : 152,
      letterSpacing: mobile ? '0.08em' : '0.12em',
      color: palette.titleColor,
      lineHeight: 1,
      opacity: baseOpacity,
      textShadow: '0 4px 32px rgba(0,0,0,0.8)',
    }}>
      {letters.map((ch, i) => {
        const start = i * perLetterDelay;
        let o = 0, ty = 24, blur = 8;
        if (localTime >= start) {
          const t = Easing.easeOutCubic(clamp((localTime - start) / entryDur, 0, 1));
          o = t;
          ty = (1 - t) * 24;
          blur = (1 - t) * 8;
        }
        return (
          <span key={i} style={{
            display: 'inline-block',
            opacity: o,
            transform: `translateY(${ty}px)`,
            filter: `blur(${blur}px)`,
            whiteSpace: 'pre',
          }}>{ch}</span>
        );
      })}
    </div>
  );
}

// The exhausted reprise: lowercase italic, dots arriving one at a time with
// long pauses. Same words, opposite energy.
//
// Timing breakdown within sprite-local time:
//   0.0  - 1.4   "i live" fades in slowly, slightly off-center, smaller
//   2.5          first dot
//   3.8          second dot
//   5.1          third dot
//   6.5  - 8.0   "again" fades in (also slowly), then a beat
//   8.0  -       hold. eventually the period at the end.
function ExhaustedTitle({ palette, mobile = false }) {
  const { localTime, duration } = useSprite();

  // Slow rise for "i live"
  const phaseILive = clamp(localTime / 1.4, 0, 1);
  const iLiveOpacity = Easing.easeOutCubic(phaseILive) * 0.92;

  // Dots — each one fades in over ~0.3s then holds.
  const dotTimes = [2.5, 3.8, 5.1];
  const dots = dotTimes.map(start => {
    if (localTime < start) return 0;
    return Easing.easeOutCubic(clamp((localTime - start) / 0.4, 0, 1)) * 0.92;
  });

  // "again" fades in at 6.5
  const againStart = 6.5;
  const againOpacity = localTime < againStart ? 0 :
    Easing.easeOutCubic(clamp((localTime - againStart) / 1.5, 0, 1)) * 0.92;

  // Final period at 8.5 — the resignation
  const periodStart = 8.5;
  const periodOpacity = localTime < periodStart ? 0 :
    Easing.easeOutCubic(clamp((localTime - periodStart) / 1.0, 0, 1)) * 0.92;

  // Whole thing fades on exit
  const fadeOut = 2.5;
  const exitStart = Math.max(0, duration - fadeOut);
  const exitOpacity = localTime > exitStart
    ? 1 - Easing.easeInCubic(clamp((localTime - exitStart) / fadeOut, 0, 1))
    : 1;

  // Subtle drift downward — the line is sinking under its own weight.
  // Cap at 6s so the sink stops partway through and the line settles.
  const drift = Math.min(localTime, 6) * 1.2;

  const lineColor = palette.titleColor;

  const baseStyle = {
    fontFamily: '"EB Garamond", Garamond, serif',
    fontStyle: 'italic',
    fontWeight: 400,
    fontSize: mobile ? 56 : 68,
    letterSpacing: '0.01em',
    color: lineColor,
    textShadow: '0 2px 24px rgba(0,0,0,0.85)',
  };

  return (
    <div style={{
      position: 'absolute',
      left: 0, right: 0, top: '50%',
      transform: `translateY(calc(-50% + ${drift}px))`,
      textAlign: 'center',
      lineHeight: 1,
      opacity: exitOpacity,
      whiteSpace: 'nowrap',
    }}>
      <span style={{ ...baseStyle, opacity: iLiveOpacity }}>i live</span>
      <span style={{ ...baseStyle, opacity: dots[0], display: 'inline-block', width: '0.32em', textAlign: 'left' }}>.</span>
      <span style={{ ...baseStyle, opacity: dots[1], display: 'inline-block', width: '0.32em', textAlign: 'left' }}>.</span>
      <span style={{ ...baseStyle, opacity: dots[2], display: 'inline-block', width: '0.4em', textAlign: 'left' }}>.</span>
      <span style={{ ...baseStyle, opacity: againOpacity, marginLeft: '0.15em' }}> again</span>
      <span style={{ ...baseStyle, opacity: periodOpacity }}>.</span>
    </div>
  );
}

window.BoldTitle = BoldTitle;
window.ExhaustedTitle = ExhaustedTitle;
