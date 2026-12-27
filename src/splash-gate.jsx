// splash-gate.jsx — universal "tap to begin" overlay.
//
// Shown on first mount until the user clicks/taps. The tap doubles as the
// audio-autoplay gesture every modern browser requires for unmuted media:
//   · iOS Safari: hard-blocks audio without gesture, period.
//   · Android Chrome: blocks unless the site has built up Media Engagement
//     Index — fresh visitors get blocked.
//   · Desktop Chrome/Firefox: same MEI logic; fresh visitors blocked.
// Gating the cinema behind a single click makes the experience predictable
// for everyone instead of "works on the dev machine, silent on launch".

function SplashGate({ onStart }) {
  const onKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      // onStart() mounts Stage right away, while this same key press is still
      // on its way up to `window`. Stage listens there and would read the
      // Space as "pause", so stop the event here.
      e.stopPropagation();
      onStart();
    }
  };
  return (
    <div
      onClick={onStart}
      onKeyDown={onKeyDown}
      role="button"
      tabIndex={0}
      aria-label="Tap to begin"
      style={{
        position: 'absolute', inset: 0,
        background: '#000',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer',
        userSelect: 'none',
        zIndex: 100,
      }}
    >
      <div style={{
        fontFamily: 'Cinzel, serif',
        fontSize: 'clamp(28px, 5vw, 56px)',
        fontWeight: 600,
        letterSpacing: '0.32em',
        color: 'rgba(216, 200, 168, 0.85)',
        textAlign: 'center',
        marginBottom: 'clamp(36px, 5vh, 72px)',
        lineHeight: 1.2,
      }}>
        I LIVE<br/>AGAIN
      </div>
      <div style={{
        fontFamily: 'JetBrains Mono, ui-monospace, monospace',
        fontSize: 'clamp(12px, 1.4vw, 16px)',
        letterSpacing: '0.4em',
        color: 'rgba(184, 169, 138, 0.7)',
        textAlign: 'center',
        textTransform: 'uppercase',
        animation: 'splash-pulse 2.4s ease-in-out infinite',
      }}>
        Tap to begin
      </div>
      <style>{`
        @keyframes splash-pulse {
          0%, 100% { opacity: 0.45; }
          50%      { opacity: 1; }
        }
      `}</style>
    </div>
  );
}

window.SplashGate = SplashGate;
