export function CellComparison() {
  return (
    <section className="panel comparison-panel">
      <h3>Healthy vs. Mutant Red Blood Cells</h3>

      <div className="cell-comparison-grid">
        <article className="cell-card">
          <div className="cell-label healthy-label">
            <span>●</span>
            Healthy Cell
          </div>

          <img
            className="cell-image"
            src="/images/healthy-red-blood-cell.svg"
            alt="Healthy round red blood cell"
          />

          <div className="cell-text">
            <span className="cell-status healthy-status">
              Round and flexible
            </span>

            <p>
              Smooth, flexible cells move easily through small blood vessels.
            </p>
          </div>
        </article>

        <div className="versus-badge">VS</div>

        <article className="cell-card">
          <div className="cell-label mutant-label">
            <span>●</span>
            Mutant Cell
          </div>

          <img
            className="cell-image"
            src="/images/sickle-red-blood-cell.svg"
            alt="Rigid sickle-shaped red blood cell"
          />

          <div className="cell-text">
            <span className="cell-status mutant-status">
              Sickle-shaped
            </span>

            <p>
              Rigid sickle-shaped cells may block blood flow and cause pain.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}