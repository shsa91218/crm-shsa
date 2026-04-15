import { Link, useLocation } from 'react-router-dom';
import { BarChart3, Users } from 'lucide-react';

export function Sidebar() {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col h-screen">
      <div className="p-6 border-b border-slate-700">
        <h2 className="text-lg font-bold">Menú</h2>
      </div>

      <nav className="flex-1 p-6 space-y-2">
        <Link
          to="/dashboard"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
            isActive('/dashboard') ? 'bg-blue-600' : 'text-slate-400 hover:bg-slate-800'
          }`}
        >
          <BarChart3 size={20} />
          Dashboard
        </Link>
        <Link
          to="/potenciales"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
            isActive('/potenciales') ? 'bg-blue-600' : 'text-slate-400 hover:bg-slate-800'
          }`}
        >
          <Users size={20} />
          Potenciales
        </Link>
      </nav>
    </aside>
  );
}