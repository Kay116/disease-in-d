import { useCallback, useEffect, useRef, useState } from "react";
import {
  aminoAcidMap,
  midiToFrequency,
} from "../utils/aminoAcids";

type PlaybackOptions = {
  noteDuration?: number;
  gap?: number;
};

export function useSequencePlayer() {
  const contextRef = useRef<AudioContext | null>(null);
  const frameRef = useRef<number | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const playbackIdRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const stop = useCallback(() => {
    playbackIdRef.current += 1;

    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }

    oscillatorsRef.current.forEach((oscillator) => {
      try {
        oscillator.stop();
      } catch {
        // The oscillator may already be stopped.
      }
    });

    oscillatorsRef.current = [];
    setActiveIndex(null);
    setIsPlaying(false);
  }, []);

  const play = useCallback(
    async (
      sequence: string,
      options: PlaybackOptions = {},
    ) => {
      stop();

      const noteDuration = options.noteDuration ?? 0.28;
      const gap = options.gap ?? 0.05;
      const stepDuration = noteDuration + gap;

      if (!contextRef.current) {
        contextRef.current = new AudioContext();
      }

      const audioContext = contextRef.current;

      if (audioContext.state === "suspended") {
        await audioContext.resume();
      }

      const playbackId = playbackIdRef.current;
      const startTime = audioContext.currentTime + 0.08;

      setIsPlaying(true);

      sequence.split("").forEach((letter, index) => {
        const aminoAcid = aminoAcidMap[letter];

        if (!aminoAcid) return;

        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.type = "sine";
        oscillator.frequency.value = midiToFrequency(aminoAcid.midi);

        const noteStart = startTime + index * stepDuration;
        const noteEnd = noteStart + noteDuration;

        gain.gain.setValueAtTime(0, noteStart);
        gain.gain.linearRampToValueAtTime(0.14, noteStart + 0.025);
        gain.gain.setValueAtTime(0.14, noteEnd - 0.04);
        gain.gain.linearRampToValueAtTime(0, noteEnd);

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        oscillator.start(noteStart);
        oscillator.stop(noteEnd);

        oscillatorsRef.current.push(oscillator);
      });

      function updateAnimation() {
        if (
          playbackId !== playbackIdRef.current ||
          !contextRef.current
        ) {
          return;
        }

        const elapsed =
          contextRef.current.currentTime - startTime;

        const index = Math.floor(elapsed / stepDuration);

        if (index >= 0 && index < sequence.length) {
          setActiveIndex(index);
          frameRef.current = requestAnimationFrame(updateAnimation);
        } else if (index >= sequence.length) {
          setActiveIndex(null);
          setIsPlaying(false);
          frameRef.current = null;
        } else {
          frameRef.current = requestAnimationFrame(updateAnimation);
        }
      }

      frameRef.current = requestAnimationFrame(updateAnimation);
    },
    [stop],
  );

  useEffect(() => {
    return () => {
      stop();
      contextRef.current?.close();
    };
  }, [stop]);

  return {
    play,
    stop,
    activeIndex,
    isPlaying,
  };
}