import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import CurveSelector from "../components/CurveSelector";
import DepthRangeForm from "../components/DepthRangeForm";
import LogChart from "../components/LogChart";
import AIOutput from "../components/AIOutput";
import { CURVES, MOCK_LOG_ROWS } from "../mock/mockData";

const aiMockText = [
  "1. High Gamma Ray indicates shale zones.",
  "2. Resistivity suggests hydrocarbon presence in clean sand intervals.",
  "3. Density curve trends show compact formation in deeper sections."
].join("\n");

function Dashboard({ selectedFile }) {
  const [selectedCurves, setSelectedCurves] = useState(["GR", "RHOB", "RT"]);
  const [minDepth, setMinDepth] = useState(1000);
  const [maxDepth, setMaxDepth] = useState(1400);
  const [chartFilter, setChartFilter] = useState({ min: 1000, max: 1400 });
  const [aiOutput, setAiOutput] = useState("Click Generate Interpretation to show mock AI output.");

  const filteredRows = useMemo(
    () =>
      MOCK_LOG_ROWS.filter(
        (row) => row.depth >= chartFilter.min && row.depth <= chartFilter.max
      ),
    [chartFilter]
  );

  const handleToggleCurve = (curve) => {
    setSelectedCurves((prev) =>
      prev.includes(curve) ? prev.filter((item) => item !== curve) : [...prev, curve]
    );
  };

  const handleUpdateChart = () => {
    if (minDepth >= maxDepth) return;
    setChartFilter({ min: minDepth, max: maxDepth });
  };

  return (
    <section className="space-y-6">
      {!selectedFile && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200">
          No LAS file selected. Go to <Link className="font-semibold underline" to="/upload">Upload</Link> first.
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        <aside className="space-y-4 lg:col-span-4">
          <CurveSelector
            curves={CURVES}
            selectedCurves={selectedCurves}
            onToggleCurve={handleToggleCurve}
          />
          <DepthRangeForm
            minDepth={minDepth}
            maxDepth={maxDepth}
            setMinDepth={setMinDepth}
            setMaxDepth={setMaxDepth}
            onUpdateChart={handleUpdateChart}
          />
        </aside>

        <div className="space-y-4 lg:col-span-8">
          <LogChart rows={filteredRows} selectedCurves={selectedCurves} />
          <AIOutput output={aiOutput} onGenerate={() => setAiOutput(aiMockText)} />
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
