// scene.jsx
// Composes the full timeline: era procession → mushroom hold → white → black → eye opens.
//
// Saul Bass cut discipline: trust the cut, hold each frame past comfort.
// No fancy "void collapse." The mushroom holds. White. Black. Then the title.
//
// 0.0   – 6.0     Black. Slow rise of monospace prologue text.
// 6.0   – 18.0    BRONZE           (12s, silent — beyond time, before counting)
// 18.0  – 30.0    CHRIST           (12s)
// 30.0  – 42.0    VIKING           (12s)
// 42.0  – 54.0    CRUSADER         (12s)
// 54.0  – 66.0    INQUISITION      (12s)
// 66.0  – 78.0    ANTIETAM         (12s)
// 78.0  – 90.0    EASTERN FRONT    (12s)
// 90.0  – 92.5    Black breath + "Nevada Test Site / 1955" label
// 92.5  – 108.5   MUSHROOM HOLD    (16s) — emerges fast, then SITS. Uncomfortable.
// 108.5 – 109.5   HARD CUT TO WHITE (1s)
// 109.5 – 113.0   CUT/BLINK TO BLACK (3.5s, dead beat)
// 113.0 – 117.0   Bold "I LIVE AGAIN" rises — the eye opening
// 117.0 – 129.0   Exhausted reprise

const ERA_DURATION = 12;
const ERA_START = 6;
const ERA_FADE = 2.0; // cross-dissolve overlap

// Last era ends at ERA_START + ERAS.length * ERA_DURATION.
// With 7 eras (bronze + 6 named historical) that's 6 + 84 = 90.
const NUCLEAR_BREATH_START = 90;
const MUSHROOM_START = 92.5;
const MUSHROOM_DUR = 16; // long. uncomfortably long.
const WHITE_START = MUSHROOM_START + MUSHROOM_DUR; // 108.5
const WHITE_DUR = 1.0;
const BLACK_START = WHITE_START + WHITE_DUR; // 109.5
const BLACK_DUR = 3.5;
const BOLD_TITLE_START = BLACK_START + BLACK_DUR; // 113.0
const BOLD_TITLE_DUR = 4.0;
const EXHAUSTED_START = BOLD_TITLE_START + BOLD_TITLE_DUR; // 117.0
const EXHAUSTED_DUR = 12;

const TOTAL_DURATION = EXHAUSTED_START + EXHAUSTED_DUR; // 129

// Audio cut points — aligned with the visual cut.
// At WHITE_START: guillotine the audio. Stay silent through white + black.
// At BOLD_TITLE_START: come back at lower volume, jumped forward in the
// track, so the music feels like it lost its place.
const AUDIO_CUT_START = WHITE_START;
const AUDIO_CUT_END = BOLD_TITLE_START;
const AUDIO_REPRISE_OFFSET = 23; // seconds to skip forward on return

// White→black blink: how fast white decays into black.
// 0 = hard cut, 0.3 = retina-decay blink. Tweakable.
const DEFAULT_WHITE_DECAY = 0.3;

// ─── Prologue ─────────────────────────────────────────────────────────────
function Prologue({ palette, mobile = false }) {
	const { localTime, duration } = useSprite();
	const fadeIn = 2.0;
	const fadeOut = 1.5;
	const exitStart = Math.max(0, duration - fadeOut);

	let opacity = 1;
	if (localTime < fadeIn) {
		opacity = Easing.easeOutCubic(clamp(localTime / fadeIn, 0, 1));
	} else if (localTime > exitStart) {
		opacity = 1 - Easing.easeInCubic(clamp((localTime - exitStart) / fadeOut, 0, 1));
	}

	return (
		<div
			style={{
				position: "absolute",
				inset: 0,
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				opacity,
				pointerEvents: "none",
			}}
		>
			<div
				style={{
					fontFamily: "JetBrains Mono, ui-monospace, monospace",
					fontSize: mobile ? 32 : 24,
					letterSpacing: "0.32em",
					textTransform: "uppercase",
					color: palette.captionColor,
					textAlign: "center",
					lineHeight: 2.2,
				}}
			>
				<div style={{ opacity: 0.55 }}>two thousand years</div>
				<div style={{ marginTop: 14, opacity: 0.55 }}>not a single grave</div>
			</div>
		</div>
	);
}

