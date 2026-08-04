/* ==========================================================================
   WEB AUDIO API SOUND SYNTHESIZER MODULE
   Generates cute meows, heart pops, fanfares & audio state
   ========================================================================== */

class SoundEffects {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.bgOscillator = null;
  }

  initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Toggle master sound
  toggleSound() {
    this.enabled = !this.enabled;
    return this.enabled;
  }

  // Cute Cat Meow Synthesizer
  playMeow() {
    if (!this.enabled) return;
    this.initContext();

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    
    // Pitch envelope for a cute cat meow ("mee-o-w")
    osc.frequency.setValueAtTime(400, now);
    osc.frequency.exponentialRampToValueAtTime(750, now + 0.15);
    osc.frequency.exponentialRampToValueAtTime(500, now + 0.4);

    // Gain envelope
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.3, now + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.45);
  }

  // Soft Cat Purr Synthesizer
  playPurr() {
    if (!this.enabled) return;
    this.initContext();

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const lfo = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(75, now);

    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(22, now); // Purring vibration speed

    const lfoGain = this.ctx.createGain();
    lfoGain.gain.setValueAtTime(0.12, now);
    lfo.connect(lfoGain);

    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.2, now + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.8);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    lfo.start(now);
    osc.stop(now + 0.8);
    lfo.stop(now + 0.8);
  }

  // Dramatic Cat Yowl Synthesizer
  playYowl() {
    if (!this.enabled) return;
    this.initContext();

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(300, now);
    osc.frequency.linearRampToValueAtTime(900, now + 0.3);
    osc.frequency.linearRampToValueAtTime(400, now + 0.7);

    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.35, now + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.75);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.75);
  }

  // Cute Cat Chirp / Trill Synthesizer
  playChirp() {
    if (!this.enabled) return;
    this.initContext();

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, now);
    osc.frequency.exponentialRampToValueAtTime(1400, now + 0.08);
    osc.frequency.exponentialRampToValueAtTime(1000, now + 0.18);

    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.25, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.2);
  }

  // Meow Birthday Tune Synthesizer
  playBirthdayTune() {
    if (!this.enabled) return;
    this.initContext();

    // Happy Birthday notes in Hz: G4, G4, A4, G4, C5, B4
    const notes = [
      { freq: 392.00, dur: 0.2, delay: 0 },
      { freq: 392.00, dur: 0.2, delay: 0.25 },
      { freq: 440.00, dur: 0.35, delay: 0.5 },
      { freq: 392.00, dur: 0.35, delay: 0.9 },
      { freq: 523.25, dur: 0.35, delay: 1.3 },
      { freq: 493.88, dur: 0.5, delay: 1.7 }
    ];

    notes.forEach(note => {
      const now = this.ctx.currentTime + note.delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.freq, now);
      osc.frequency.exponentialRampToValueAtTime(note.freq * 1.15, now + (note.dur * 0.4));
      osc.frequency.exponentialRampToValueAtTime(note.freq, now + note.dur);

      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.25, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.01, now + note.dur);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + note.dur);
    });
  }

  // Heart Pop Sound Effect
  playPop() {
    if (!this.enabled) return;
    this.initContext();

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, now);
    osc.frequency.exponentialRampToValueAtTime(1200, now + 0.08);

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.08);
  }

  // Celebration Fanfare Sequence
  playFanfare() {
    if (!this.enabled) return;
    this.initContext();

    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      const now = this.ctx.currentTime + (idx * 0.12);
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.25, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.35);
    });
  }

  // Calm Romantic Background Music Synthesizer (Loops from start to end)
  startCalmBGM() {
    if (this.bgmPlaying || this.userMutedBGM) return;
    this.initContext();
    this.bgmPlaying = true;
    if (this.bgmTimer) clearTimeout(this.bgmTimer);

    // Soft Romantic Chord Progression: Cmaj7 -> Am7 -> Fmaj7 -> G7
    const chords = [
      [261.63, 329.63, 392.00, 493.88], // Cmaj7
      [220.00, 261.63, 329.63, 392.00], // Am7
      [174.61, 220.00, 261.63, 329.63], // Fmaj7
      [196.00, 246.94, 293.66, 349.23]  // G7
    ];

    let chordIdx = 0;
    const loopChord = () => {
      if (!this.bgmPlaying || !this.enabled) return;

      const now = this.ctx.currentTime;
      const currentNotes = chords[chordIdx];
      chordIdx = (chordIdx + 1) % chords.length;

      currentNotes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + (idx * 0.18));

        // Soft, calm, ambient volume envelope
        gain.gain.setValueAtTime(0.001, now + (idx * 0.18));
        gain.gain.linearRampToValueAtTime(0.035, now + (idx * 0.18) + 0.5);
        gain.gain.exponentialRampToValueAtTime(0.001, now + (idx * 0.18) + 3.6);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + (idx * 0.18));
        osc.stop(now + (idx * 0.18) + 3.8);
      });

      this.bgmTimer = setTimeout(loopChord, 3600);
    };

    loopChord();
  }

  stopCalmBGM() {
    this.bgmPlaying = false;
    if (this.bgmTimer) clearTimeout(this.bgmTimer);
  }

  toggleBGM() {
    if (this.bgmPlaying) {
      this.userMutedBGM = true;
      this.stopCalmBGM();
      return false;
    } else {
      this.userMutedBGM = false;
      this.startCalmBGM();
      return true;
    }
  }
}

// Global Sound Instance
const soundFx = new SoundEffects();

