import type { Disease } from "../types/disease";

type MutationCardProps = {
  disease: Disease;
};

export function MutationCard({ disease }: MutationCardProps) {
  const mutation = disease.mutation;

  return (
    <section className="panel mutation-card">
      <h3>The Mutation</h3>

      <div className="mutation-display">
        <div className="amino-card healthy-amino">
          <strong>{mutation.from}</strong>
          <span>Healthy</span>
        </div>

        <div className="mutation-arrow">→</div>

        <div className="amino-card mutant-amino">
          <strong>{mutation.to}</strong>
          <span>Mutant</span>
        </div>
      </div>

      <dl className="detail-list">
        <div>
          <dt>Position</dt>
          <dd>{mutation.position}</dd>
        </div>

        <div>
          <dt>Type</dt>
          <dd>{mutation.type}</dd>
        </div>

        <div>
          <dt>Effect</dt>
          <dd>{mutation.effect}</dd>
        </div>

        <div>
          <dt>Why it matters</dt>
          <dd>{mutation.importance}</dd>
        </div>
      </dl>
    </section>
  );
}