// ─── Mushroom hold — Saul Bass cut ────────────────────────────────────────
// Three beats inside the 16-second hold:
//   0.00 – 0.18   Mushroom rises into frame (~3s)
//   0.18 – 1.00   It SITS. We hold. The viewer wonders if it's broken.
//                 Almost-imperceptible drift + grain.  No void, no shake.
// Then we hard-cut out (handled by the next sprite).
function MushroomHold({ palette, mobile = false }) {
	const { localTime, duration, visible } = useSprite();
	const { playing } = useTimeline();
	const t = clamp(localTime / duration, 0, 1);

	const PHASE_RISE = 0.18;
	const riseT = clamp(t / PHASE_RISE, 0, 1);
	const mushroomRise = Easing.easeOutCubic(riseT);

	// Opacity: fades in fast, then absolute hold.
	const mushroomOpacity = mushroomRise;

	// Almost-imperceptible drift through the hold — keeps it from feeling
	// frozen, but slow enough that the viewer doubts their own eyes.
	const driftPhase = t < PHASE_RISE ? 0 : (t - PHASE_RISE) / (1 - PHASE_RISE);
	// Image is centered + cropped to fit the 16:9 frame. Only a sliver of
	// overscan is needed to hide edge mismatch — 5% on the baseline.
	const RISE_TRAVEL_PX = 4;
	const DRIFT_TRAVEL_PX = 3;
	const mushroomShift = mushroomRise * RISE_TRAVEL_PX + driftPhase * DRIFT_TRAVEL_PX;
	const mushroomScale = 1.05 + mushroomRise * 0.015 + driftPhase * 0.01;

	// Camera tremor disabled — read as stutter, not tremor.

	// Video element — kept mounted from t=0 (keepMounted on the Sprite) so
	// the decoder is warm by the time we hit t=92.5. While not visible we
	// pause and pin to frame 0; on entry we play and sync to localTime.
	// play() comes before the duration check on purpose: with Data Saver on,
	// Chrome ignores preload="auto", so play() is what starts the download.
	// Until then there is no duration to sync against.
	const videoRef = React.useRef(null);
	React.useEffect(() => {
		const v = videoRef.current;
		if (!v) return;
		if (!visible) {
			if (!v.paused) v.pause();
			if (v.duration && !isNaN(v.duration) && v.currentTime > 0.05) {
				try { v.currentTime = 0; } catch (_) {}
			}
			return;
		}
		if (playing && v.paused) v.play().catch(() => {});
		if (!playing && !v.paused) v.pause();
		if (!v.duration || isNaN(v.duration)) return;
		const target = Math.min(localTime, v.duration - 0.05);
		const drift = Math.abs(v.currentTime - target);
		if (drift > 0.25) {
			try { v.currentTime = target; } catch (_) {}
		}
	}, [localTime, visible, playing]);

	// When not visible (sprite kept mounted only to warm the video decoder),
	// drop the solid-black background and the layout transform so the
	// element doesn't paint over the era paintings underneath. The <video>
	// itself stays in the DOM via opacity:0.
	return (
		<div
			style={{
				position: "absolute",
				inset: 0,
				overflow: "hidden",
				background: visible ? "#000" : "transparent",
				pointerEvents: visible ? "auto" : "none",
			}}
		>
			<div
				style={{
					position: "absolute",
					inset: 0,
					opacity: visible ? mushroomOpacity : 0,
					transform: visible ? `translateY(${-mushroomShift}px) scale(${mushroomScale})` : "none",
					transformOrigin: "50% 70%",
					overflow: "hidden",
				}}
			>
				<video
					ref={videoRef}
					src="assets/video/i-live-again_nuclear.mp4"
					poster="assets/video/i-live-again_nuclear-poster.jpg"
					playsInline
					muted
					preload="auto"
					style={{
						position: "absolute",
						left: "50%",
						top: "50%",
						width: "100%",
						height: "100%",
						objectFit: "cover",
						transform: "translate(-50%, -50%)",
						filter: `saturate(0) contrast(${1.18 + driftPhase * 0.08}) brightness(${0.62 - driftPhase * 0.08})`,
					}}
				/>
				{palette && (
					<div
						style={{
							position: "absolute",
							inset: 0,
							background: palette.overlay,
							mixBlendMode: "multiply",
							opacity: 0.6,
						}}
					/>
				)}
				{!mobile && (
					<div
						style={{
							position: "absolute",
							inset: 0,
							background: "radial-gradient(ellipse at 50% 55%, transparent 25%, rgba(0,0,0,0.85) 75%)",
						}}
					/>
				)}
			</div>
		</div>
	);
}

// ─── White flash ─────────────────────────────────────────────────────────
// Hard cut in. Holds. Then either hard-cuts to black or fades 0.3s into black
// (retina decay) — controlled by `whiteDecay` prop.
function WhiteFrame({ whiteDecay }) {
	const { localTime, duration } = useSprite();
	// Fade out at the very end if whiteDecay > 0
	const decay = clamp(whiteDecay, 0, 0.6);
	let opacity = 1;
	if (decay > 0 && localTime > duration - decay) {
		const tOut = (localTime - (duration - decay)) / decay;
		// Ease out so it feels like an after-image decaying
		opacity = 1 - Easing.easeOutQuad(clamp(tOut, 0, 1));
	}
	return (
		<div
			style={{
				position: "absolute",
				inset: 0,
				background: "#fff",
				opacity,
			}}
		/>
	);
}

