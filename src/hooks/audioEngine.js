// ============================================================
// Ambient synth engine — generates royalty-free cyberpunk
// music in the browser with the Web Audio API (no audio files,
// no copyright issues). Exposes a live `level` that the
// particle field reads, so the visuals pulse IN SYNC with
// the music.
//
// Want a real track instead? Drop music.mp3 into /public and
// see README → "Using your own music".
// ============================================================

class SynthEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.analyser = null;
    this.playing = false;
    this.timers = [];
    this.freqData = null;
  }

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioCtx();

    this.master = this.ctx.createGain();
    this.master.gain.value = 0;

    this.analyser = this.ctx.createAnalyser();
    this.analyser.fftSize = 256;
    this.freqData = new Uint8Array(this.analyser.frequencyBinCount);

    // gentle lowpass so the pads feel underwater/holographic
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 2400;

    this.master.connect(filter);
    filter.connect(this.analyser);
    this.analyser.connect(this.ctx.destination);
  }

  // --- musical material: A minor pentatonic-ish, dark & synthy
  padChord(t, freqs, dur) {
    freqs.forEach((f) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.value = f;
      osc.detune.value = (Math.random() - 0.5) * 12;

      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.045, t + dur * 0.35);
      gain.gain.linearRampToValueAtTime(0, t + dur);

      osc.connect(gain);
      gain.connect(this.master);
      osc.start(t);
      osc.stop(t + dur + 0.1);
    });
  }

  pluck(t, freq) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "square";
    osc.frequency.value = freq;

    gain.gain.setValueAtTime(0.06, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);

    osc.connect(gain);
    gain.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.6);
  }

  kick(t) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(120, t);
    osc.frequency.exponentialRampToValueAtTime(38, t + 0.14);
    gain.gain.setValueAtTime(0.35, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.35);
  }

  scheduleLoop() {
    if (!this.playing) return;
    const t0 = this.ctx.currentTime + 0.05;
    const bar = 3.2; // slow 75 BPM feel
    const A = 110, C = 130.81, D = 146.83, E = 164.81, G = 196;

    const progressions = [
      [A, C * 2, E * 2],
      [D, A * 2, C * 4],
      [C, G, E * 2],
      [E, G * 2, D * 2],
    ];
    const chord = progressions[Math.floor(Math.random() * progressions.length)];
    this.padChord(t0, chord, bar);

    // heartbeat kick on 1 and 3
    this.kick(t0);
    this.kick(t0 + bar / 2);

    // sparse glitchy arpeggio
    const scale = [A * 2, C * 4, D * 4, E * 4, G * 4, A * 4];
    for (let i = 0; i < 4; i++) {
      if (Math.random() < 0.6) {
        this.pluck(t0 + (bar / 4) * i + Math.random() * 0.1, scale[Math.floor(Math.random() * scale.length)]);
      }
    }

    const id = setTimeout(() => this.scheduleLoop(), bar * 1000);
    this.timers.push(id);
  }

  async start() {
    this.init();
    if (this.ctx.state === "suspended") await this.ctx.resume();
    if (this.playing) return;
    this.playing = true;
    this.master.gain.cancelScheduledValues(this.ctx.currentTime);
    this.master.gain.linearRampToValueAtTime(1, this.ctx.currentTime + 1.2);
    this.scheduleLoop();
  }

  stop() {
    if (!this.ctx || !this.playing) return;
    this.playing = false;
    this.master.gain.cancelScheduledValues(this.ctx.currentTime);
    this.master.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.6);
    this.timers.forEach(clearTimeout);
    this.timers = [];
  }

  /** 0..1 loudness right now — used to make visuals pulse with the music */
  level() {
    if (!this.analyser || !this.playing) return 0;
    this.analyser.getByteFrequencyData(this.freqData);
    let sum = 0;
    for (let i = 0; i < this.freqData.length; i++) sum += this.freqData[i];
    return Math.min(1, sum / this.freqData.length / 140);
  }
}

export const synth = new SynthEngine();
