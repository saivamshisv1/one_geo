import { Link, useLocation } from "react-router-dom";

function NavItem({ to, children }) {
  const location = useLocation();
  const active = location.pathname === to;

  return (
    <Link
      to={to}
      className={`rounded-md px-3 py-2 text-sm font-medium transition ${
        active
          ? "bg-cyan-500 text-slate-950"
          : "text-slate-300 hover:bg-slate-800 hover:text-white"
      }`}
    >
      {children}
    </Link>
  );
}

function Navbar({ selectedFile }) {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-800/70 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div>
          <h1 className="text-lg font-bold text-white">Well Log Analyzer</h1>
          <p className="text-xs text-slate-400">With Chat Bot</p>
        </div>
        <nav className="flex items-center gap-2">
          <NavItem to="/">Home</NavItem>
          <NavItem to="/upload">Upload</NavItem>
          <NavItem to="/dashboard">Dashboard</NavItem>
        </nav>
      </div>
      <div className="mx-auto max-w-7xl px-4 pb-3 text-xs text-slate-400 sm:px-6 lg:px-8">
        Current file: {selectedFile ? selectedFile.name : "No file selected"}
      </div>
    </header>
  );
}

export default Navbar;
