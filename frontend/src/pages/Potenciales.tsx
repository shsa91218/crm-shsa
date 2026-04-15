import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, Eye } from 'lucide-react';
import { potencialesApi } from '../services/api';
import { PotencialDistribuidor } from '../types';

export function Potenciales() {
  const [potenciales, setPotenciales] = useState<PotencialDistribuidor[]>([]);
  const [filtro, setFiltro] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [showNewForm, setShowNewForm] = useState(false);
  const [formData, setFormData] = useState({
    nombreEmpresa: '',
    provincia: '',
    ciudad: '',
    contactoNombre: '',
    contactoEmail: '',
  });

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

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await potencialesApi.crear(formData);
      setPotenciales([data, ...potenciales]);
      setFormData({ nombreEmpresa: '', provincia: '', ciudad: '', contactoNombre: '', contactoEmail: '' });
      setShowNewForm(false);
    } catch (error) {
      alert('Error al crear');
    }
  };

  const filtrados = potenciales.filter((p) =>
    p.nombreEmpresa.toLowerCase().includes(filtro.toLowerCase())
  );

  if (isLoading) return <div className="p-8 text-center">Cargando...</div>;

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Potenciales Distribuidores</h1>
        <button
          onClick={() => setShowNewForm(!showNewForm)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-bold"
        >
          <Plus size={20} />
          Agregar
        </button>
      </div>

      {showNewForm && (
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
          <h2 className="text-lg font-bold mb-4">Nuevo Potencial</h2>
          <form onSubmit={handleCreate} className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Nombre Empresa *"
              value={formData.nombreEmpresa}
              onChange={(e) => setFormData({ ...formData, nombreEmpresa: e.target.value })}
              className="px-4 py-2 border rounded-lg"
              required
            />
            <input
              type="text"
              placeholder="Provincia *"
              value={formData.provincia}
              onChange={(e) => setFormData({ ...formData, provincia: e.target.value })}
              className="px-4 py-2 border rounded-lg"
              required
            />
            <input
              type="text"
              placeholder="Ciudad *"
              value={formData.ciudad}
              onChange={(e) => setFormData({ ...formData, ciudad: e.target.value })}
              className="px-4 py-2 border rounded-lg"
              required
            />
            <input
              type="text"
              placeholder="Contacto Nombre *"
              value={formData.contactoNombre}
              onChange={(e) => setFormData({ ...formData, contactoNombre: e.target.value })}
              className="px-4 py-2 border rounded-lg"
              required
            />
            <input
              type="email"
              placeholder="Contacto Email *"
              value={formData.contactoEmail}
              onChange={(e) => setFormData({ ...formData, contactoEmail: e.target.value })}
              className="px-4 py-2 border rounded-lg"
              required
            />
            <div className="col-span-2 flex gap-2">
              <button type="submit" className="flex-1 bg-green-600 text-white font-bold py-2 rounded-lg">Crear</button>
              <button type="button" onClick={() => setShowNewForm(false)} className="flex-1 bg-gray-400 text-white font-bold py-2 rounded-lg">Cancelar</button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
        <Search className="absolute left-8 top-4 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Buscar..."
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border rounded-lg"
        />
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr className="text-left font-bold">
              <th className="px-6 py-4">Empresa</th>
              <th className="px-6 py-4">Contacto</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Provincia</th>
              <th className="px-6 py-4">Estado</th>
              <th className="px-6 py-4">Acción</th>
            </tr>
          </thead>
          <tbody>
            {filtrados.map((p) => (
              <tr key={p.id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-4 font-bold">{p.nombreEmpresa}</td>
                <td className="px-6 py-4">{p.contactoNombre}</td>
                <td className="px-6 py-4 text-sm">{p.contactoEmail}</td>
                <td className="px-6 py-4">{p.provincia}</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">
                    {p.estado}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <Link to={`/potenciales/${p.id}`} className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1">
                    <Eye size={16} />
                    Ver
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}