// ─── Black hold ─────────────────────────────────────────────────────────
function BlackFrame() {
	return <div style={{ position: "absolute", inset: 0, background: "#000" }} />;
}

// ─── Final scene composer ─────────────────────────────────────────────────
function ILiveAgain({ palette, intensity, whiteDecay = DEFAULT_WHITE_DECAY, mobile = false }) {
	return (
		<>
			{/* Prologue text 0-6 */}
			<Sprite start={0} end={6.5}>
				<Prologue palette={palette} mobile={mobile} />
			</Sprite>

			{/* The procession of eras. */}
			{ERAS.map((era, i) => {
				const isLast = i === ERAS.length - 1;
				const start = ERA_START + i * ERA_DURATION;
				// Last era ends just before the black breath.
				const end = isLast ? NUCLEAR_BREATH_START : start + ERA_DURATION + ERA_FADE;
				return (
					<Sprite key={era.id} start={start} end={end}>
						<PaintingScene
							era={era}
							palette={palette}
							intensity={intensity}
							mobile={mobile}
							fadeIn={ERA_FADE}
							fadeOut={ERA_FADE}
						/>
						<EraCaption era={era} palette={palette} mobile={mobile} fadeIn={2.0} fadeOut={1.5} />
					</Sprite>
				);
			})}

			{/* Black breath between 1943 and 1955. */}
			<Sprite start={NUCLEAR_BREATH_START} end={MUSHROOM_START + 0.1}>
				<BlackFrame />
			</Sprite>

			{/* "NEVADA TEST SITE / 1955" rises in the dark. */}
			<Sprite start={NUCLEAR_BREATH_START + 0.2} end={MUSHROOM_START + 0.4}>
				<NevadaLabel palette={palette} mobile={mobile} />
			</Sprite>

			{/* MUSHROOM. Rises, then sits. 16 seconds. Uncomfortable.
			    keepMounted so the <video> element exists from t=0 and the
			    browser warms its decoder long before the sprite enters. */}
			<Sprite start={MUSHROOM_START} end={WHITE_START} keepMounted>
				<MushroomHold palette={palette} mobile={mobile} />
			</Sprite>

			{/* Hard cut to WHITE. Holds 1s. Optional 0.3s decay into black. */}
			<Sprite start={WHITE_START} end={BLACK_START}>
				<WhiteFrame whiteDecay={whiteDecay} />
			</Sprite>

			{/* BLACK. Dead beat. 3.5 seconds. The viewer thinks it might be over. */}
			<Sprite start={BLACK_START} end={BOLD_TITLE_START + 0.5}>
				<BlackFrame />
			</Sprite>

			{/* The eye opens — bold "I LIVE AGAIN" rises out of the black. */}
			<Sprite start={BOLD_TITLE_START} end={BOLD_TITLE_START + BOLD_TITLE_DUR}>
				<BoldTitle palette={palette} mobile={mobile} />
			</Sprite>

			{/* Exhausted reprise — same words, opposite energy. */}
			<Sprite start={EXHAUSTED_START} end={EXHAUSTED_START + EXHAUSTED_DUR}>
				<ExhaustedTitle palette={palette} mobile={mobile} />
			</Sprite>
		</>
	);
}

// "Nevada Test Site / 1955" — the only era label that names a date directly.
function NevadaLabel({ palette, mobile = false }) {
	const { localTime, duration } = useSprite();
	const t = clamp(localTime / duration, 0, 1);
	const opacity = t < 0.5 ? Easing.easeOutCubic(t * 2) : 1 - Easing.easeInCubic((t - 0.5) * 2);

	return (
		<div
			style={{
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
				textShadow: "0 2px 16px rgba(0,0,0,0.95)",
			}}
		>
			<div style={{ opacity: 0.6 }}>Nevada Test Site</div>
			<div
				style={{
					margin: "18px auto",
					width: 50,
					height: 1,
					background: palette.captionColor,
					opacity: 0.5,
				}}
			/>
			<div style={{ fontSize: mobile ? 32 : 22 }}>1955</div>
		</div>
	);
}

window.ILiveAgain = ILiveAgain;
window.SCENE_DURATION = TOTAL_DURATION;
window.AUDIO_CUT_START = AUDIO_CUT_START;
window.AUDIO_CUT_END = AUDIO_CUT_END;
window.AUDIO_REPRISE_OFFSET = AUDIO_REPRISE_OFFSET;
