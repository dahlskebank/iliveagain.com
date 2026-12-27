// audio.jsx — keeps a background <audio> element synced to Stage time.
// Place inside <Stage>. Reads useTimeline() to mirror playhead.
//
// Supports a final fade-out window — gradually pulls volume to 0 between
// fadeOutStart and fadeOutEnd so the track doesn't slam to silence at the
// end of the scene.

function AudioSync({
  src,
  volume = 0.7,
  muted = false,
  fadeOutStart = null,
  fadeOutEnd = null,
}) {
  const { time, playing } = useTimeline();
  const audioRef = React.useRef(null);

  // Mount the audio element once
  React.useEffect(() => {
    const a = new Audio(src);
    a.loop = true;
    a.preload = 'auto';
    a.volume = volume;
    audioRef.current = a;
    return () => {
      a.pause();
      audioRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  // Compute fade multiplier
  let fadeMult = 1;
  if (fadeOutStart != null && fadeOutEnd != null && fadeOutEnd > fadeOutStart) {
    if (time >= fadeOutEnd) fadeMult = 0;
    else if (time > fadeOutStart) {
      const t = (time - fadeOutStart) / (fadeOutEnd - fadeOutStart);
      // Smooth ease-out
      fadeMult = 1 - (t * t);
    }
  }
  const effectiveVolume = muted ? 0 : volume * fadeMult;

  // Volume / mute
  React.useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    a.volume = Math.max(0, Math.min(1, effectiveVolume));
    a.muted = muted;
  }, [effectiveVolume, muted]);

  // Play/pause in lockstep with Stage. Falls back to first user gesture if
  // the browser refuses autoplay (iOS Safari, Chrome MEI). Listener is bound
  // at most once per mount so repeated pause/play doesn't stack handlers.
  const gestureBoundRef = React.useRef(false);
  React.useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) {
      a.play().catch(() => {
        if (gestureBoundRef.current) return;
        gestureBoundRef.current = true;
        const onGesture = () => {
          a.play().catch(() => {});
          window.removeEventListener('pointerdown', onGesture);
          window.removeEventListener('keydown', onGesture);
        };
        window.addEventListener('pointerdown', onGesture, { once: true });
        window.addEventListener('keydown', onGesture, { once: true });
      });
    } else {
      a.pause();
    }
  }, [playing]);

  // Sync currentTime when scrubbing or when the Stage timeline loops back to
  // start. The drift check alone is unreliable on loop wrap because <audio
  // loop> advances independently — so we explicitly detect time decreasing
  // and force a re-seek.
  const prevTimeRef = React.useRef(0);
  React.useEffect(() => {
    const a = audioRef.current;
    if (!a || !a.duration) return;
    const target = time % a.duration;
    const wrapped = time < prevTimeRef.current - 1;
    const drift = Math.abs(a.currentTime - target);
    if (wrapped || drift > 0.35) {
      try { a.currentTime = target; } catch (_) {}
    }
    prevTimeRef.current = time;
  }, [time]);

  return null;
}

window.AudioSync = AudioSync;
