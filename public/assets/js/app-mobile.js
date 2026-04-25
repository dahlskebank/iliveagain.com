const TWEAK_DEFAULTS_MOBILE = (
  /*EDITMODE-BEGIN*/
  {
    palette: "bone",
    intensity: 1,
    muted: false,
    volume: 0.2,
    whiteDecay: 0
  }
);
function AppMobile() {
  const [started, setStarted] = React.useState(false);
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS_MOBILE);
  const palette = PALETTES[t.palette] || PALETTES.bone;
  if (!started) {
    return /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: 0, background: "#000" } }, /* @__PURE__ */ React.createElement(SplashGate, { onStart: () => setStarted(true) }));
  }
  return /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: 0, background: palette.bgColor } }, /* @__PURE__ */ React.createElement(
    Stage,
    {
      width: 1080,
      height: 1920,
      duration: SCENE_DURATION,
      background: palette.bgColor,
      fps: 60,
      loop: false,
      autoplay: true,
      hideControls: true,
      cover: true
    },
    /* @__PURE__ */ React.createElement(ILiveAgain, { palette, intensity: t.intensity, whiteDecay: t.whiteDecay, mobile: true }),
    /* @__PURE__ */ React.createElement(
      AudioSync,
      {
        src: "assets/audio/chrisza-briskie-cylinder-five.mp3",
        volume: t.volume,
        muted: t.muted,
        fadeOutStart: SCENE_DURATION - 5,
        fadeOutEnd: SCENE_DURATION
      }
    )
  ), /* @__PURE__ */ React.createElement(TweaksPanel, { title: "Tweaks" }, /* @__PURE__ */ React.createElement(TweakSection, { label: "Look" }), /* @__PURE__ */ React.createElement(
    TweakRadio,
    {
      label: "Palette",
      value: t.palette,
      onChange: (v) => setTweak("palette", v),
      options: [
        { value: "bone", label: "Bone" },
        { value: "warm", label: "Warm" },
        { value: "cold", label: "Cold" },
        { value: "oxblood", label: "Blood" }
      ]
    }
  ), /* @__PURE__ */ React.createElement(
    TweakSlider,
    {
      label: "Camera intensity",
      value: t.intensity,
      onChange: (v) => setTweak("intensity", v),
      min: 0.3,
      max: 1.8,
      step: 0.05
    }
  ), /* @__PURE__ */ React.createElement(TweakSection, { label: "Cut" }), /* @__PURE__ */ React.createElement(
    TweakRadio,
    {
      label: "White \u2192 Black",
      value: String(t.whiteDecay),
      onChange: (v) => setTweak("whiteDecay", parseFloat(v)),
      options: [
        { value: "0", label: "Hard cut" },
        { value: "0.3", label: "Blink (0.3s)" },
        { value: "0.5", label: "Slow decay" }
      ]
    }
  ), /* @__PURE__ */ React.createElement(TweakSection, { label: "Audio" }), /* @__PURE__ */ React.createElement(TweakToggle, { label: "Mute", value: t.muted, onChange: (v) => setTweak("muted", v) }), /* @__PURE__ */ React.createElement(
    TweakSlider,
    {
      label: "Volume",
      value: t.volume,
      onChange: (v) => setTweak("volume", v),
      min: 0,
      max: 1,
      step: 0.05
    }
  )));
}
ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(AppMobile, null));
