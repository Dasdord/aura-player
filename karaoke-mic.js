// Голос для караоке: порции с временем первого отсчёта, чтобы сопоставить его с музыкой.
// Отдельный файл: CSP приложения не пускает встроенный код.
class KaraokeMic extends AudioWorkletProcessor {
  constructor() {
    super();
    this.chunk = new Float32Array(512);
    this.used = 0;
  }

  process(inputs) {
    const channels = inputs[0];
    if (!channels.length) return true;
    const size = channels[0].length;
    for (let i = 0; i < size; i++) {
      let sample = 0;
      for (const channel of channels) sample += channel[i];
      this.chunk[this.used++] = sample / channels.length;
      if (this.used === this.chunk.length) {
        this.port.postMessage({ time: currentTime + (i + 1 - this.used) / sampleRate, samples: this.chunk });
        this.used = 0;
      }
    }
    return true;
  }
}

registerProcessor('karaoke-mic', KaraokeMic);
