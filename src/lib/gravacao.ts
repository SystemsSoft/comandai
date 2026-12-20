/**
 * Gravação curta do microfone para a comanda por voz.
 * Grava com o MediaRecorder (webm no Android, mp4 no iPhone) e converte para WAV 16 kHz mono,
 * formato que o servidor e o Gemini aceitam em qualquer telemóvel (e que fica pequeno: ~32 kB/s).
 */

export const DURACAO_MAXIMA_S = 30;

export function suportaGravacao(): boolean {
  return typeof window !== 'undefined' && !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== 'undefined';
}

export interface Gravacao {
  parar: () => Promise<Blob>;
  cancelar: () => void;
}

export async function gravar(): Promise<Gravacao> {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, channelCount: 1 } });
  const rec = new MediaRecorder(stream);
  const partes: Blob[] = [];
  rec.ondataavailable = (e) => e.data.size && partes.push(e.data);
  rec.start();
  const desligar = () => stream.getTracks().forEach((t) => t.stop());
  return {
    parar: () =>
      new Promise<Blob>((resolve) => {
        rec.onstop = () => {
          desligar();
          resolve(new Blob(partes, { type: rec.mimeType || partes[0]?.type || 'audio/webm' }));
        };
        rec.state === 'inactive' ? rec.onstop?.(new Event('stop')) : rec.stop();
      }),
    cancelar: () => {
      rec.onstop = null;
      if (rec.state !== 'inactive') rec.stop();
      desligar();
    },
  };
}

/** Qualquer áudio do navegador -> WAV PCM16 mono 16 kHz, em base64. */
export async function paraWavBase64(audio: Blob): Promise<string> {
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new Ctx();
  try {
    const original = await ctx.decodeAudioData(await audio.arrayBuffer());
    const taxa = 16000;
    const offline = new OfflineAudioContext(1, Math.max(1, Math.ceil(original.duration * taxa)), taxa);
    const fonte = offline.createBufferSource();
    fonte.buffer = original;
    fonte.connect(offline.destination);
    fonte.start();
    const pcm = (await offline.startRendering()).getChannelData(0);
    return bytesParaBase64(wav(pcm, taxa));
  } finally {
    ctx.close().catch(() => {});
  }
}

function wav(amostras: Float32Array, taxa: number): Uint8Array {
  const buf = new ArrayBuffer(44 + amostras.length * 2);
  const v = new DataView(buf);
  const txt = (o: number, s: string) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  txt(0, 'RIFF');
  v.setUint32(4, 36 + amostras.length * 2, true);
  txt(8, 'WAVE');
  txt(12, 'fmt ');
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 1, true);
  v.setUint32(24, taxa, true);
  v.setUint32(28, taxa * 2, true);
  v.setUint16(32, 2, true);
  v.setUint16(34, 16, true);
  txt(36, 'data');
  v.setUint32(40, amostras.length * 2, true);
  for (let i = 0; i < amostras.length; i++) {
    const s = Math.max(-1, Math.min(1, amostras[i]));
    v.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }
  return new Uint8Array(buf);
}

function bytesParaBase64(bytes: Uint8Array): string {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}
