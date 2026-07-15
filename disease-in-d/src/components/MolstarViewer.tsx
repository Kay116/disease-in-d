import { useEffect, useRef, useState } from "react";
import { Viewer } from "molstar/lib/apps/viewer/app";
import "molstar/lib/mol-plugin-ui/skin/light.scss";

type MolstarViewerProps = {
  pdbId: string;
};

export function MolstarViewer({ pdbId }: MolstarViewerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const viewerRef = useRef<Awaited<
    ReturnType<typeof Viewer.create>
  > | null>(null);

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function startViewer() {
      if (!containerRef.current) return;

      setError(null);

      try {
        const viewer = await Viewer.create(containerRef.current, {
          layoutIsExpanded: false,
          layoutShowControls: false,
          layoutShowRemoteState: false,
          layoutShowSequence: false,
          layoutShowLog: false,
          layoutShowLeftPanel: false,
          viewportShowExpand: true,
          viewportShowSelectionMode: true,
          viewportShowAnimation: true,
        });

        if (cancelled) {
          viewer.plugin.dispose();
          return;
        }

        viewerRef.current = viewer;
        await viewer.loadPdb(pdbId);
      } catch (viewerError) {
        console.error(viewerError);
        setError("The protein structure could not be loaded.");
      }
    }

    startViewer();

    return () => {
      cancelled = true;

      if (viewerRef.current) {
        viewerRef.current.plugin.dispose();
        viewerRef.current = null;
      }
    };
  }, [pdbId]);

  if (error) {
    return <div className="viewer-error">{error}</div>;
  }

  return (
    <div
      ref={containerRef}
      className="molstar-viewer"
      aria-label={`Interactive protein structure ${pdbId}`}
    />
  );
}