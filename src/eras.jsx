// eras.jsx
// Era data + EraScene component (painting cross-dissolve with Ken Burns push).

const ERAS = [
	{
		id: "bronze",
		// No label, no caption: beyond time, before man started counting time.
		caption: "I should have died here.",
		alt: "Aftermath of an ancient siege: armoured warriors lie scattered on a dusty plain before a stone-walled city, beached longships smoking on the shore.",
		src: "assets/paintings/i-live-again_bronze.jpg",
		mobileSrc: "assets/paintings-mobile/i-live-again_bronze-mobile.jpg",
		fallbackBg: "#3a3328",
		// Push toward the fallen central warrior — bias toward his head/chest
		// rather than dead center, since the body lies left-of-center.
		// Mobile: chest-plate of the laid-out warrior (slightly left, near bottom).
		focusX: 0.45,
		focusY: 0.7,
		mobileFocusX: 0.45,
		mobileFocusY: 0.72,
		startScale: 1.0,
		endScale: 1.22,
	},
	{
		id: "christ",
		label: "Judea, c. 33",
		caption: "I should have died here.",
		alt: "Crucifixion at dusk: a bloodied figure hangs from a cross on a barren hilltop, golden sky behind, walled city in the valley below.",
		src: "assets/paintings/i-live-again_christ.jpg",
		mobileSrc: "assets/paintings-mobile/i-live-again_christ-mobile.jpg",
		fallbackBg: "#3a352c",
		// Push toward Christ on the cross — the cross sits well right of
		// center in the 16:9 crop (around x=0.7).
		// Mobile: cross is left-of-center; push toward Christ's torso.
		focusX: 0.7,
		focusY: 0.4,
		mobileFocusX: 0.4,
		mobileFocusY: 0.42,
		startScale: 1.0,
		endScale: 1.22,
	},
	{
		id: "viking",
		label: "North Sea, c. 870",
		caption: "I should have died here.",
		alt: "A burning Viking longship adrift at twilight, dragon-headed prow lit by flame, mourners watching from a rocky shore.",
		src: "assets/paintings/i-live-again_viking.jpg",
		mobileSrc: "assets/paintings-mobile/i-live-again_viking-mobile.jpg",
		fallbackBg: "#2a2520",
		// Push toward the burning ship's flames — they sit mid-height right,
		// not the upper smoke column.
		// Mobile: burning ship sits center-right, mid-height.
		focusX: 0.7,
		focusY: 0.55,
		mobileFocusX: 0.6,
		mobileFocusY: 0.5,
		startScale: 1.0,
		endScale: 1.2,
	},
	{
		id: "crusader",
		label: "Levant, 1192",
		caption: "I should have died here.",
		alt: "A weary knight on horseback halts in a desolate desert beside a tattered red banner; an animal skull, swords and bones strewn at his horse's hooves.",
		src: "assets/paintings/i-live-again_crusader.jpg",
		mobileSrc: "assets/paintings-mobile/i-live-again_crusader-mobile.jpg",
		fallbackBg: "#2c2820",
		// Push toward knight + tattered banner — knight sits well right
		// of center in the 16:9 crop and roughly mid-height.
		// Mobile: knight on horse sits center-right, lower half.
		focusX: 0.75,
		focusY: 0.55,
		mobileFocusX: 0.55,
		mobileFocusY: 0.65,
		startScale: 1.0,
		endScale: 1.22,
	},
	{
		id: "inquisition",
		label: "Castile, 1495",
		caption: "I should have died here.",
		alt: "A village square at dusk: three blackened execution stakes smoulder in glowing embers while hooded clergy and onlookers stand at the edges, a Gothic cathedral facade beyond.",
		src: "assets/paintings/i-live-again_inquisition.jpg",
		mobileSrc: "assets/paintings-mobile/i-live-again_inquisition-mobile.jpg",
		fallbackBg: "#3a2a1c",
		// Push toward the glowing embers at the foot of the stakes (lower-left).
		// Mobile: glowing embers at the foot of the leftmost stake, lower-left.
		focusX: 0.4,
		focusY: 0.65,
		mobileFocusX: 0.3,
		mobileFocusY: 0.7,
		startScale: 1.0,
		endScale: 1.22,
	},
	{
		id: "antietam",
		label: "Maryland, 1862",
		caption: "I should have died here.",
		alt: "A Civil War battlefield at dawn: dead Union and Confederate soldiers strewn along a split-rail fence, crows wheeling overhead; on the right, one survivor sits upright, staring out.",
		src: "assets/paintings/i-live-again_antietam.jpg",
		mobileSrc: "assets/paintings-mobile/i-live-again_antietam-mobile.jpg",
		fallbackBg: "#2e2820",
		// Push tighter on the seated, surviving soldier on the right —
		// he sits at roughly x=0.82, y=0.72 in the 16:9 crop.
		// Mobile: same survivor, sitting roughly mid-frame.
		focusX: 0.82,
		focusY: 0.72,
		mobileFocusX: 0.55,
		mobileFocusY: 0.55,
		startScale: 1.0,
		endScale: 1.22,
	},
	{
		id: "easternfront",
		label: "Stalingrad, 1943",
		caption: "I should have died here.",
		alt: "A bombed-out city in winter: snow falls over ruined apartment blocks beside a frozen river; a half-buried helmet and a body wrapped in red cloth in the foreground, a lone figure standing among the rubble.",
		src: "assets/paintings/i-live-again_stalingrad.jpg",
		mobileSrc: "assets/paintings-mobile/i-live-again_stalingrad-mobile.jpg",
		fallbackBg: "#2a261c",
		// Push toward the left side of the Stalingrad frame.
		// Mobile: lone figure standing in the snow ruins, left of center, mid-height.
		focusX: 0.3,
		focusY: 0.55,
		mobileFocusX: 0.4,
		mobileFocusY: 0.55,
		startScale: 1.0,
		endScale: 1.22,
	},
];

