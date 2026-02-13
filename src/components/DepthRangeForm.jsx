function DepthRangeForm({ minDepth, maxDepth, setMinDepth, setMaxDepth, onUpdateChart }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 shadow-xl">
      <h3 className="mb-3 text-sm font-semibold text-slate-100">Depth Range</h3>
      <div className="space-y-3">
        <div>
          <label htmlFor="min-depth" className="mb-1 block text-sm text-slate-300">
            Min depth
          </label>
          <input
            id="min-depth"
            type="number"
            value={minDepth}
            onChange={(e) => setMinDepth(Number(e.target.value))}
            className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none ring-cyan-500 focus:ring-2"
          />
        </div>
        <div>
          <label htmlFor="max-depth" className="mb-1 block text-sm text-slate-300">
            Max depth
          </label>
          <input
            id="max-depth"
            type="number"
            value={maxDepth}
            onChange={(e) => setMaxDepth(Number(e.target.value))}
            className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none ring-cyan-500 focus:ring-2"
          />
        </div>
        <button
          type="button"
          onClick={onUpdateChart}
          className="w-full rounded-md bg-cyan-500 px-3 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-400"
        >
          Update Chart
        </button>
      </div>
    </div>
  );
}

export default DepthRangeForm;
