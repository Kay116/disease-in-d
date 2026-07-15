import { Pause, Play } from "lucide-react";
import type { Disease } from "../types/disease";

type AudioComparisonProps = {
  disease: Disease;
  onPlayHealthy: () => void;
  onPlayMutant: () => void;
  onStop: () => void;
  isPlaying: boolean;
};

export function AudioComparison({
  onPlayHealthy,
  onPlayMutant,
  onStop,
  isPlaying,
}: AudioComparisonProps) {
  return (
    <section className="panel audio-panel">
      <h3>♫ Hear the Difference</h3>

      <div className="audio-grid">
        <article className="audio-card">
          <strong>Healthy Melody</strong>

          <div className="audio-controls">
            <button
              type="button"
              className="healthy-play-button"
              onClick={onPlayHealthy}
              aria-label="Play healthy sequence"
            >
              <Play size={17} fill="currentColor" />
            </button>

            <div className="waveform" aria-hidden="true">
              {Array.from({ length: 28 }).map((_, index) => (
                <span
                  key={index}
                  style={{
                    height: `${12 + ((index * 17) % 25)}px`,
                  }}
                />
              ))}
            </div>
          </div>
        </article>

        <article className="audio-card">
          <strong>Mutant Melody</strong>

          <div className="audio-controls">
            <button
              type="button"
              className="mutant-play-button"
              onClick={onPlayMutant}
              aria-label="Play mutant sequence"
            >
              <Play size={17} fill="currentColor" />
            </button>

            <div className="waveform mutant-waveform" aria-hidden="true">
              {Array.from({ length: 28 }).map((_, index) => (
                <span
                  key={index}
                  style={{
                    height: `${10 + ((index * 13) % 28)}px`,
                  }}
                />
              ))}
            </div>
          </div>
        </article>
      </div>

      {isPlaying && (
        <button type="button" className="stop-audio-button" onClick={onStop}>
          <Pause size={14} fill="currentColor" />
          Stop playback
        </button>
      )}

      <p className="audio-caption">
        One amino acid change. One different note.
        <br />
        Hear how a tiny mutation changes the melody.
      </p>
    </section>
  );
}