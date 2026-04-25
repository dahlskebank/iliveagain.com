// app-mobile.jsx — vertical 9:16 mount

const TWEAK_DEFAULTS_MOBILE = /*EDITMODE-BEGIN*/ {
	palette: "bone",
	intensity: 1,
	muted: false,
	volume: 0.2,
	whiteDecay: 0,
}; /*EDITMODE-END*/

// SplashGate is shared with desktop and lives in src/splash-gate.jsx.

function AppMobile() {
	const [started, setStarted] = React.useState(false);
	const [t, setTweak] = useTweaks(TWEAK_DEFAULTS_MOBILE);
	const palette = PALETTES[t.palette] || PALETTES.bone;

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
				cover={true}
			>
				<ILiveAgain palette={palette} intensity={t.intensity} whiteDecay={t.whiteDecay} mobile={true} />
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

ReactDOM.createRoot(document.getElementById("root")).render(<AppMobile />);
