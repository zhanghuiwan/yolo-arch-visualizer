import ModelNav from "../../../components/ModelNav";
import ModelPageHeader from "../../../components/ModelPageHeader";
import ArchitectureCanvas from "../../../components/ArchitectureCanvas";
import { DETR_GRAPH } from "../../../lib/architecture/models/detr";

export default function DETRPage() {
  return (
    <main className="model-page model-architecture-page">
      <ModelNav active="detr" />
      <ModelPageHeader title="DETR" />
      <div className="app-shell model-architecture-shell">
        <ArchitectureCanvas graph={DETR_GRAPH} />
      </div>
    </main>
  );
}
