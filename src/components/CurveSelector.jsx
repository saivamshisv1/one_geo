function CurveSelector({ curves, selectedCurves, onToggleCurve }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 shadow-xl">
      <h3 className="mb-3 text-sm font-semibold text-slate-100">Curves</h3>
      <div className="grid grid-cols-2 gap-2">
        {curves.map((curve) => (
          <label
            key={curve}
            className="flex items-center gap-2 rounded-md border border-slate-700 px-3 py-2 text-sm text-slate-200"
          >
            <input
              type="checkbox"
              checked={selectedCurves.includes(curve)}
              onChange={() => onToggleCurve(curve)}
              className="h-4 w-4 accent-cyan-400"
            />
            {curve}
          </label>
        ))}
      </div>
    </div>
  );
}

export default CurveSelector;
