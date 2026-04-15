import express from 'express';
import { AuthRequest, authMiddleware } from '../middleware/auth';
import { GESTIONES } from '../data/gestiones';

const router = express.Router();

router.get('/potencial/:potencialId', authMiddleware, (req: AuthRequest, res) => {
  const { potencialId } = req.params;
  const gestiones = GESTIONES.filter((g) => g.potencialId === potencialId).sort(
    (a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
  );
  res.json(gestiones);
});

router.post('/', authMiddleware, (req: AuthRequest, res) => {
  const { potencialId, tipoAccion, resumen, resultado, proximoPaso } = req.body;
  if (!potencialId || !tipoAccion || !resumen) {
    return res.status(400).json({ error: 'Campos obligatorios' });
  }
  const nueva = {
    id: `ges-${Date.now()}`,
    potencialId,
    fecha: new Date().toLocaleString('es-AR'),
    usuario: req.user?.id || 'desconocido',
    tipoAccion,
    resumen,
    resultado: resultado || 'Pendiente',
    proximoPaso,
  };
  GESTIONES.push(nueva);
  res.status(201).json(nueva);
});

export default router;