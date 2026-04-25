# I Live... Again — Handoff

A 117-second cinematic title sequence in the Saul Bass tradition. Two builds share a single scene engine: **desktop (1920×1080)** and **mobile (1080×1920)**.

---

## Quick Start

```
I Live Again.html         → desktop, 16:9
I Live Again Mobile.html  → mobile, 9:16
```

Both are static HTML — open in any browser. No build step; React + Babel are loaded from a CDN and JSX is transpiled in-browser.

---

## File Structure

| File | Purpose |
|---|---|
| `I Live Again.html` | Desktop entry point |
| `I Live Again Mobile.html` | Mobile entry point |
| `app.jsx` | Desktop mount (1920×1080, scrubber visible, loops) |
| `app-mobile.jsx` | Mobile mount (1080×1920, no scrubber, replay button, no loop) |
| `scene.jsx` | Master timeline. Composes all sprites with their start/end times. |
| `eras.jsx` | Era data (paintings, focal points, captions) + `PaintingScene` + `EraCaption` |
| `title.jsx` | `BoldTitle` ("I LIVE AGAIN") + `ExhaustedTitle` ("i live... again.") |
| `palettes.jsx` | Color grading palettes (bone, warm, cold, oxblood) |
| `audio.jsx` | `AudioSync` — keeps music synced to scrubber, fades out at end |
| `animations.jsx` | `Stage`, `Sprite`, easing helpers, playback bar, replay button |
| `tweaks-panel.jsx` | Floating tweaks UI (palette / camera intensity / cut / volume) |
| `paintings/` | Desktop landscape crops (16:9-ish) |
| `paintings-mobile/` | Mobile portrait crops (2:3) |
| `audio/cylinder-five.mp3` | Soundtrack |
| `video/nuclear.mp4` | Mushroom cloud footage |

---

## Timeline (117 seconds total)

| Time | Beat |
|---|---|
| 0.0 – 6.0 | Black + monospace prologue: "two thousand years / not a single grave" |
| 6 – 78 | Six era paintings, 12s each, cross-dissolved with Ken Burns push |
| 78 – 80.5 | Black breath. "Nevada Test Site / 1955" rises and fades. |
| 80.5 – 96.5 | Mushroom cloud. **16-second hold.** Uncomfortable. |
| 96.5 – 97.5 | **Hard cut to white.** 1 second. |
| 97.5 – 101 | **Hard cut to black.** 3.5 seconds dead beat — viewer wonders if it's over. |
| 101 – 105 | Bold "I LIVE AGAIN" rises, letter by letter |
| 105 – 117 | Exhausted reprise: "i live... again." with one-dot-at-a-time pauses |

Audio fades out smoothly over the last 5 seconds (112 → 117).

The era list lives in `eras.jsx` as `ERAS[]`. To add or reorder eras, edit that array — `scene.jsx` derives timing from `ERA_START` + `ERA_DURATION * index`.

---

## How Mobile Differs

The scene engine is shared. `mobile={true}` is threaded through `<ILiveAgain>` to the components that need to react:

| Component | Mobile change |
|---|---|
| `PaintingScene` | Uses `era.mobileSrc` and `era.mobileFocusX/Y` from the 2:3 crops |
| `EraCaption` | Smaller font, more inset from edges |
| `Prologue` | Smaller monospace |
| `NevadaLabel` | Smaller monospace |
| `BoldTitle` | 96px instead of 152px, tighter letterspacing |
| `ExhaustedTitle` | 56px instead of 68px |
| `MushroomHold` | **Vignette removed** — distracting on phone |
| `Stage` | `hideControls={true}`, `loop={false}`. Replay button appears at end. |

All mobile font sizes are `mobile ? <small> : <large>` ternaries — easy to grep.

---

## Tweaks Panel (toggle from toolbar)

Both builds share the same tweaks:

