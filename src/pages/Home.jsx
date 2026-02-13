import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="mx-auto max-w-3xl rounded-2xl border border-slate-800/80 bg-slate-900/70 p-8 shadow-2xl shadow-cyan-500/10 backdrop-blur">
      <h2 className="text-3xl font-bold text-white">Well Log Analyzer</h2>
      <p className="mt-3 text-slate-300">
        Upload LAS files, choose curves, filter depth ranges, and preview interpretation
        insights in a clean frontend dashboard.
      </p>
      <Link
        to="/upload"
        className="mt-6 inline-flex rounded-lg bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-400"
      >
        Upload LAS File
      </Link>
    </section>
  );
}

export default Home;
