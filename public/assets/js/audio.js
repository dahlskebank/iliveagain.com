function AudioSync({
  src,
  volume = 0.7,
  muted = false,
  fadeOutStart = null,
  fadeOutEnd = null
}) {
  const { time, playing } = useTimeline();
  const audioRef = React.useRef(null);
  React.useEffect(() => {
    const a = new Audio(src);
    a.loop = true;
    a.preload = "auto";
    a.volume = volume;
    audioRef.current = a;
    return () => {
      a.pause();
      audioRef.current = null;
    };
  }, [src]);
  let fadeMult = 1;
  if (fadeOutStart != null && fadeOutEnd != null && fadeOutEnd > fadeOutStart) {
    if (time >= fadeOutEnd) fadeMult = 0;
    else if (time > fadeOutStart) {
      const t = (time - fadeOutStart) / (fadeOutEnd - fadeOutStart);
      fadeMult = 1 - t * t;
    }
  }
  const effectiveVolume = muted ? 0 : volume * fadeMult;
  React.useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    a.volume = Math.max(0, Math.min(1, effectiveVolume));
    a.muted = muted;
  }, [effectiveVolume, muted]);
  React.useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const tryPlay = () => {
      if (!playing) return;
      a.play().catch(() => {
        const onGesture = () => {
          a.play().catch(() => {
          });
          window.removeEventListener("pointerdown", onGesture);
          window.removeEventListener("keydown", onGesture);
        };
        window.addEventListener("pointerdown", onGesture, { once: true });
        window.addEventListener("keydown", onGesture, { once: true });
      });
    };
    tryPlay();
  }, [playing]);
  React.useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) {
      a.play().catch(() => {
      });
    } else {
      a.pause();
    }
  }, [playing]);
  React.useEffect(() => {
    const a = audioRef.current;
    if (!a || !a.duration) return;
    const target = time % a.duration;
    const drift = Math.abs(a.currentTime - target);
    if (drift > 0.35) {
      try {
        a.currentTime = target;
      } catch (_) {
      }
    }
  }, [time]);
  return null;
}
window.AudioSync = AudioSync;
