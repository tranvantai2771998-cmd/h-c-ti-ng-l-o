import type { ScoreRequest, ScoreResponse, ScoreResult } from './scoring.worker';

let worker: Worker | null = null;
let nextId = 0;

/** Chấm trong luồng phụ, vì mỗi câu mất vài giây tính toán. */
export function scoreSpeech(
  sampleKey: string,
  sample: Float32Array,
  learner: Float32Array,
): Promise<ScoreResult> {
  worker ??= new Worker(new URL('./scoring.worker.ts', import.meta.url), { type: 'module' });
  const active = worker;
  const id = ++nextId;
  return new Promise((resolve) => {
    const cleanup = () => {
      active.removeEventListener('message', onMessage);
      active.removeEventListener('error', onError);
    };
    const onMessage = (event: MessageEvent<ScoreResponse>) => {
      if (event.data.id !== id) return;
      cleanup();
      resolve(event.data);
    };
    const onError = () => {
      cleanup();
      worker = null;
      resolve({ status: 'error' });
    };
    active.addEventListener('message', onMessage);
    active.addEventListener('error', onError);
    const weightsUrl = new URL('speech-embedding.bin', document.baseURI).href;
    active.postMessage({ id, weightsUrl, sampleKey, sample, learner } satisfies ScoreRequest);
  });
}
