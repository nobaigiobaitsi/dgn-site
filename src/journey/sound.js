// Sound is produced locally, only after an explicit click. One evolving chord follows each stage.
const pitches = [
  [38, 50, 57, 64],
  [41, 48, 57, 65],
  [36, 48, 55, 64],
  [43, 50, 57, 62],
  [34, 50, 53, 60],
  [38, 45, 57, 65],
];
export const AudioEngine = window.AudioContext || window.webkitAudioContext;

export function createScore() {
  const ctx = new AudioEngine();
  const master = ctx.createGain(),
    filter = ctx.createBiquadFilter();
  master.gain.value = 0;
  filter.frequency.value = 680;
  filter.Q.value = 0.4;
  filter.connect(master);
  master.connect(ctx.destination);
  let group = -1,
    voices = [];
  function chord(index) {
    if (group === index) return;
    group = index;
    const time = ctx.currentTime;
    for (const voice of voices) {
      voice.volume.gain.setTargetAtTime(0, time, 0.23);
      voice.osc.stop(time + 1.6);
    }
    voices = pitches[index].flatMap((note, n) =>
      [-3, 3].map((detune) => {
        const osc = ctx.createOscillator(),
          volume = ctx.createGain();
        osc.type = n === 0 ? 'sine' : 'triangle';
        osc.frequency.value = 440 * 2 ** ((note - 69) / 12);
        osc.detune.value = detune;
        volume.gain.value = 0;
        volume.gain.setTargetAtTime([0.12, 0.084, 0.05, 0.036][n], time + n * 0.095, 0.34);
        osc.connect(volume);
        volume.connect(filter);
        osc.start(time);
        return { osc, volume };
      }),
    );
  }
  let timeout;
  function enable(value) {
    clearTimeout(timeout);
    if (value) ctx.resume().catch(() => {});
    master.gain.setTargetAtTime(value ? 0.32 : 0, ctx.currentTime, value ? 0.22 : 0.075);
    if (!value) timeout = setTimeout(() => ctx.suspend().catch(() => {}), 510);
  }
  function dispose() {
    clearTimeout(timeout);
    ctx.close().catch(() => {});
  }
  return { enable, chord, dispose };
}
