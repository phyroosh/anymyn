const fs = require('fs');
const path = require('path');

const sampleRate = 44100;

function writeWav(filename, samples) {
  const numChannels = 2;
  const bytesPerSample = 2;
  const blockAlign = numChannels * bytesPerSample;
  const byteRate = sampleRate * blockAlign;
  const dataSize = samples.length * blockAlign;
  const buffer = Buffer.alloc(44 + dataSize);

  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20); // PCM
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(byteRate, 28);
  buffer.writeUInt16LE(blockAlign, 32);
  buffer.writeUInt16LE(bytesPerSample * 8, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataSize, 40);

  let offset = 44;
  for (let i = 0; i < samples.length; i++) {
    const val = Math.max(-1, Math.min(1, samples[i]));
    const intVal = val < 0 ? val * 32768 : val * 32767;
    buffer.writeInt16LE(intVal, offset);
    buffer.writeInt16LE(intVal, offset + 2);
    offset += 4;
  }

  const outPath = path.join(__dirname, '../public/audio', filename);
  fs.writeFileSync(outPath, buffer);
  console.log(`Generated: ${outPath} (${(samples.length / sampleRate).toFixed(2)}s)`);
}

// 1. AMBIENT MUSIC BED (62 seconds)
const totalDuration = 62;
const bedSamples = new Float32Array(sampleRate * totalDuration);

// 95 BPM = 0.6315s per beat
const beatLen = 60 / 95;

for (let i = 0; i < bedSamples.length; i++) {
  const t = i / sampleRate;

  // Act progression: 0-30s tense/dark (D minor), 30-62s bright/optimistic (D major)
  const isSecondHalf = t >= 29;
  const rootFreq = isSecondHalf ? 146.83 : 146.83; // D3
  const thirdFreq = isSecondHalf ? 185.00 : 174.61; // F#3 vs F3
  const fifthFreq = 220.00; // A3
  const octaveFreq = 293.66; // D4

  // Warm warm sub drone
  const sub = Math.sin(2 * Math.PI * (rootFreq / 2) * t) * 0.18;

  // Gentle pad chords
  const pad = (
    Math.sin(2 * Math.PI * rootFreq * t) * 0.12 +
    Math.sin(2 * Math.PI * thirdFreq * t) * 0.10 +
    Math.sin(2 * Math.PI * fifthFreq * t) * 0.08 +
    Math.sin(2 * Math.PI * octaveFreq * t + Math.sin(t * 0.5)) * 0.05
  );

  // Downtempo electronic rhythmic pulse (every beat)
  const beatTime = t % beatLen;
  const pulseEnv = Math.exp(-beatTime * 12);
  const pulse = Math.sin(2 * Math.PI * 65 * beatTime) * pulseEnv * (isSecondHalf ? 0.15 : 0.08);

  // Shimmer texture in second half
  const shimmer = isSecondHalf
    ? (Math.sin(2 * Math.PI * 880 * t) * 0.02 + Math.sin(2 * Math.PI * 1174 * t) * 0.015) * (0.5 + 0.5 * Math.sin(t * 2))
    : 0;

  // Fade in at start and fade out at end
  let masterEnv = 1;
  if (t < 1.5) masterEnv = t / 1.5;
  if (t > totalDuration - 2) masterEnv = (totalDuration - t) / 2;

  bedSamples[i] = (sub + pad + pulse + shimmer) * masterEnv * 0.7;
}
writeWav('ambient_bed.wav', bedSamples);

// 2. COIN IMPACT / METALLIC TRANSIENT (0.6s)
const coinSamples = new Float32Array(Math.floor(sampleRate * 0.6));
for (let i = 0; i < coinSamples.length; i++) {
  const t = i / sampleRate;
  const env = Math.exp(-t * 16);
  coinSamples[i] = (
    Math.sin(2 * Math.PI * 2400 * t) * 0.5 +
    Math.sin(2 * Math.PI * 3200 * t) * 0.3 +
    Math.sin(2 * Math.PI * 4800 * t) * 0.2
  ) * env;
}
writeWav('coin_impact.wav', coinSamples);

// 3. SUB BASS DROP (1.2s)
const subSamples = new Float32Array(Math.floor(sampleRate * 1.2));
for (let i = 0; i < subSamples.length; i++) {
  const t = i / sampleRate;
  const env = Math.exp(-t * 3.5);
  const freq = 60 - t * 25; // 60Hz -> 30Hz
  subSamples[i] = Math.sin(2 * Math.PI * freq * t) * env * 0.85;
}
writeWav('sub_bass_drop.wav', subSamples);

// 4. WHOOSH / WHIP PAN (0.4s)
const whooshSamples = new Float32Array(Math.floor(sampleRate * 0.4));
for (let i = 0; i < whooshSamples.length; i++) {
  const t = i / sampleRate;
  const env = Math.sin((t / 0.4) * Math.PI);
  const noise = (Math.random() * 2 - 1) * env;
  const filterSweep = Math.sin(2 * Math.PI * (400 + 1200 * (t / 0.4)) * t);
  whooshSamples[i] = (noise * 0.5 + filterSweep * 0.3) * env * 0.7;
}
writeWav('whoosh.wav', whooshSamples);

// 5. GLASS CRACK (0.5s)
const crackSamples = new Float32Array(Math.floor(sampleRate * 0.5));
for (let i = 0; i < crackSamples.length; i++) {
  const t = i / sampleRate;
  const env = Math.exp(-t * 28);
  const noise = (Math.random() * 2 - 1) * Math.exp(-t * 60);
  crackSamples[i] = (
    noise * 0.7 +
    Math.sin(2 * Math.PI * 3800 * t) * 0.3
  ) * env;
}
writeWav('glass_crack.wav', crackSamples);

// 6. MONEY SPLIT (0.8s)
const splitSamples = new Float32Array(Math.floor(sampleRate * 0.8));
for (let i = 0; i < splitSamples.length; i++) {
  const t = i / sampleRate;
  // Hit 1 at t=0, Hit 2 at t=0.1
  const env1 = Math.exp(-t * 18);
  const env2 = t >= 0.1 ? Math.exp(-(t - 0.1) * 18) : 0;
  const tone1 = Math.sin(2 * Math.PI * 2600 * t) * env1 * 0.4;
  const tone2 = t >= 0.1 ? Math.sin(2 * Math.PI * 3100 * (t - 0.1)) * env2 * 0.5 : 0;
  splitSamples[i] = tone1 + tone2;
}
writeWav('money_split.wav', splitSamples);

// 7. CLICK (0.05s)
const clickSamples = new Float32Array(Math.floor(sampleRate * 0.05));
for (let i = 0; i < clickSamples.length; i++) {
  const t = i / sampleRate;
  const env = Math.exp(-t * 120);
  clickSamples[i] = (Math.random() * 2 - 1) * env * 0.6;
}
writeWav('click.wav', clickSamples);

// 8. SHIMMER RISE (1.2s)
const shimmerSamples = new Float32Array(Math.floor(sampleRate * 1.2));
for (let i = 0; i < shimmerSamples.length; i++) {
  const t = i / sampleRate;
  const env = (t / 0.4) * (1 - t / 1.2);
  const note1 = Math.sin(2 * Math.PI * (587 + t * 200) * t);
  const note2 = Math.sin(2 * Math.PI * (880 + t * 300) * t);
  shimmerSamples[i] = (note1 * 0.4 + note2 * 0.4) * Math.max(0, env) * 0.5;
}
writeWav('shimmer_rise.wav', shimmerSamples);

console.log('All audio assets successfully synthesized!');
