// app.jsx — top-level mount

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/ {
	palette: "bone",
	intensity: 1,
	muted: false,
	volume: 0.2,
	whiteDecay: 0,
}; /*EDITMODE-END*/

function App() {
	const [started, setStarted] = React.useState(false);
	const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
	const palette = PALETTES[t.palette] || PALETTES.bone;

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
				<ILiveAgain palette={palette} intensity={t.intensity} whiteDecay={t.whiteDecay} />
				<AudioSync
					src="assets/audio/chrisza-briskie-cylinder-five.mp3"
					volume={t.volume}
					muted={t.muted}
					fadeOutStart={SCENE_DURATION - 5}
					fadeOutEnd={SCENE_DURATION}
				/>
			</Stage>

			<TweaksPanel title="Tweaks">
				<TweakSection label="Look" />
				<TweakRadio
					label="Palette"
					value={t.palette}
					onChange={(v) => setTweak("palette", v)}
					options={[
						{ value: "bone", label: "Bone" },
						{ value: "warm", label: "Warm" },
						{ value: "cold", label: "Cold" },
						{ value: "oxblood", label: "Blood" },
					]}
				/>
				<TweakSlider
					label="Camera intensity"
					value={t.intensity}
					onChange={(v) => setTweak("intensity", v)}
					min={0.3}
					max={1.8}
					step={0.05}
				/>
				<TweakSection label="Cut" />
				<TweakRadio
					label="White → Black"
					value={String(t.whiteDecay)}
					onChange={(v) => setTweak("whiteDecay", parseFloat(v))}
					options={[
						{ value: "0", label: "Hard cut" },
						{ value: "0.3", label: "Blink (0.3s)" },
						{ value: "0.5", label: "Slow decay" },
					]}
				/>
				<TweakSection label="Audio" />
				<TweakToggle label="Mute" value={t.muted} onChange={(v) => setTweak("muted", v)} />
				<TweakSlider
					label="Volume"
					value={t.volume}
					onChange={(v) => setTweak("volume", v)}
					min={0}
					max={1}
					step={0.05}
				/>
			</TweaksPanel>
		</div>
	);
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
