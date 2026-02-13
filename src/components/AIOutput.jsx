function AIOutput({ output, onGenerate }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 shadow-xl">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-100">AI Interpretation</h3>
        <button
          type="button"
          onClick={onGenerate}
          className="rounded-md bg-cyan-500 px-3 py-2 text-xs font-semibold text-slate-950 hover:bg-cyan-400"
        >
          Generate Interpretation
        </button>
      </div>
      <textarea
        readOnly
        value={output}
        className="h-36 w-full resize-none rounded-md border border-slate-700 bg-slate-950 p-3 text-sm text-slate-200 outline-none"
      />
    </div>
  );
}

export default AIOutput;
