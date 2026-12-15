import { useEffect, useRef, useState } from "react";
const octaves = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];

// A short score written for each demo, with a quiet upper partial on each tine.
export function useChimes() {
  const context = useRef<AudioContext | null>(null);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(-1);
  const timeouts = useRef<number[]>([]);
  const players = useRef<OscillatorNode[]>([]);
  function silence() {
    for (const source of players.current) source.stop();
    players.current = [];
    for (const t of timeouts.current) window.clearTimeout(t);
    timeouts.current = [];
  }
  useEffect(
    () => () => {
      silence();
      void context.current?.close();
    },
    [],
  );
  function stop() {
    silence();
    setPlaying(false);
    setCurrent(-1);
  }
  function play(notes: number[]) {
    stop();
    setFailed(false);
    try {
      const audio = (context.current ??= new AudioContext());
      void audio.resume().catch(() => {
        setFailed(true);
        stop();
      });
      setPlaying(true);
      notes.forEach((note, i) => {
        timeouts.current.push(
          window.setTimeout(() => setCurrent(note), i * 358),
        );
        const start = audio.currentTime + i * 0.358;
        [1, 2, 3.01].forEach((harmonic, h) => {
          const wave = audio.createOscillator();
          const amp = audio.createGain();
          wave.frequency.value = octaves[note] * harmonic;
          amp.gain.setValueAtTime(0, start);
          amp.gain.linearRampToValueAtTime(
            [0.12, 0.055, 0.014][h],
            start + 0.009,
          );
          amp.gain.exponentialRampToValueAtTime(0.0001, start + 1.3);
          wave.connect(amp).connect(audio.destination);
          wave.start(start);
          wave.stop(start + 1.4);
          players.current.push(wave);
        });
      });
      timeouts.current.push(window.setTimeout(stop, notes.length * 358 + 600));
    } catch {
      setFailed(true);
      stop();
    }
  }
  return { failed, playing, current, play, stop };
}
