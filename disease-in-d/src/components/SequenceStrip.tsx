import type { Disease } from "../types/disease";

type SequenceStripProps = {
  disease: Disease;
  activeIndex: number | null;
};

function SequenceRow({
  label,
  sequence,
  mutationPosition,
  variant,
  activeIndex,
}: {
  label: string;
  sequence: string;
  mutationPosition: number;
  variant: "healthy" | "mutant";
  activeIndex: number | null;
}) {
  return (
    <div className="sequence-row">
      <div className="sequence-label">{label}</div>

      <div className="sequence-items">
        {sequence.split("").map((aminoAcid, index) => {
          const position = index + 1;
          const isMutation = position === mutationPosition;
          const isActive = index === activeIndex;

          return (
            <div
              key={`${variant}-${position}`}
              className={[
                "sequence-residue",
                isMutation ? "mutation-position" : "",
                variant === "mutant" && isMutation
                  ? "mutant-position"
                  : "",
                isActive ? "active-residue" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <strong>{aminoAcid}</strong>
              <small>{position}</small>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function SequenceStrip({
  disease,
  activeIndex,
}: SequenceStripProps) {
  return (
    <section className="panel sequence-panel">
      <h3>Amino Acid Sequence — First 20</h3>

      <SequenceRow
        label="Healthy"
        sequence={disease.healthySequence}
        mutationPosition={disease.mutation.position}
        variant="healthy"
        activeIndex={activeIndex}
      />

      <SequenceRow
        label="Mutant"
        sequence={disease.mutantSequence}
        mutationPosition={disease.mutation.position}
        variant="mutant"
        activeIndex={activeIndex}
      />

      <div className="sequence-legend">
        <span>
          <i className="legend-dot healthy-dot" />
          Healthy mutation position
        </span>

        <span>
          <i className="legend-dot mutant-dot" />
          Mutant position
        </span>

        <span>
          <i className="legend-dot active-dot" />
          Currently playing
        </span>
      </div>
    </section>
  );
}