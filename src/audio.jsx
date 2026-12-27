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

  // Play/pause in lockstep with Stage. If the browser refuses to start sound
  // (NotAllowedError), try again on the visitor's next click or key press.
  // Other errors are ignored: a quick pause also rejects play() (AbortError),
  // and that must not start the music later. React runs the cleanup when the
  // film pauses, so a paused film never has a listener waiting.
  React.useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    if (!playing) {
      a.pause();
      return;
    }
    let active = true;
    const stopWaiting = () => {
      window.removeEventListener('pointerdown', start);
      window.removeEventListener('keydown', start);
    };
    const start = () => {
      stopWaiting();
      a.play().catch((err) => {
        if (!active || err.name !== 'NotAllowedError') return;
        window.addEventListener('pointerdown', start);
        window.addEventListener('keydown', start);
      });
    };
    start();
    return () => {
      active = false;
      stopWaiting();
    };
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
