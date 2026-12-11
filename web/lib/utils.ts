export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function speak(text?: string) {
  if (!text || typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.rate = 0.85;
  u.pitch = 1.2;
  window.speechSynthesis.speak(u);
}

// Tiny sound effects via WebAudio (no asset files needed)
let ctx: AudioContext | null = null;
export function beep(kind: "good" | "bad" | "win" | "flip") {
  if (typeof window === "undefined") return;
  ctx ??= new AudioContext();
  const c = ctx;
  const notes =
    kind === "good" ? [660, 880] : kind === "bad" ? [220] : kind === "flip" ? [440] : [523, 659, 784, 1047];
  notes.forEach((f, i) => {
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = kind === "bad" ? "triangle" : "sine";
    o.frequency.value = f;
    g.gain.setValueAtTime(0.15, c.currentTime + i * 0.12);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + i * 0.12 + 0.25);
    o.connect(g).connect(c.destination);
    o.start(c.currentTime + i * 0.12);
    o.stop(c.currentTime + i * 0.12 + 0.3);
  });
}

export function starsFor(mistakes: number) {
  return mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
}
