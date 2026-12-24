const VOICE_WAIT_MS = 2000;

/** Phát ra khi người học bấm nghe mà trình duyệt không có giọng tiếng Lào. */
export const NO_LAO_VOICE_EVENT = 'laolearn:no-lao-voice';

let latestRequest = 0;

function findLaoVoice(): SpeechSynthesisVoice | undefined {
  return window.speechSynthesis.getVoices().find((v) => /^lo\b/i.test(v.lang));
}

/** Danh sách giọng nạp chậm ở lần mở đầu tiên, nên chờ một lúc rồi mới kết luận là không có. */
function waitForLaoVoice(): Promise<SpeechSynthesisVoice | undefined> {
  const synth = window.speechSynthesis;
  const voice = findLaoVoice();
  if (voice || synth.getVoices().length > 0) return Promise.resolve(voice);
  return new Promise((resolve) => {
    const finish = () => {
      window.clearTimeout(timer);
      synth.removeEventListener('voiceschanged', finish);
      resolve(findLaoVoice());
    };
    const timer = window.setTimeout(finish, VOICE_WAIT_MS);
    synth.addEventListener('voiceschanged', finish);
  });
}

export async function speakLao(text: string, rate = 1.0): Promise<void> {
  const request = ++latestRequest;
  const voice = 'speechSynthesis' in window ? await waitForLaoVoice() : undefined;
  if (request !== latestRequest) return;
  if (!voice) {
    window.dispatchEvent(new Event(NO_LAO_VOICE_EVENT));
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.voice = voice;
  utter.lang = voice.lang;
  utter.rate = rate;
  window.speechSynthesis.speak(utter);
}
