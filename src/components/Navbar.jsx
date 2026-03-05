// src/components/Navbar.jsx
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const NAV_LINKS = [
  { to: "/", label: "Башкы бет", icon: "🏠" },
  { to: "/visualizer", label: "Визуалдаштыруу", icon: "📊" },
  { to: "/algorithms", label: "Алгоритмдер", icon: "🧮" },
  { to: "/history", label: "Тарых", icon: "📋" },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
    setDropOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-800 bg-gray-950/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-lg bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center text-lg transition-all group-hover:bg-cyan-400/20 group-hover:border-cyan-400/60">
              ⬡
            </div>
            <span className="font-display text-base font-black tracking-widest text-cyan-400 hidden sm:block">
              ALGO.VIZ
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ to, label, icon }) => (
              <Link
                key={to}
                to={to}
                className={`px-4 py-2 rounded-md text-xs font-mono tracking-wider transition-all ${
                  pathname === to
                    ? "bg-cyan-400/10 text-cyan-400 border border-cyan-400/30"
                    : "text-gray-400 hover:text-gray-200 hover:bg-gray-800"
                }`}
              >
                <span className="mr-1.5">{icon}</span>
                {label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setDropOpen(!dropOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-700 hover:border-cyan-400/40 hover:bg-gray-800 transition-all"
                >
                  <div className="w-7 h-7 rounded-full bg-cyan-400/20 border border-cyan-400/40 flex items-center justify-center text-xs font-bold text-cyan-400">
                    {user.avatar}
                  </div>
                  <span className="text-xs font-mono text-gray-300 hidden sm:block">{user.name}</span>
                  <svg className="w-3 h-3 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {dropOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-gray-900 border border-gray-700 rounded-lg shadow-xl overflow-hidden">
                    <div className="px-4 py-3 border-b border-gray-700">
                      <p className="text-xs text-gray-400">Кирдиңиз</p>
                      <p className="text-sm font-mono text-gray-200 truncate">{user.email}</p>
                    </div>
                    <Link
                      to="/profile"
                      onClick={() => setDropOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-xs text-gray-300 hover:bg-gray-800 hover:text-cyan-400 transition-colors"
                    >
                      <span>👤</span> Профиль
                    </Link>
                    <Link
                      to="/history"
                      onClick={() => setDropOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-xs text-gray-300 hover:bg-gray-800 hover:text-cyan-400 transition-colors"
                    >
                      <span>📋</span> Тарых
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2.5 text-xs text-red-400 hover:bg-red-500/10 transition-colors border-t border-gray-700"
                    >
                      <span>🚪</span> Чыгуу
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-4 py-1.5 text-xs font-mono text-gray-300 border border-gray-700 rounded-md hover:border-gray-500 hover:text-white transition-all"
                >
                  Кирүү
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-1.5 text-xs font-mono bg-cyan-400/10 text-cyan-400 border border-cyan-400/30 rounded-md hover:bg-cyan-400/20 hover:border-cyan-400/60 transition-all"
                >
                  Катталуу
                </Link>
              </div>
            )}

            {/* Mobile menu btn */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {open
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                }
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden pb-4 border-t border-gray-800 mt-2 pt-2 space-y-1">
            {NAV_LINKS.map(({ to, label, icon }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-mono transition-all ${
                  pathname === to
                    ? "bg-cyan-400/10 text-cyan-400"
                    : "text-gray-400 hover:text-white hover:bg-gray-800"
                }`}
              >
                <span>{icon}</span> {label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
