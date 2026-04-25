const ERAS = [
  {
    id: "bronze",
    // No label, no caption: beyond time, before man started counting time.
    caption: "I should have died here.",
    src: "assets/paintings/bronze.jpg",
    mobileSrc: "assets/paintings-mobile/bronze.jpg",
    fallbackBg: "#3a3328",
    // Push toward the fallen central warrior — bias toward his head/chest
    // rather than dead center, since the body lies left-of-center.
    // Mobile: chest-plate of the laid-out warrior (slightly left, near bottom).
    focusX: 0.45,
    focusY: 0.7,
    mobileFocusX: 0.45,
    mobileFocusY: 0.72,
    startScale: 1,
    endScale: 1.22
  },
  {
    id: "christ",
    label: "Judea, c. 33",
    caption: "I should have died here.",
    src: "assets/paintings/christ.jpg",
    mobileSrc: "assets/paintings-mobile/christ.jpg",
    fallbackBg: "#3a352c",
    // Push toward Christ on the cross — the cross sits well right of
    // center in the 16:9 crop (around x=0.7).
    // Mobile: cross is left-of-center; push toward Christ's torso.
    focusX: 0.7,
    focusY: 0.4,
    mobileFocusX: 0.4,
    mobileFocusY: 0.42,
    startScale: 1,
    endScale: 1.22
  },
  {
    id: "viking",
    label: "North Sea, c. 870",
    caption: "I should have died here.",
    src: "assets/paintings/viking.jpg",
    mobileSrc: "assets/paintings-mobile/viking.jpg",
    fallbackBg: "#2a2520",
    // Push toward the burning ship's flames — they sit mid-height right,
    // not the upper smoke column.
    // Mobile: burning ship sits center-right, mid-height.
    focusX: 0.7,
    focusY: 0.55,
    mobileFocusX: 0.6,
    mobileFocusY: 0.5,
    startScale: 1,
    endScale: 1.2
  },
  {
    id: "crusader",
    label: "Levant, 1192",
    caption: "I should have died here.",
    src: "assets/paintings/crusader.jpg",
    mobileSrc: "assets/paintings-mobile/crusader.jpg",
    fallbackBg: "#2c2820",
    // Push toward knight + tattered banner — knight sits well right
    // of center in the 16:9 crop and roughly mid-height.
    // Mobile: knight on horse sits center-right, lower half.
    focusX: 0.75,
    focusY: 0.55,
    mobileFocusX: 0.55,
    mobileFocusY: 0.65,
    startScale: 1,
    endScale: 1.22
  },
  {
    id: "inquisition",
    label: "Castile, 1495",
    caption: "I should have died here.",
    src: "assets/paintings/inquisition2.jpg",
    mobileSrc: "assets/paintings-mobile/inquisition.jpg",
    fallbackBg: "#3a2a1c",
    // Push toward the glowing embers at the foot of the stakes (lower-left).
    // Mobile: glowing embers at the foot of the leftmost stake, lower-left.
    focusX: 0.4,
    focusY: 0.65,
    mobileFocusX: 0.3,
    mobileFocusY: 0.7,
    startScale: 1,
    endScale: 1.22
  },
  {
    id: "antietam",
    label: "Maryland, 1862",
    caption: "I should have died here.",
    src: "assets/paintings/antietam2.jpg",
    mobileSrc: "assets/paintings-mobile/antietam.jpg",
    fallbackBg: "#2e2820",
    // Push tighter on the seated, surviving soldier on the right —
    // he sits at roughly x=0.82, y=0.72 in the 16:9 crop.
    // Mobile: same survivor, sitting roughly mid-frame.
    focusX: 0.82,
    focusY: 0.72,
    mobileFocusX: 0.55,
    mobileFocusY: 0.55,
    startScale: 1,
    endScale: 1.22
  },
  {
    id: "easternfront",
    label: "Stalingrad, 1943",
    caption: "I should have died here.",
    src: "assets/paintings/i-live-again_stalingrad.jpg",
    mobileSrc: "assets/paintings-mobile/i-live-again_stalingrad-mobile.jpg",
    fallbackBg: "#2a261c",
    // Push toward the left side of the Stalingrad frame.
    // Mobile: lone figure standing in the snow ruins, left of center, mid-height.
    focusX: 0.3,
    focusY: 0.55,
    mobileFocusX: 0.4,
    mobileFocusY: 0.55,
    startScale: 1,
    endScale: 1.22
  }
];
function PaintingScene({ era, fadeIn = 1.6, fadeOut = 1.6, palette, intensity = 1, mobile = false }) {
  const { localTime, duration } = useSprite();
  const exitStart = Math.max(0, duration - fadeOut);
  let opacity = 1;
  if (localTime < fadeIn) {
    opacity = Easing.easeOutCubic(clamp(localTime / fadeIn, 0, 1));
  } else if (localTime > exitStart) {
    opacity = 1 - Easing.easeInCubic(clamp((localTime - exitStart) / fadeOut, 0, 1));
  }
  const t = duration > 0 ? clamp(localTime / duration, 0, 1) : 0;
  const eased = Easing.easeInOutSine(t);
  const baseDelta = era.endScale - era.startScale;
  const scale = era.startScale + baseDelta * eased * intensity;
  const fx = mobile && era.mobileFocusX != null ? era.mobileFocusX : era.focusX;
  const fy = mobile && era.mobileFocusY != null ? era.mobileFocusY : era.focusY;
  const src = mobile && era.mobileSrc ? era.mobileSrc : era.src;
  const tx = (0.5 - fx) * (scale - 1) * 100;
  const ty = (0.5 - fy) * (scale - 1) * 100;
  const grade = palette ? palette.gradeFilter : "none";
  const overlay = palette ? palette.overlay : "rgba(0,0,0,0)";
  return /* @__PURE__ */ React.createElement(
    "div",
    {
      style: {
        position: "absolute",
        inset: 0,
        opacity,
        willChange: "opacity"
      }
    },
    /* @__PURE__ */ React.createElement(
      "div",
      {
        style: {
          position: "absolute",
          inset: 0,
          background: era.fallbackBg
        }
      }
    ),
    /* @__PURE__ */ React.createElement(
      "img",
      {
        src,
        alt: "",
        style: {
          position: "absolute",
          left: "50%",
          top: "50%",
          width: "110%",
          height: "110%",
          objectFit: "cover",
          transform: `translate(-50%, -50%) translate(${tx}%, ${ty}%) scale(${scale})`,
          transformOrigin: "center",
          filter: grade,
          willChange: "transform, filter"
        },
        onError: (e) => {
          e.target.style.display = "none";
        }
      }
    ),
    /* @__PURE__ */ React.createElement(
      "div",
      {
        style: {
          position: "absolute",
          inset: 0,
          background: overlay,
          mixBlendMode: "multiply",
          pointerEvents: "none"
        }
      }
    ),
    /* @__PURE__ */ React.createElement(
      "div",
      {
        style: {
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.55) 100%)",
          pointerEvents: "none"
        }
      }
    ),
    /* @__PURE__ */ React.createElement(
      "div",
      {
        style: {
          position: "absolute",
          inset: 0,
          background: 'url("data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%222%22 seed=%225%22/><feColorMatrix values=%220 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.18 0%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/></svg>")',
          opacity: 0.4,
          mixBlendMode: "overlay",
          pointerEvents: "none"
        }
      }
    )
  );
}
function EraCaption({ era, fadeIn = 1.5, fadeOut = 1, palette, mobile = false }) {
  const { localTime, duration } = useSprite();
  if (!era.label) return null;
  const exitStart = Math.max(0, duration - fadeOut);
  let opacity = 1;
  if (localTime < fadeIn) {
    opacity = clamp(localTime / fadeIn, 0, 1);
  } else if (localTime > exitStart) {
    opacity = 1 - clamp((localTime - exitStart) / fadeOut, 0, 1);
  }
  return /* @__PURE__ */ React.createElement(
    "div",
    {
      style: {
        position: "absolute",
        // Mobile inset is bumped well inward so cover-fit horizontal crop
        // (which removes ~8% on each side of a 9:16 design on a 9:19.5 phone)
        // never clips the caption.
        left: mobile ? 140 : 80,
        bottom: mobile ? 130 : 80,
        opacity,
        fontFamily: "JetBrains Mono, ui-monospace, monospace",
        fontSize: mobile ? 28 : 18,
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        color: palette ? palette.captionColor : "#d6cfc1",
        textShadow: "0 2px 16px rgba(0,0,0,0.9)",
        willChange: "opacity"
      }
    },
    /* @__PURE__ */ React.createElement(
      "div",
      {
        style: {
          width: 36,
          height: 1,
          background: palette ? palette.captionColor : "#d6cfc1",
          marginBottom: 14,
          opacity: 0.7
        }
      }
    ),
    era.label
  );
}
window.ERAS = ERAS;
window.PaintingScene = PaintingScene;
window.EraCaption = EraCaption;
