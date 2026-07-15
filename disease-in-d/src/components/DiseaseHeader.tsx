import { GitCompareArrows, Play } from "lucide-react";
import type { Disease } from "../types/disease";

type DiseaseHeaderProps = {
  disease: Disease;
  onPlayHealthy?: () => void;
  onPlayMutant?: () => void;
};

export function DiseaseHeader({
  disease,
  onPlayHealthy,
  onPlayMutant,
}: DiseaseHeaderProps) {
  return (
    <section className="disease-header">
      <div className="disease-header-content">
        <div>
          <button type="button" className="back-button">
            ← Back to diseases
          </button>

          <div className="disease-title-row">
            <h2>{disease.name}</h2>
            <span className="category-badge">{disease.category}</span>
          </div>

          <p className="disease-summary">{disease.summary}</p>

          <div className="meta-badges">
            <span>{disease.gene} Gene</span>
            <span>{disease.inheritance}</span>
            <span>{disease.affectedPopulation}</span>
          </div>
        </div>

        <div className="disease-actions">
          <button
            type="button"
            className="action-button healthy-action"
            onClick={onPlayHealthy}
          >
            <Play size={16} fill="currentColor" />
            Play Healthy
          </button>

          <button
            type="button"
            className="action-button mutant-action"
            onClick={onPlayMutant}
          >
            <Play size={16} fill="currentColor" />
            Play Mutant
          </button>

          <button type="button" className="action-button compare-action">
            <GitCompareArrows size={17} />
            Compare
          </button>
        </div>
      </div>
    </section>
  );
}