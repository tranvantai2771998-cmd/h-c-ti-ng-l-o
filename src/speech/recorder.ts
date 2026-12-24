const SCORING_SAMPLE_RATE = 16000;
const LEVEL_INTERVAL_MS = 60;
const MIN_SPEECH_MS = 180;
const END_SILENCE_MS = 1800;
const SILENT_PEAK = 0.004;

export interface Recording {
  blob: Blob;
  /** true khi micro gần như không có tiếng. */
  silent: boolean;
}

export interface ActiveRecording {
  stop: () => void;
  done: Promise<Recording>;
}

let stream: MediaStream | null = null;
/** Tăng mỗi lần đóng micro, để hủy yêu cầu mở còn đang chờ người dùng cho phép. */
let session = 0;
let audioContext: AudioContext | null = null;

function isLive(): boolean {
  return stream?.getAudioTracks().some((track) => track.readyState === 'live') ?? false;
}

function requestMic(autoGainControl: boolean): Promise<MediaStream> {
  // Không khử vọng: micro cần nghe được cả giọng mẫu phát ra loa
  return navigator.mediaDevices.getUserMedia({
    audio: { echoCancellation: false, noiseSuppression: false, autoGainControl },
  });
}

/** Mở micro một lần và giữ lại, để trình duyệt không hỏi quyền ở mỗi câu. */
export async function openMic(): Promise<void> {
  if (isLive()) return;
  if (!navigator.mediaDevices || !('MediaRecorder' in window)) {
    throw new DOMException('Không hỗ trợ thu âm', 'NotSupportedError');
  }
  const current = session;
  let opened: MediaStream;
  try {
    opened = await requestMic(true);
  } catch (error) {
    const name = (error as DOMException).name;
    if (name === 'NotAllowedError' || name === 'NotFoundError') throw error;
    // Micro bận hoặc mở hụt: chờ rồi thử lại một lần
    await new Promise((resolve) => setTimeout(resolve, 700));
    opened = await requestMic(false);
  }
  if (current !== session) {
    opened.getTracks().forEach((track) => track.stop());
    throw new DOMException('Đã rời phần thu âm', 'AbortError');
  }
  stream = opened;
}

export function closeMic(): void {
  session += 1;
  stream?.getTracks().forEach((track) => track.stop());
  stream = null;
}

export function describeMicError(error: unknown): string {
  switch ((error as DOMException).name) {
    case 'NotAllowedError':
      return 'Trang chưa được dùng micro. Bấm biểu tượng ổ khóa cạnh địa chỉ trang, đặt Micrô thành Cho phép, rồi thử lại.';
    case 'NotFoundError':
      return 'Không tìm thấy micro. Kiểm tra micro của máy rồi thử lại.';
    case 'NotSupportedError':
      return 'Trình duyệt này không hỗ trợ thu âm. Hãy mở trang bằng Microsoft Edge hoặc Chrome.';
    default:
      return 'Micro đang bận hoặc không mở được. Đóng ứng dụng khác đang gọi hoặc ghi âm rồi thử lại.';
  }
}

/** Thu cho tới khi gọi stop(), hết giờ, hoặc người học nói xong và im lặng một lúc. */
export function startRecording(options: { maxMs: number; stopOnSilence: boolean }): ActiveRecording {
  if (!stream) throw new Error('Micro chưa mở');
  const recorder = new MediaRecorder(stream);
  const parts: Blob[] = [];
  recorder.ondataavailable = (event) => {
    if (event.data.size > 0) parts.push(event.data);
  };

  audioContext ??= new AudioContext();
  void audioContext.resume();
  const source = audioContext.createMediaStreamSource(stream);
  const analyser = audioContext.createAnalyser();
  analyser.fftSize = 1024;
  source.connect(analyser);

  const samples = new Float32Array(analyser.fftSize);
  let peak = 0;
  let floor = 1;
  let speechMs = 0;
  let quietMs = 0;

  const stop = () => {
    if (recorder.state !== 'inactive') recorder.stop();
  };
  const meter = window.setInterval(() => {
    analyser.getFloatTimeDomainData(samples);
    const level = Math.sqrt(samples.reduce((sum, x) => sum + x * x, 0) / samples.length);
    peak = Math.max(peak, level);
    floor = Math.min(floor, Math.max(level, 0.002));
    if (level > Math.max(0.012, floor * 3)) {
      speechMs += LEVEL_INTERVAL_MS;
      quietMs = 0;
    } else {
      quietMs += LEVEL_INTERVAL_MS;
    }
    if (options.stopOnSilence && speechMs >= MIN_SPEECH_MS && quietMs >= END_SILENCE_MS) stop();
  }, LEVEL_INTERVAL_MS);
  const limit = window.setTimeout(stop, options.maxMs);

  const done = new Promise<Recording>((resolve) => {
    recorder.onstop = () => {
      window.clearInterval(meter);
      window.clearTimeout(limit);
      source.disconnect();
      resolve({ blob: new Blob(parts, { type: recorder.mimeType }), silent: peak < SILENT_PEAK });
    };
  });
  recorder.start();
  return { stop, done };
}

/** Giải mã bản thu về một kênh 16 kHz để chấm. */
export async function decodeForScoring(blob: Blob): Promise<Float32Array | null> {
  try {
    const context = new OfflineAudioContext(1, 1, SCORING_SAMPLE_RATE);
    const buffer = await context.decodeAudioData(await blob.arrayBuffer());
    return buffer.getChannelData(0);
  } catch {
    return null;
  }
}
