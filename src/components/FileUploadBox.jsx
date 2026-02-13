import { useRef, useState } from "react";

function isLasFile(file) {
  return file?.name?.toLowerCase().endsWith(".las");
}

function FileUploadBox({ onFileSelect, file }) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");

  const handleFile = (incomingFile) => {
    if (!incomingFile) return;
    if (!isLasFile(incomingFile)) {
      setError("Please upload a valid .las file.");
      return;
    }
    setError("");
    onFileSelect(incomingFile);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    const droppedFile = event.dataTransfer.files?.[0];
    handleFile(droppedFile);
  };

  return (
    <div className="space-y-3">
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`cursor-pointer rounded-xl border-2 border-dashed p-8 text-center transition ${
          isDragging
            ? "border-cyan-400 bg-cyan-400/10"
            : "border-slate-700 bg-slate-950/60 hover:border-cyan-500"
        }`}
      >
        <p className="font-semibold text-slate-100">Drag and drop your .las file here</p>
        <p className="mt-1 text-sm text-slate-400">or click to browse files</p>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept=".las"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3 text-sm shadow">
        <span className="font-medium text-slate-300">Selected file: </span>
        <span className="text-slate-400">{file ? file.name : "None"}</span>
      </div>

      {error && <p className="text-sm font-medium text-red-600">{error}</p>}
    </div>
  );
}

export default FileUploadBox;
