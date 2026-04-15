import { useAuth } from '../hooks/useAuth';
import { LogOut } from 'lucide-react';

export function Navbar() {
  const { usuario, logout } = useAuth();

  return (
    <nav className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-blue-600">CRM SHSA</h1>
      <div className="flex items-center gap-6">
        <div className="text-right">
          <p className="text-sm font-bold">{usuario?.nombre}</p>
          <p className="text-xs text-gray-500 uppercase">{usuario?.rol}</p>
        </div>
        <button onClick={logout} className="text-gray-600 hover:text-red-600 transition">
          <LogOut size={20} />
        </button>
      </div>
    </nav>
  );
}