// app.jsx — top-level mount (desktop, 1920×1080)

// Look + audio knobs. Edit in place; there is no runtime tweaks panel.
const CONFIG = {
	palette: "bone",
	intensity: 1,
	whiteDecay: 0,
	volume: 0.5,
	muted: false,
};

function App() {
	const [started, setStarted] = React.useState(false);
	const palette = PALETTES[CONFIG.palette] || PALETTES.bone;

	// Splash gate is universal: fresh-visitor browsers reliably block
	// new Audio().play() with sound, and the splash tap doubles as the
	// gesture that unblocks audio. SplashGate is provided by splash-gate.js.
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
				width={1920}
				height={1080}
				duration={SCENE_DURATION}
				background={palette.bgColor}
				fps={60}
				loop={true}
				autoplay={true}
			>
				<ILiveAgain palette={palette} intensity={CONFIG.intensity} whiteDecay={CONFIG.whiteDecay} />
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

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
