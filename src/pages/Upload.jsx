import { useNavigate } from "react-router-dom";
import FileUploadBox from "../components/FileUploadBox";

function Upload({ selectedFile, setSelectedFile }) {
  const navigate = useNavigate();

  return (
    <section className="mx-auto max-w-3xl rounded-2xl border border-slate-800/80 bg-slate-900/70 p-6 shadow-2xl shadow-blue-500/10 backdrop-blur sm:p-8">
      <h2 className="text-2xl font-bold text-white">Upload LAS File</h2>
      <p className="mt-2 text-sm text-slate-300">
        Upload a `.las` well log file to continue to the dashboard.
      </p>

      <div className="mt-6">
        <FileUploadBox onFileSelect={setSelectedFile} file={selectedFile} />
      </div>

      <button
        type="button"
        disabled={!selectedFile}
        onClick={() => navigate("/dashboard")}
        className="mt-6 rounded-lg bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
      >
        Continue
      </button>
    </section>
  );
}

export default Upload;
