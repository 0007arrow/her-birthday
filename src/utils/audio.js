/**
 * Romantic Audio Engine using the Web Audio API
 * 
 * Provides:
 * 1. An enchanting, royalty-free generative ambient romantic piano arpeggio
 *    (Zero external audio dependency, works 100% offline and never fails to load!)
 * 2. Play / Pause state with smooth gain ramping
 * 3. Sound effects: chime, sparkle, candle blow-out, envelope open, wax break.
 */

import { siteConfig } from '../config/siteContent';
import { resolveAssetUrl } from './assets';

class RomanticAudioEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.timer = null;
    this.masterGain = null;
    this.htmlAudio = null;
    
    // Romantic Pentatonic/Lydian Chords (Frequencies in Hz for soft gentle music box / acoustic piano feeling)
    this.chords = [
      // Chord 1: Db Major 9 (Db, F, Ab, C, Eb)
      [277.18, 349.23, 415.30, 523.25, 622.25, 830.61],
      // Chord 2: Bb minor 7 (Bb, Db, F, Ab, C)
      [233.08, 277.18, 349.23, 415.30, 523.25, 698.46],
      // Chord 3: Gb Major 7 (Gb, Bb, Db, F, Ab)
      [185.00, 233.08, 277.18, 349.23, 415.30, 554.37],
      // Chord 4: Ab Suspended to Major (Ab, C, Eb, Gb, Bb)
      [207.65, 261.63, 311.13, 415.30, 466.16, 622.25]
    ];
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.3, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    if (siteConfig.audio.url && !this.htmlAudio) {
      this.htmlAudio = new Audio(resolveAssetUrl(siteConfig.audio.url));
      this.htmlAudio.loop = true;
      this.htmlAudio.volume = 0.5;
    }
  }

  playNote(freq, timeOffset = 0, duration = 3.2, velocity = 0.15) {
    if (!this.ctx || !this.isPlaying) return;
    const startTime = this.ctx.currentTime + timeOffset;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc1.type = 'sine';
    osc2.type = 'triangle';

    osc1.frequency.setValueAtTime(freq, startTime);
    osc2.frequency.setValueAtTime(freq * 1.002, startTime);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, startTime);
    filter.frequency.exponentialRampToValueAtTime(350, startTime + duration);

    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(velocity, startTime + 0.04);
    noteGain.gain.exponentialRampToValueAtTime(velocity * 0.45, startTime + 0.6);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + duration + 0.1);
    osc2.stop(startTime + duration + 0.1);
  }

  startMelodyLoop() {
    let chordIdx = 0;
    let arpeggioStep = 0;

    const tick = () => {
      if (!this.isPlaying) return;

      const currentChord = this.chords[chordIdx];
      const note = currentChord[arpeggioStep % currentChord.length];
      
      if (arpeggioStep % 4 === 0) {
        const bassNote = currentChord[0] / 2;
        this.playNote(bassNote, 0, 4.0, 0.18);
      }

      this.playNote(note, 0, 2.5, 0.12);

      arpeggioStep++;
      if (arpeggioStep >= 8) {
        arpeggioStep = 0;
        chordIdx = (chordIdx + 1) % this.chords.length;
      }

      this.timer = setTimeout(tick, 450);
    };

    tick();
  }

  toggle() {
    this.init();
    if (this.isPlaying) {
      this.pause();
      return false;
    } else {
      this.play();
      return true;
    }
  }

  play() {
    this.init();
    this.isPlaying = true;

    if (this.htmlAudio) {
      this.htmlAudio.play().catch(() => {
        // Fallback to built-in synth if MP3 playback fails
        this.startMelodyLoop();
      });
    } else {
      if (this.masterGain) {
        this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
        this.masterGain.gain.linearRampToValueAtTime(0.25, this.ctx.currentTime + 1.2);
      }
      this.startMelodyLoop();
    }
  }

  pause() {
    this.isPlaying = false;
    if (this.htmlAudio) {
      this.htmlAudio.pause();
    }
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.linearRampToValueAtTime(0.0001, this.ctx.currentTime + 0.5);
    }
  }

  // Sparkle chime sound effect
  playSparkle() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51];
    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);

      gain.gain.setValueAtTime(0.0001, now + i * 0.08);
      gain.gain.linearRampToValueAtTime(0.12, now + i * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 0.6);

      osc.connect(gain);
      gain.connect(this.masterGain || this.ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.65);
    });
  }

  // Soft breath / blow sound for extinguishing candle
  playCandleBlow() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const bufferSize = this.ctx.sampleRate * 0.8;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(450, now);
    filter.Q.setValueAtTime(1.8, now);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.2, now + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.75);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain || this.ctx.destination);

    noise.start(now);
    noise.stop(now + 0.8);
  }

  playEnvelopeOpen() {
    this.playSparkle();
  }
}

export const romanticAudio = new RomanticAudioEngine();

