// palettes.jsx
// Color grading presets that map to the 4 temperature options from the brief.

const PALETTES = {
  bone: {
    label: 'Bone, ash, smoke',
    gradeFilter: 'saturate(0.35) contrast(1.05) brightness(0.92) sepia(0.08)',
    overlay: 'rgba(40, 38, 34, 0.18)',
    captionColor: '#d6cfc1',
    titleColor: '#ece6d8',
    bgColor: '#0a0908',
  },
  warm: {
    label: 'Warm decay',
    gradeFilter: 'saturate(0.55) contrast(1.05) brightness(0.95) sepia(0.35)',
    overlay: 'rgba(85, 50, 20, 0.22)',
    captionColor: '#e8d4ad',
    titleColor: '#f3e3c0',
    bgColor: '#0d0805',
  },
  cold: {
    label: 'Cold iron',
    gradeFilter: 'saturate(0.4) contrast(1.1) brightness(0.88) hue-rotate(-12deg)',
    overlay: 'rgba(20, 32, 50, 0.28)',
    captionColor: '#bcc8d4',
    titleColor: '#dfe6ee',
    bgColor: '#06080b',
  },
  oxblood: {
    label: 'Saturated grief',
    gradeFilter: 'saturate(0.7) contrast(1.15) brightness(0.85)',
    overlay: 'rgba(70, 18, 18, 0.18)',
    captionColor: '#d4b48a',
    titleColor: '#ecdcb8',
    bgColor: '#080403',
  },
};

window.PALETTES = PALETTES;
