// The drawing of chords that Pedro approved on 30 December 2026 (hikite, design/tries/apps/), as a theme: it proves that the named places are enough. hikite has its own, in create/chords/.
const LINES = { bars: 'M3 6h18M3 12h18M3 18h18', chevron: 'M15 5l-7 7 7 7', play: 'M7 4v16l13-8z', stop: 'M5 5h14v14H5z', dice: 'M4 4h16v16H4zM7.500 8.500h2M14.500 8.500h2M7.500 15.500h2M14.500 15.500h2M11 12h2', go: 'M4 12h15M13 6l6 6-6 6', radar: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M7.500 12a4.500 4.500 0 1 0 9 0a4.500 4.500 0 1 0-9 0', pad: 'M3 5h18M3 12h18M3 19h18', bloom: 'M3 12h6c5 0 5-8 12-8M9 12h12M9 12c5 0 5 8 12 8' };
const FULL = { play: 'M7 4v16l13-8z', stop: 'M5 5h14v14H5z', radar: 'M10 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0', pad: 'M9 9.500h7v5H9z', bloom: 'M6.500 9.500h5v5h-5z' };
const sign = name => `<svg class="sign" viewBox="0 0 24 24" aria-hidden="true"><path d="${LINES[name]}"/>${FULL[name] ? `<path d="${FULL[name]}" fill="currentColor" stroke="none"/>` : ''}</svg>`;
// both words stand in the field, and the filled one slides away while it plays
const field = `<span class="calm"><span>Stop</span>${sign('stop')}</span><span class="full"><span>Start</span>${sign('play')}</span>`;
const step3 = (v, a, b, c) => v < .35 ? a : v < .7 ? b : c, SAY = { spread: v => step3(v, 'even', 'loose', 'scattered'), drift: v => v < 0 ? 'slower out' : v > 0 ? 'faster out' : 'together', span: v => `${v}`, hSpan: v => `${v}`, dHits: v => `${v}`, dBpm: v => `${v}`, dLen: v => v < .25 ? 'short' : v < .5 ? 'middle' : 'long', loop: v => `${v} s`, wlen: v => `${v} s`, len: v => `${v.toFixed(1)} s`, fine: v => `${v > 0 ? '+' : ''}${v}` };

export default () => ({
  key: 'look.chords', name: 'chords', privacy: 'privacy.html', bar: { dark: '#19191a', light: '#e6e5e1' },
  slots: { 'bar-start': `<a href="../" aria-label="Back to create" data-back>${sign('chevron')}</a>` },
  words: { play: 'Start', reset: 'reset', done: 'done', bdel: 'Delete', hCentre: 'Pad centre', hSpan: 'Pad octaves', hGap: 'Pad gap', dBpm: 'Beats a minute', minorPent: 'minor pentatonic', majorPent: 'major pentatonic' },
  value: (slider, v, text) => SAY[slider]?.(v) ?? text,
  face(key, word) {
    if (key === 'play' || key === 'stop') return field; if (key === 'left' || key === 'right') return sign('go'); if (key === 'menu') return sign('bars'); if (key === 'open' || key === 'back') return sign('chevron');
    if (key === 'dice') return `<span>${word}</span>${sign('dice')}`; return ['radar', 'pad', 'bloom'].includes(key) ? `${sign(key)}<span>${word}</span>` : null;
  },
  colours: { voices: ['light-dark(#b5402a, #f0806a)', 'light-dark(#7a5f00, #e9c46a)', 'light-dark(#0f7463, #4fc9ac)', 'light-dark(#1f5cba, #7fb0f5)', 'light-dark(#6b3fc0, #b094ee)', 'light-dark(#a65f00, #ffc04d)'], ink: 'var(--word)', line: 'var(--seam)', field: 'var(--field)', sun: 'var(--sun)', quiet: 'var(--soft)' },
});
