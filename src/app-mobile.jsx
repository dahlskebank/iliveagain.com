// app-mobile.jsx — vertical 9:16 mount (1080×1920)

// Look + audio knobs. Edit in place; there is no runtime tweaks panel.
// Mobile gets the oxblood ("Blood") palette — saturated grief, more
// punch on a smaller screen.
const CONFIG = {
	palette: "oxblood",
	intensity: 1,
	whiteDecay: 0,
	volume: 0.5,
	muted: false,
};

// SplashGate is shared with desktop and lives in src/splash-gate.jsx.

function AppMobile() {
	const [started, setStarted] = React.useState(false);
	const palette = PALETTES[CONFIG.palette] || PALETTES.bone;

	if (!started) {
		return (
			<div style={{ position: "absolute", inset: 0, background: "#000" }}>
				<SplashGate onStart={() => setStarted(true)} />
			</div>
		);
	}

	return (
		<div style={{ position: "absolute", inset: 0, background: palette.bgColor }}>
			<Stage
				width={1080}
				height={1920}
				duration={SCENE_DURATION}
				background={palette.bgColor}
				fps={60}
				loop={false}
				autoplay={true}
				hideControls={true}
			>
				<ILiveAgain palette={palette} intensity={CONFIG.intensity} whiteDecay={CONFIG.whiteDecay} mobile={true} />
				<AudioSync
					src="assets/audio/chrisza-briskie-cylinder-five.mp3"
					volume={CONFIG.volume}
					muted={CONFIG.muted}
					fadeOutStart={SCENE_DURATION - 5}
					fadeOutEnd={SCENE_DURATION}
				/>
			</Stage>
		</div>
	);
}

ReactDOM.createRoot(document.getElementById("root")).render(<AppMobile />);
