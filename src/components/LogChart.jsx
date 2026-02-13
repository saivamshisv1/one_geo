import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";
import zoomPlugin from "chartjs-plugin-zoom";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  zoomPlugin
);

const curveColors = {
  GR: "#f59e0b",
  RHOB: "#2563eb",
  NPHI: "#14b8a6",
  DT: "#ef4444",
  RT: "#7c3aed"
};

function LogChart({ rows, selectedCurves }) {
  const labels = rows.map((row) => row.depth);
  const datasets = selectedCurves.map((curve) => ({
    label: curve,
    data: rows.map((row) => row[curve]),
    borderColor: curveColors[curve],
    backgroundColor: `${curveColors[curve]}33`,
    borderWidth: 2,
    pointRadius: 0,
    tension: 0.25
  }));

  const data = { labels, datasets };
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: "index",
      intersect: false
    },
    plugins: {
      legend: {
        position: "top",
        labels: { color: "#cbd5e1" }
      },
      title: {
        display: true,
        text: "Well Log Curves",
        color: "#f8fafc"
      },
      zoom: {
        pan: { enabled: true, mode: "xy" },
        zoom: {
          wheel: { enabled: true },
          pinch: { enabled: true },
          mode: "xy"
        }
      }
    },
    scales: {
      x: {
        ticks: { color: "#94a3b8" },
        grid: { color: "rgba(148, 163, 184, 0.15)" },
        title: { display: true, text: "Depth (ft)", color: "#cbd5e1" }
      },
      y: {
        ticks: { color: "#94a3b8" },
        grid: { color: "rgba(148, 163, 184, 0.15)" },
        title: { display: true, text: "Curve Value", color: "#cbd5e1" }
      }
    }
  };

  return (
    <div className="h-[430px] rounded-xl border border-slate-800 bg-slate-900/70 p-4 shadow-xl">
      {rows.length === 0 || selectedCurves.length === 0 ? (
        <div className="flex h-full items-center justify-center text-sm text-slate-400">
          Select at least one curve and a valid depth range.
        </div>
      ) : (
        <Line data={data} options={options} />
      )}
    </div>
  );
}

export default LogChart;
