const MASTER_VOLUME = 0.5;
let audioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function randomPitchFactor(range = 0.1) {
  return 1 - range + Math.random() * range * 2;
}

/** 2초짜리 나뭇잎 부스럭거리는 효과음 (반복 재생 시 피치 미세 변동) */
export function playLeafRustle() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const duration = 2.0;
  const now = ctx.currentTime;
  const bufferSize = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < bufferSize; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1800 * randomPitchFactor(0.12), now);
  filter.Q.setValueAtTime(1.4, now);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.45 * MASTER_VOLUME, now + 0.15);
  gain.gain.linearRampToValueAtTime(0.18 * MASTER_VOLUME, now + 0.6);
  gain.gain.linearRampToValueAtTime(0.5 * MASTER_VOLUME, now + 1.0);
  gain.gain.linearRampToValueAtTime(0.14 * MASTER_VOLUME, now + 1.5);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  noise.start(now);
  noise.stop(now + duration);
}

/** 5초짜리 엄숙한 동물 대치 효과음 (반복 재생 시 피치 미세 변동) */
export function playCombatSolemn() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const duration = 5.0;
  const now = ctx.currentTime;
  const pitch = randomPitchFactor(0.06);
  const frequencies = [110, 130.81, 164.81];

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(420 * pitch, now);

  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.001, now);
  masterGain.gain.linearRampToValueAtTime(0.5 * MASTER_VOLUME, now + 0.6);
  masterGain.gain.setValueAtTime(0.42 * MASTER_VOLUME, now + 3.2);
  masterGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  filter.connect(masterGain);
  masterGain.connect(ctx.destination);

  frequencies.forEach((freq) => {
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq * pitch, now);
    osc.connect(filter);
    osc.start(now);
    osc.stop(now + duration);
  });
}

/** 0.1초짜리 부드러운 버튼 클릭 효과음 (피치 고정) */
export function playButtonClick() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const duration = 0.1;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(520, now);
  osc.frequency.exponentialRampToValueAtTime(360, now + 0.08);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.5 * MASTER_VOLUME, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration);
}
