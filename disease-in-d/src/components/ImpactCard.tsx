import type { Disease } from "../types/disease";

type ImpactCardProps = {
  disease: Disease;
};

export function ImpactCard({ disease }: ImpactCardProps) {
  return (
    <section className="panel impact-card">
      <div className="panel-heading">
        <h3>How It Affects the Body</h3>
        <button className="text-button">Learn more</button>
      </div>

      <div className="impact-grid">
        {disease.impacts.map((impact) => (
          <article className="impact-item" key={impact.title}>
            <div className="impact-icon">●</div>

            <div>
              <strong>{impact.title}</strong>
              <p>{impact.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}