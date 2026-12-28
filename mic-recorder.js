// Отдаёт звук с микрофона порциями (моно). Отдельный файл: CSP приложения не пускает встроенный код.
class MicRecorder extends AudioWorkletProcessor {
  constructor() {
    super();
    this.chunk = new Float32Array(1024);
    this.used = 0;
  }

  process(inputs) {
    const channels = inputs[0];
    if (!channels.length) return true;
    for (let i = 0; i < channels[0].length; i++) {
      let sample = 0;
      for (const channel of channels) sample += channel[i];
      this.chunk[this.used++] = sample / channels.length;
      if (this.used === this.chunk.length) {
        this.port.postMessage(this.chunk);
        this.used = 0;
      }
    }
    return true;
  }
}

registerProcessor('mic-recorder', MicRecorder);
