import { Expand, RotateCcw, Search } from "lucide-react";
import type { Disease } from "../types/disease";
import { MolstarViewer } from "./MolstarViewer";

type ProteinPanelProps = {
  disease: Disease;
};

export function ProteinPanel({ disease }: ProteinPanelProps) {
  return (
    <section className="panel protein-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Interactive structure</p>
          <h3>{disease.protein}</h3>
        </div>

        <div className="protein-toggle">
          <button type="button" className="selected">
            Protein
          </button>

          <button type="button">Hemoglobin</button>
        </div>
      </div>

      <div className="viewer-stage">
        <MolstarViewer pdbId={disease.pdbId} />

        <div className="viewer-tools">
          <button type="button" aria-label="Reset protein view">
            <RotateCcw size={16} />
            <span>Reset</span>
          </button>

          <button type="button" aria-label="Zoom to mutation">
            <Search size={16} />
            <span>Zoom</span>
          </button>
        </div>

        <div className="mutation-tooltip">
          <strong>Mutation site</strong>
          <span>Position {disease.mutation.position}</span>
          <span className="mutation-tooltip-change">
            {disease.mutation.from} → {disease.mutation.to}
          </span>
        </div>

        <button
          type="button"
          className="viewer-expand"
          aria-label="Expand protein viewer"
        >
          <Expand size={17} />
        </button>
      </div>

      <div className="viewer-help">
        Drag to rotate · Scroll to zoom · Click mutation to focus
      </div>
    </section>
  );
}