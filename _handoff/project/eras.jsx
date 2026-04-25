// eras.jsx
// Era data + EraScene component (painting cross-dissolve with Ken Burns push).
// All paintings are public domain via Wikimedia Commons.

const ERAS = [
	{
		id: "christ",
		label: "Judea, c. 33",
		caption: "I should have died here.",
		// Mantegna, Crucifixion, 1457-59. PD (artist d. 1506).
		src: "paintings/christ.jpg",
		mobileSrc: "paintings-mobile/christ.jpg",
		fallbackBg: "#3a352c",
		// Push toward Christ on the cross (right of center)
		focusX: 0.62,
		focusY: 0.4,
		mobileFocusX: 0.5,
		mobileFocusY: 0.4,
		startScale: 1.0,
		endScale: 1.22,
	},
	{
		id: "viking",
		label: "North Sea, c. 870",
		caption: "I should have died here.",
		// Dicksee, Funeral of a Viking, 1893. PD (artist d. 1928, US pub. 1893).
		src: "paintings/viking.jpg",
		mobileSrc: "paintings-mobile/viking.jpg",
		fallbackBg: "#2a2520",
		// Push toward the burning ship (upper-right)
		focusX: 0.68,
		focusY: 0.42,
		mobileFocusX: 0.6,
		mobileFocusY: 0.42,
		startScale: 1.0,
		endScale: 1.2,
	},
	{
		id: "crusader",
		label: "Levant, 1192",
		caption: "I should have died here.",
		// Vasnetsov, Knight at the Crossroads, 1882. PD.
		src: "paintings/crusader.jpg",
		mobileSrc: "paintings-mobile/crusader.jpg",
		fallbackBg: "#2c2820",
		// Push toward knight + tattered banner (right of center)
		focusX: 0.62,
		focusY: 0.45,
		mobileFocusX: 0.55,
		mobileFocusY: 0.5,
		startScale: 1.0,
		endScale: 1.22,
	},
	{
		id: "inquisition",
		label: "Castile, 1495",
		caption: "I should have died here.",
		// Berruguete, Saint Dominic Presiding over an Auto-da-fé. PD.
		src: "paintings/inquisition2.jpg",
		mobileSrc: "paintings-mobile/inquisition.jpg",
		fallbackBg: "#3a2a1c",
		// Push toward the smoking pyres at center-left
		focusX: 0.4,
		focusY: 0.6,
		mobileFocusX: 0.4,
		mobileFocusY: 0.55,
		startScale: 1.0,
		endScale: 1.22,
	},
	{
		id: "antietam",
		label: "Maryland, 1862",
		caption: "I should have died here.",
		// Thulstrup, Battle of Antietam, 1887 chromolithograph. PD.
		src: "paintings/antietam2.jpg",
		mobileSrc: "paintings-mobile/antietam.jpg",
		fallbackBg: "#2e2820",
		// Push toward the seated, surviving soldier on the right
		focusX: 0.7,
		focusY: 0.65,
		mobileFocusX: 0.5,
		mobileFocusY: 0.6,
		startScale: 1.0,
		endScale: 1.22,
	},
	{
		id: "easternfront",
		label: "somewhere east, 1943",
		caption: "I should have died here.",
		// Vereshchagin, The Apotheosis of War, 1871. PD.
		src: "paintings/easternfront2.jpg",
		mobileSrc: "paintings-mobile/eastern.jpg",
		fallbackBg: "#2a261c",
		// Push toward the lone figure walking away (right side)
		focusX: 0.7,
		focusY: 0.55,
		mobileFocusX: 0.5,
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
				alt=""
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
function EraCaption({ era, fadeIn = 1.5, fadeOut = 1.0, palette, mobile = false }) {
	const { localTime, duration } = useSprite();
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
				left: mobile ? 56 : 80,
				bottom: mobile ? 96 : 80,
				opacity,
				fontFamily: "JetBrains Mono, ui-monospace, monospace",
				fontSize: mobile ? 16 : 18,
				letterSpacing: "0.18em",
				textTransform: "uppercase",
				color: palette ? palette.captionColor : "#d6cfc1",
				textShadow: "0 2px 16px rgba(0,0,0,0.9)",
				willChange: "opacity",
			}}
		>
			<div
				style={{
					width: 36,
					height: 1,
					background: palette ? palette.captionColor : "#d6cfc1",
					marginBottom: 14,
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
