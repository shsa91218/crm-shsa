import { useEffect, useState } from 'react';
import { Users, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';
import { potencialesApi } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import { PotencialDistribuidor } from '../types';

export function Dashboard() {
  const { usuario } = useAuth();
  const [potenciales, setPotenciales] = useState<PotencialDistribuidor[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    cargar();
  }, []);

  const cargar = async () => {
    try {
      const { data } = await potencialesApi.listar();
      setPotenciales(data);
    } catch (error) {
      console.error('Error', error);
    } finally {
      setIsLoading(false);
    }
  };

  const stats = [
    { label: 'Total', value: potenciales.length, color: 'bg-blue-100 text-blue-700', icon: Users },
    { label: 'Alto Potencial', value: potenciales.filter((p) => p.potencial === 'Alto').length, color: 'bg-green-100 text-green-700', icon: TrendingUp },
    { label: 'En Negociación', value: potenciales.filter((p) => p.estado === 'En negociación').length, color: 'bg-orange-100 text-orange-700', icon: AlertCircle },
    { label: 'Activos', value: potenciales.filter((p) => p.estado === 'Activo').length, color: 'bg-purple-100 text-purple-700', icon: CheckCircle },
  ];

  if (isLoading) return <div className="p-8 text-center">Cargando...</div>;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
      <p className="text-gray-600 mb-8">Bienvenido, <strong>{usuario?.nombre}</strong></p>

      <div className="grid grid-cols-4 gap-6 mb-8">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className={`${stat.color} p-6 rounded-lg border`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium opacity-75">{stat.label}</p>
                  <p className="text-4xl font-bold mt-2">{stat.value}</p>
                </div>
                <Icon size={40} className="opacity-30" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Potenciales Recientes</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-200">
              <tr className="text-left text-gray-700 font-bold">
                <th className="pb-3">Empresa</th>
                <th className="pb-3">Contacto</th>
                <th className="pb-3">Provincia</th>
                <th className="pb-3">Estado</th>
                <th className="pb-3">Potencial</th>
              </tr>
            </thead>
            <tbody>
              {potenciales.slice(0, 5).map((p) => (
                <tr key={p.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 font-medium">{p.nombreEmpresa}</td>
                  <td className="py-3 text-gray-600">{p.contactoNombre}</td>
                  <td className="py-3 text-gray-600">{p.provincia}</td>
                  <td className="py-3">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">
                      {p.estado}
                    </span>
                  </td>
                  <td className="py-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      p.potencial === 'Alto' ? 'bg-green-100 text-green-700' :
                      p.potencial === 'Medio' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {p.potencial}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}