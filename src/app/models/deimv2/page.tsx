import ModelNav from "../../../components/ModelNav";
import ModelPageHeader from "../../../components/ModelPageHeader";
import ArchitectureCanvas from "../../../components/ArchitectureCanvas";
import { DEIMV2_GRAPH } from "../../../lib/architecture/models/deimv2";

export default function DEIMv2Page() {
  return (
    <main className="model-page model-architecture-page">
      <ModelNav active="deimv2" />
      <ModelPageHeader title="DEIMv2" />
      <div className="app-shell model-architecture-shell">
        <ArchitectureCanvas graph={DEIMV2_GRAPH} />
      </div>
    </main>
  );
}
