// Диджей-режим: запись того, что играет дека, со временем первого отсчёта — чтобы узнать,
// какое место файла звучит на самом деле. Отдельный файл: CSP приложения не пускает встроенный код.
class DeckTap extends AudioWorkletProcessor {
  constructor({ processorOptions }) {
    super();
    this.samples = new Float32Array(processorOptions.length);
    this.used = 0;
    this.time = 0;
  }

  process([channels]) {
    if (!channels.length) return true;
    if (!this.used) this.time = currentTime;
    const size = Math.min(channels[0].length, this.samples.length - this.used);
    for (let i = 0; i < size; i++) {
      let sample = 0;
      for (const channel of channels) sample += channel[i];
      this.samples[this.used + i] = sample / channels.length;
    }
    this.used += size;
    if (this.used < this.samples.length) return true;
    this.port.postMessage({ time: this.time, samples: this.samples });
    return false;
  }
}

registerProcessor('deck-tap', DeckTap);
