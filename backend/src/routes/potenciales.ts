import express from 'express';
import { AuthRequest, authMiddleware } from '../middleware/auth';
import { POTENCIALES } from '../data/potenciales';
import { GESTIONES } from '../data/gestiones';

const router = express.Router();

router.get('/', authMiddleware, (req: AuthRequest, res) => {
  let potenciales = [...POTENCIALES];
  if (req.user?.rol === 'comercial') {
    potenciales = potenciales.filter((p) => p.responsableId === req.user!.id);
  }
  res.json(potenciales);
});

router.get('/:id', authMiddleware, (req: AuthRequest, res) => {
  const { id } = req.params;
  const potencial = POTENCIALES.find((p) => p.id === id);
  if (!potencial) {
    return res.status(404).json({ error: 'No encontrado' });
  }
  const gestiones = GESTIONES.filter((g) => g.potencialId === id);
  res.json({ ...potencial, gestiones });
});

router.post('/', authMiddleware, (req: AuthRequest, res) => {
  const { nombreEmpresa, provincia, ciudad, contactoNombre, contactoEmail } = req.body;
  if (!nombreEmpresa || !provincia || !ciudad || !contactoNombre || !contactoEmail) {
    return res.status(400).json({ error: 'Campos obligatorios' });
  }
  const nuevo = {
    id: `pot-${Date.now()}`,
    nombreEmpresa,
    provincia,
    ciudad,
    contactoNombre,
    contactoEmail,
    tipoEmpresa: 'Distribuidor de insumos médicos',
    fuente: 'Contacto directo',
    responsableId: req.user!.id,
    responsableNombre: 'Usuario',
    estado: 'Nuevo',
    potencial: 'Medio' as const,
    fechaAlta: new Date().toISOString().split('T')[0],
  };
  POTENCIALES.push(nuevo);
  res.status(201).json(nuevo);
});

export default router;