// Renders a single painting with cross-dissolve in/out and a slow Ken Burns
// push toward (focusX, focusY).
//
// We rely on Sprite's localTime/duration; entry/exit are crossfades, the
// middle is a continuous scale ramp from startScale -> endScale.
function PaintingScene({ era, fadeIn = 1.6, fadeOut = 1.6, palette, intensity = 1, mobile = false }) {
	const { localTime, duration } = useSprite();
	const exitStart = Math.max(0, duration - fadeOut);

	let opacity = 1;
	if (localTime < fadeIn) {
		opacity = Easing.easeOutCubic(clamp(localTime / fadeIn, 0, 1));
	} else if (localTime > exitStart) {
		opacity = 1 - Easing.easeInCubic(clamp((localTime - exitStart) / fadeOut, 0, 1));
	}

	// Ken Burns scale across the whole sprite duration.
	const t = duration > 0 ? clamp(localTime / duration, 0, 1) : 0;
	const eased = Easing.easeInOutSine(t);
	const baseDelta = era.endScale - era.startScale;
	const scale = era.startScale + baseDelta * eased * intensity;

	const fx = mobile && era.mobileFocusX != null ? era.mobileFocusX : era.focusX;
	const fy = mobile && era.mobileFocusY != null ? era.mobileFocusY : era.focusY;
	const src = mobile && era.mobileSrc ? era.mobileSrc : era.src;

	// Translate so the focal point stays roughly centered while the image scales.
	const tx = (0.5 - fx) * (scale - 1) * 100;
	const ty = (0.5 - fy) * (scale - 1) * 100;

	const grade = palette ? palette.gradeFilter : "none";
	const overlay = palette ? palette.overlay : "rgba(0,0,0,0)";

	return (
		<div
			style={{
				position: "absolute",
				inset: 0,
				opacity,
				willChange: "opacity",
			}}
		>
			<div
				style={{
					position: "absolute",
					inset: 0,
					background: era.fallbackBg,
				}}
			/>
			<img
				src={src}
				alt={era.alt || ""}
				style={{
					position: "absolute",
					left: "50%",
					top: "50%",
					width: "110%",
					height: "110%",
					objectFit: "cover",
					transform: `translate(-50%, -50%) translate(${tx}%, ${ty}%) scale(${scale})`,
					transformOrigin: "center",
					filter: grade,
					willChange: "transform, filter",
				}}
				onError={(e) => {
					e.target.style.display = "none";
				}}
			/>
			{/* Color grading overlay */}
			<div
				style={{
					position: "absolute",
					inset: 0,
					background: overlay,
					mixBlendMode: "multiply",
					pointerEvents: "none",
				}}
			/>
			{/* Vignette */}
			<div
				style={{
					position: "absolute",
					inset: 0,
					background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.55) 100%)",
					pointerEvents: "none",
				}}
			/>
			{/* Film grain */}
			<div
				style={{
					position: "absolute",
					inset: 0,
					background:
						'url("data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%222%22 seed=%225%22/><feColorMatrix values=%220 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.18 0%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/></svg>")',
					opacity: 0.4,
					mixBlendMode: "overlay",
					pointerEvents: "none",
				}}
			/>
		</div>
	);
}

// Era caption — small monospace label that fades in/out.
// Returns null when an era has no label (e.g. the silent first era,
// "beyond time, before man started counting time").
function EraCaption({ era, fadeIn = 1.5, fadeOut = 1.0, palette, mobile = false }) {
	const { localTime, duration } = useSprite();
	if (!era.label) return null;
	const exitStart = Math.max(0, duration - fadeOut);

	let opacity = 1;
	if (localTime < fadeIn) {
		opacity = clamp(localTime / fadeIn, 0, 1);
	} else if (localTime > exitStart) {
		opacity = 1 - clamp((localTime - exitStart) / fadeOut, 0, 1);
	}

	return (
		<div
			style={{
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
				willChange: "opacity",
			}}
		>
			<div
				style={{
					// Hairline: 36×1 desktop, 72×2 mobile (twice the desktop width
					// so it reads next to the chunkier 28px mobile caption font).
					width: mobile ? 72 : 36,
					height: mobile ? 2 : 1,
					background: palette ? palette.captionColor : "#d6cfc1",
					marginBottom: mobile ? 22 : 14,
					opacity: 0.7,
				}}
			/>
			{era.label}
		</div>
	);
}

window.ERAS = ERAS;
window.PaintingScene = PaintingScene;
window.EraCaption = EraCaption;
