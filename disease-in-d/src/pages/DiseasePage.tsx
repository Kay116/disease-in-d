import { diseases } from "../data/diseases";
import { Sidebar } from "../components/Sidebar";
import { Header } from "../components/Header";
import { DiseaseHeader } from "../components/DiseaseHeader";
import { ProteinPanel } from "../components/ProteinPanel";
import { MutationCard } from "../components/MutationCard";
import { ImpactCard } from "../components/ImpactCard";
import { CellComparison } from "../components/CellComparison";
import { AudioComparison } from "../components/AudioComparison";
import { SequenceStrip } from "../components/SequenceStrip";
import { useSequencePlayer } from "../hooks/useSequencePlayer";

export function DiseasePage() {
  const disease = diseases[0];

  const {
    play,
    stop,
    activeIndex,
    isPlaying,
  } = useSequencePlayer();

  function playHealthy() {
    play(disease.healthySequence);
  }

  function playMutant() {
    play(disease.mutantSequence);
  }

  return (
    <div className="app-shell">
      <Sidebar />

      <div className="app-content">
        <Header />

        <main className="page-content">
          <DiseaseHeader
            disease={disease}
            onPlayHealthy={playHealthy}
            onPlayMutant={playMutant}
          />

          <div className="dashboard-grid">
            <div className="left-column">
              <ProteinPanel disease={disease} />
              <CellComparison />
            </div>

            <div className="right-column">
              <MutationCard disease={disease} />
              <ImpactCard disease={disease} />

              <AudioComparison
                disease={disease}
                onPlayHealthy={playHealthy}
                onPlayMutant={playMutant}
                onStop={stop}
                isPlaying={isPlaying}
              />
            </div>
          </div>

          <SequenceStrip
            disease={disease}
            activeIndex={activeIndex}
          />
        </main>
      </div>
    </div>
  );
}