- **Palette** — bone (default), warm, cold, oxblood. *Bone is the chosen direction; oxblood is left in for testing on mobile.*
- **Camera intensity** — Ken Burns push amount (0.3 – 1.8)
- **White → Black** — hard cut (default), 0.3s blink, 0.5s decay
- **Mute / Volume**

Tweak values persist via the `__edit_mode_set_keys` postMessage protocol — values inside the `/*EDITMODE-BEGIN*/.../*EDITMODE-END*/` JSON block in `app.jsx` / `app-mobile.jsx` are the source of truth.

---

## Things to Tune on Real Devices

### Mobile typography
Values were set at the 1080×1920 design size in a desktop browser scaled-down preview. On a real phone, the era captions and prologue may read too small. Adjust the `mobile ? X : Y` ternaries in:

- `eras.jsx` — `EraCaption` fontSize (currently 16)
- `scene.jsx` — `Prologue` (14), `NevadaLabel` (15, year 19)
- `title.jsx` — `BoldTitle` (96), `ExhaustedTitle` (56)

### Mobile focal points
Each era has `mobileFocusX` / `mobileFocusY` in `eras.jsx` for the Ken Burns target. They were set from the 2:3 crops; if any focal subject drifts during the push, nudge those values (0..1 normalized).

---

## Known Production Concerns

These are reasonable to address before deployment, none are functional bugs:

1. **iOS audio autoplay.** Safari mobile blocks audio without a user gesture. Currently the audio attempts to play on mount; on iPhone it likely won't start until the user taps. Consider adding a "Tap to begin" splash for the mobile build, or accept that the first playthrough will be silent until interaction.

2. **Video autoplay.** `<video>` is `muted playsInline autoPlay` — the correct combo for inline mobile playback. Should work on iOS/Android.

3. **In-browser Babel transpile.** Every page load transpiles JSX. For production, pre-compile the `.jsx` files to `.js` and drop the `@babel/standalone` script tag.

4. **Asset preload.** The 6 mobile JPEGs and `nuclear.mp4` should get `<link rel="preload">` tags so the timeline doesn't stutter on first run. Total mobile weight is ~3 MB across paintings + ~5 MB video.

5. **No video poster frame.** `<video>` has no `poster=` attribute, so there can be a black frame during load. A still from frame 1 of the mushroom would smooth this.

6. **Persistent playhead.** Both Stages use `persistKey` to resume on refresh. Useful for design iteration; you'll probably want to disable it (delete the `persistKey` prop or have Stage skip localStorage when a `production` flag is set) so every visitor starts at t=0.

7. **Replay button uses `backdrop-filter: blur`.** Modern iOS/Android Chrome supports this. If targeting very old devices, add a solid background fallback.

8. **Audio file is ~6.5 minutes long** but the scene is only 117s. We seek to a chosen offset and let it play through. Trim the source to reduce payload if needed.

---

## Image Credits

All paintings are public domain via Wikimedia Commons:

- **Christ** — Mantegna, *Crucifixion*, 1457–59
- **Viking** — Dicksee, *Funeral of a Viking*, 1893
- **Crusader** — Vasnetsov, *Knight at the Crossroads*, 1882
- **Inquisition** — Berruguete, *Saint Dominic Presiding over an Auto-da-fé*
- **Antietam** — Thulstrup, *Battle of Antietam*, 1887
- **Eastern Front** — Vereshchagin, *The Apotheosis of War*, 1871

Mobile crops are 2:3 reframings of the same source paintings.

---

## Design Intent

Read each beat as a Saul Bass cut: **trust the cut, hold past comfort.** The 16-second mushroom hold is deliberately too long. The 3.5-second black after the white flash is dead silence. The exhausted title's pauses between dots are not animation easings — they're real timed gaps. Don't smooth these out.

The film is about a man who has died at every great atrocity in history and woken up again the next morning. The bold title is the moment of waking. The exhausted reprise is the realization that he has done this before.
