import { BrowserRouter, Routes, Route, NavLink, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  TrendingUp,
  FileText,
  Hammer,
} from "lucide-react";
import { Dashboard, Proyectos, Computo, Avance } from "./pages";

/**
 * Layout component with navigation tabs
 */
const Layout = () => {
    const NAV = [
    { id: "dashboard", label: "Panel", icon: LayoutDashboard },
    { id: "proyectos", label: "Proyectos", icon: Building2 },
    { id: "computo", label: "Cómputo", icon: FileText },

    { id: "avance", label: "Avance", icon: TrendingUp },
  ];

  return (
    <div
      className="min-h-screen bg-zinc-950 text-white"
      style={{ fontFamily: "'Syne', 'Barlow', system-ui, sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=Barlow:wght@400;500;700&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: #3f3f46; border-radius: 2px; }
        input[type=range] { height: 4px; }
      `}</style>

      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-zinc-950/95 backdrop-blur border-b border-zinc-800">
        <div className="flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-2.5">
            <div className="bg-amber-500 rounded-lg w-7 h-7 flex items-center justify-center">
              <Hammer size={14} className="text-black" />
            </div>
            <div>
              <div className="font-black text-sm leading-tight text-white">
                ObraControl
              </div>
              <div className="text-[10px] text-zinc-500 leading-tight">
                Argentina · FONAVI
              </div>
            </div>
          </div>
        </div>

        {/* NAV TABS */}
        <div className="flex border-t border-zinc-800/60 overflow-x-auto scrollbar-none">
          {NAV.map((n) => {
            const Icon = n.icon;

            return (
              <NavLink
                key={n.id}
                to={`/${n.id === "dashboard" ? "" : n.id}`}
                className={({ isActive }) =>
                  `flex-1 min-w-[60px] flex flex-col items-center py-2 text-[10px] font-bold uppercase tracking-wider transition-colors ${
                    isActive
                      ? "text-amber-400 border-b-2 border-amber-500"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`
                }
              >
                <Icon size={16} className="mb-0.5" />
                {n.label}
              </NavLink>
            );
          })}
        </div>
      </header>

      {/* MAIN (ROUTER OUTPUT) */}
      <main className="px-4 py-5 max-w-xl mx-auto pb-10">
        <Outlet />
      </main>
    </div>
  );
};

/**
 * Main App component with React Router
 */
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="proyectos" element={<Proyectos />} />
          <Route path="computo" element={<Computo />} />
          <Route path="avance" element={<Avance />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
