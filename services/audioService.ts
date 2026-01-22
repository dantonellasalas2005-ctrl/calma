
class AudioService {
  private ctx: AudioContext | null = null;
  private oscillators: OscillatorNode[] = [];
  private gainNodes: GainNode[] = [];
  private masterGain: GainNode | null = null;
  private isPlaying: boolean = false;

  private initContext() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.masterGain = this.ctx.createGain();
      this.masterGain.connect(this.ctx.destination);
      this.masterGain.gain.value = 0.3;
    }
  }

  public async start(type: 'pad' | 'water' | 'bells') {
    this.initContext();
    if (this.isPlaying) this.stop();
    this.isPlaying = true;

    if (this.ctx?.state === 'suspended') {
      await this.ctx.resume();
    }

    if (type === 'pad') {
      this.createPad();
    } else if (type === 'water') {
      this.createWater();
    } else {
      this.createBells();
    }
  }

  private createPad() {
    if (!this.ctx || !this.masterGain) return;
    const frequencies = [261.63, 329.63, 392.00, 523.25]; // C major chord
    frequencies.forEach(f => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'sine';
      osc.frequency.value = f;
      
      // Gentle modulation
      const lfo = this.ctx!.createOscillator();
      const lfoGain = this.ctx!.createGain();
      lfo.frequency.value = 0.1;
      lfoGain.gain.value = 0.5;
      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);

      gain.gain.value = 0.05;
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start();
      lfo.start();
      this.oscillators.push(osc, lfo);
      this.gainNodes.push(gain);
    });
  }

  private createWater() {
    if (!this.ctx || !this.masterGain) return;
    // Simple pink noise simulation for water
    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 400;
    filter.Q.value = 1;

    // LFO to modulate filter frequency for "waves"
    const lfo = this.ctx.createOscillator();
    lfo.frequency.value = 0.15;
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.value = 200;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    const gain = this.ctx.createGain();
    gain.gain.value = 0.1;

    whiteNoise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    whiteNoise.start();
    lfo.start();
    this.oscillators.push(lfo); // Technically whiteNoise isn't an osc but we'll stop it similarly
    (this as any).noiseSource = whiteNoise;
  }

  private createBells() {
    if (!this.ctx || !this.masterGain) return;
    const playBell = () => {
      if (!this.isPlaying) return;
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'sine';
      osc.frequency.value = 800 + Math.random() * 1200;
      gain.gain.setValueAtTime(0, this.ctx!.currentTime);
      gain.gain.linearRampToValueAtTime(0.1, this.ctx!.currentTime + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx!.currentTime + 4);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start();
      setTimeout(() => osc.stop(), 5000);
      setTimeout(playBell, 2000 + Math.random() * 5000);
    };
    playBell();
  }

  public setVolume(val: number) {
    if (this.masterGain) {
      this.masterGain.gain.value = val;
    }
  }

  public stop() {
    this.isPlaying = false;
    this.oscillators.forEach(o => {
      try { o.stop(); } catch(e) {}
    });
    if ((this as any).noiseSource) {
        try { (this as any).noiseSource.stop(); } catch(e) {}
    }
    this.oscillators = [];
    this.gainNodes = [];
  }
}

export const audioService = new AudioService();
