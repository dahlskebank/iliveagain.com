const ERA_DURATION = 12;
const ERA_START = 6;
const ERA_FADE = 2;
const NUCLEAR_BREATH_START = 90;
const MUSHROOM_START = 92.5;
const MUSHROOM_DUR = 16;
const WHITE_START = MUSHROOM_START + MUSHROOM_DUR;
const WHITE_DUR = 1;
const BLACK_START = WHITE_START + WHITE_DUR;
const BLACK_DUR = 3.5;
const BOLD_TITLE_START = BLACK_START + BLACK_DUR;
const BOLD_TITLE_DUR = 4;
const EXHAUSTED_START = BOLD_TITLE_START + BOLD_TITLE_DUR;
const EXHAUSTED_DUR = 12;
const TOTAL_DURATION = EXHAUSTED_START + EXHAUSTED_DUR;
const AUDIO_CUT_START = WHITE_START;
const AUDIO_CUT_END = BOLD_TITLE_START;
const AUDIO_REPRISE_OFFSET = 23;
const DEFAULT_WHITE_DECAY = 0.3;
function Prologue({ palette, mobile = false }) {
  const { localTime, duration } = useSprite();
  const fadeIn = 2;
  const fadeOut = 1.5;
  const exitStart = Math.max(0, duration - fadeOut);
  let opacity = 1;
  if (localTime < fadeIn) {
    opacity = Easing.easeOutCubic(clamp(localTime / fadeIn, 0, 1));
  } else if (localTime > exitStart) {
    opacity = 1 - Easing.easeInCubic(clamp((localTime - exitStart) / fadeOut, 0, 1));
  }
  return /* @__PURE__ */ React.createElement(
    "div",
    {
      style: {
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity,
        pointerEvents: "none"
      }
    },
    /* @__PURE__ */ React.createElement(
      "div",
      {
        style: {
          fontFamily: "JetBrains Mono, ui-monospace, monospace",
          fontSize: mobile ? 32 : 24,
          letterSpacing: "0.32em",
          textTransform: "uppercase",
          color: palette.captionColor,
          textAlign: "center",
          lineHeight: 2.2
        }
      },
      /* @__PURE__ */ React.createElement("div", { style: { opacity: 0.55 } }, "two thousand years"),
      /* @__PURE__ */ React.createElement("div", { style: { marginTop: 14, opacity: 0.55 } }, "not a single grave")
    )
  );
}
function MushroomHold({ palette, mobile = false }) {
  const { localTime, duration } = useSprite();
  const t = clamp(localTime / duration, 0, 1);
  const PHASE_RISE = 0.18;
  const riseT = clamp(t / PHASE_RISE, 0, 1);
  const mushroomRise = Easing.easeOutCubic(riseT);
  const mushroomOpacity = mushroomRise;
  const driftPhase = t < PHASE_RISE ? 0 : (t - PHASE_RISE) / (1 - PHASE_RISE);
  const mushroomShift = mushroomRise * 4 + driftPhase * 3;
  const mushroomScale = 1.05 + mushroomRise * 0.015 + driftPhase * 0.01;
  const tremorAmt = (1 - riseT) * 0;
  const _unused = tremorAmt;
  const videoRef = React.useRef(null);
  React.useEffect(() => {
    const v = videoRef.current;
    if (!v || !v.duration || isNaN(v.duration)) return;
    const target = Math.min(localTime, v.duration - 0.05);
    const drift = Math.abs(v.currentTime - target);
    if (drift > 0.25) {
      try {
        v.currentTime = target;
      } catch (_) {
      }
    }
    if (v.paused) v.play().catch(() => {
    });
  }, [localTime]);
  return /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: 0, overflow: "hidden", background: "#000" } }, /* @__PURE__ */ React.createElement(
    "div",
    {
      style: {
        position: "absolute",
        inset: 0,
        opacity: mushroomOpacity,
        transform: `translateY(${-mushroomShift}px) scale(${mushroomScale})`,
        transformOrigin: "50% 70%",
        overflow: "hidden"
      }
    },
    /* @__PURE__ */ React.createElement(
      "video",
      {
        ref: videoRef,
        src: "assets/video/nuclear.mp4",
        autoPlay: true,
        playsInline: true,
        preload: "auto",
        style: {
          position: "absolute",
          left: "50%",
          top: "50%",
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: "translate(-50%, -50%)",
          filter: `saturate(0) contrast(${1.18 + driftPhase * 0.08}) brightness(${0.62 - driftPhase * 0.08})`
        }
      }
    ),
    palette && /* @__PURE__ */ React.createElement(
      "div",
      {
        style: {
          position: "absolute",
          inset: 0,
          background: palette.overlay,
          mixBlendMode: "multiply",
          opacity: 0.6
        }
      }
    ),
    !mobile && /* @__PURE__ */ React.createElement(
      "div",
      {
        style: {
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 50% 55%, transparent 25%, rgba(0,0,0,0.85) 75%)"
        }
      }
    )
  ));
}
function WhiteFrame({ whiteDecay }) {
  const { localTime, duration } = useSprite();
  const decay = clamp(whiteDecay, 0, 0.6);
  let opacity = 1;
  if (decay > 0 && localTime > duration - decay) {
    const tOut = (localTime - (duration - decay)) / decay;
    opacity = 1 - Easing.easeOutQuad(clamp(tOut, 0, 1));
  }
  return /* @__PURE__ */ React.createElement(
    "div",
    {
      style: {
        position: "absolute",
        inset: 0,
        background: "#fff",
        opacity
      }
    }
  );
}
function BlackFrame() {
  return /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: 0, background: "#000" } });
}
function ILiveAgain({ palette, intensity, whiteDecay = DEFAULT_WHITE_DECAY, mobile = false }) {
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Sprite, { start: 0, end: 6.5 }, /* @__PURE__ */ React.createElement(Prologue, { palette, mobile })), ERAS.map((era, i) => {
    const isLast = i === ERAS.length - 1;
    const start = ERA_START + i * ERA_DURATION;
    const end = isLast ? NUCLEAR_BREATH_START : start + ERA_DURATION + ERA_FADE;
    return /* @__PURE__ */ React.createElement(Sprite, { key: era.id, start, end }, /* @__PURE__ */ React.createElement(
      PaintingScene,
      {
        era,
        palette,
        intensity,
        mobile,
        fadeIn: ERA_FADE,
        fadeOut: ERA_FADE
      }
    ), /* @__PURE__ */ React.createElement(EraCaption, { era, palette, mobile, fadeIn: 2, fadeOut: 1.5 }));
  }), /* @__PURE__ */ React.createElement(Sprite, { start: NUCLEAR_BREATH_START, end: MUSHROOM_START + 0.1 }, /* @__PURE__ */ React.createElement(BlackFrame, null)), /* @__PURE__ */ React.createElement(Sprite, { start: NUCLEAR_BREATH_START + 0.2, end: MUSHROOM_START + 0.4 }, /* @__PURE__ */ React.createElement(NevadaLabel, { palette, mobile })), /* @__PURE__ */ React.createElement(Sprite, { start: MUSHROOM_START, end: WHITE_START }, /* @__PURE__ */ React.createElement(MushroomHold, { palette, mobile })), /* @__PURE__ */ React.createElement(Sprite, { start: WHITE_START, end: BLACK_START }, /* @__PURE__ */ React.createElement(WhiteFrame, { whiteDecay })), /* @__PURE__ */ React.createElement(Sprite, { start: BLACK_START, end: BOLD_TITLE_START + 0.5 }, /* @__PURE__ */ React.createElement(BlackFrame, null)), /* @__PURE__ */ React.createElement(Sprite, { start: BOLD_TITLE_START, end: BOLD_TITLE_START + BOLD_TITLE_DUR }, /* @__PURE__ */ React.createElement(BoldTitle, { palette, mobile })), /* @__PURE__ */ React.createElement(Sprite, { start: EXHAUSTED_START, end: EXHAUSTED_START + EXHAUSTED_DUR }, /* @__PURE__ */ React.createElement(ExhaustedTitle, { palette, mobile })));
}
function NevadaLabel({ palette, mobile = false }) {
  const { localTime, duration } = useSprite();
  const t = clamp(localTime / duration, 0, 1);
  const opacity = t < 0.5 ? Easing.easeOutCubic(t * 2) : 1 - Easing.easeInCubic((t - 0.5) * 2);
  return /* @__PURE__ */ React.createElement(
    "div",
    {
      style: {
        position: "absolute",
        left: 0,
        right: 0,
        top: "50%",
        transform: "translateY(-50%)",
        textAlign: "center",
        opacity,
        fontFamily: "JetBrains Mono, ui-monospace, monospace",
        fontSize: mobile ? 26 : 18,
        letterSpacing: "0.4em",
        textTransform: "uppercase",
        color: palette.captionColor,
        textShadow: "0 2px 16px rgba(0,0,0,0.95)"
      }
    },
    /* @__PURE__ */ React.createElement("div", { style: { opacity: 0.6 } }, "Nevada Test Site"),
    /* @__PURE__ */ React.createElement(
      "div",
      {
        style: {
          margin: "18px auto",
          width: 50,
          height: 1,
          background: palette.captionColor,
          opacity: 0.5
        }
      }
    ),
    /* @__PURE__ */ React.createElement("div", { style: { fontSize: mobile ? 32 : 22 } }, "1955")
  );
}
window.ILiveAgain = ILiveAgain;
window.SCENE_DURATION = TOTAL_DURATION;
window.AUDIO_CUT_START = AUDIO_CUT_START;
window.AUDIO_CUT_END = AUDIO_CUT_END;
window.AUDIO_REPRISE_OFFSET = AUDIO_REPRISE_OFFSET;
