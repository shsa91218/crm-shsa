import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { potencialesApi } from '../services/api';
import { ArrowLeft, Plus } from 'lucide-react';

export function Ficha() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [potencial, setPotencial] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (id) cargar();
  }, [id]);

  const cargar = async () => {
    try {
      const { data } = await potencialesApi.obtener(id!);
      setPotencial(data);
    } catch (error) {
      console.error('Error', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) return <div className="p-8 text-center">Cargando...</div>;
  if (!potencial) return <div className="p-8 text-red-600">No encontrado</div>;

  return (
    <div className="p-8">
      <button onClick={() => navigate('/potenciales')} className="flex items-center gap-2 text-blue-600 font-bold mb-6">
        <ArrowLeft size={20} />
        Volver
      </button>

      <div className="bg-white rounded-lg border border-gray-200 p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">{potencial.nombreEmpresa}</h1>

        <div className="grid grid-cols-2 gap-8">
          <div>
            <h2 className="text-lg font-bold mb-4">Datos Generales</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Contacto</p>
                <p className="font-bold">{potencial.contactoNombre}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="font-bold">{potencial.contactoEmail}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Provincia / Ciudad</p>
                <p className="font-bold">{potencial.provincia} / {potencial.ciudad}</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-bold mb-4">Estado</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Estado</p>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-bold">
                  {potencial.estado}
                </span>
              </div>
              <div>
                <p className="text-sm text-gray-600">Potencial</p>
                <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                  potencial.potencial === 'Alto' ? 'bg-green-100 text-green-700' :
                  'bg-yellow-100 text-yellow-700'
                }`}>
                  {potencial.potencial}
                </span>
              </div>
            </div>
          </div>
        </div>

        {potencial.gestiones && potencial.gestiones.length > 0 && (
          <div className="border-t border-gray-200 mt-8 pt-8">
            <h2 className="text-lg font-bold mb-4">Historial</h2>
            <div className="space-y-4">
              {potencial.gestiones.map((g: any) => (
                <div key={g.id} className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-bold">{g.tipoAccion}</p>
                  <p className="text-sm text-gray-600">{g.fecha}</p>
                  <p className="mt-2">{g.resumen}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}