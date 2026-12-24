import { toScore, type SpeechScore } from './score';
import { analyse, compare, loadWeights, type SpeechFeatures } from './similarity';

export interface ScoreRequest {
  id: number;
  weightsUrl: string;
  sampleKey: string;
  sample: Float32Array;
  learner: Float32Array;
}

export type ScoreResult =
  | { status: 'ok'; score: SpeechScore }
  | { status: 'no-sample' | 'no-voice' | 'error' };

export type ScoreResponse = ScoreResult & { id: number };

const sampleCache = new Map<string, SpeechFeatures>();
let weights: Promise<void> | null = null;

async function fetchWeights(url: string): Promise<void> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  loadWeights(await response.arrayBuffer());
}

async function handle(request: ScoreRequest): Promise<ScoreResult> {
  weights ??= fetchWeights(request.weightsUrl).catch((error) => {
    weights = null; // cho phép thử lại ở lần sau
    throw error;
  });
  await weights;
  const sample = sampleCache.get(request.sampleKey) ?? analyse(request.sample);
  if (!sample) return { status: 'no-sample' };
  sampleCache.set(request.sampleKey, sample);
  const learner = analyse(request.learner);
  if (!learner) return { status: 'no-voice' };
  return { status: 'ok', score: toScore(compare(sample, learner)) };
}

self.onmessage = async (event: MessageEvent<ScoreRequest>) => {
  const { id } = event.data;
  let result: ScoreResult;
  try {
    result = await handle(event.data);
  } catch {
    result = { status: 'error' };
  }
  self.postMessage({ id, ...result } satisfies ScoreResponse);
};
