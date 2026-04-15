import express, { Request, Response } from 'express';
import { generarToken } from '../utils/jwt';
import { USUARIOS } from '../data/usuarios';

const router = express.Router();

router.post('/login', (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email y contraseña requeridos' });
  }
  const usuario = USUARIOS.find((u) => u.email === email && u.password === password);
  if (!usuario) {
    return res.status(401).json({ error: 'Credenciales inválidas' });
  }
  const token = generarToken({
    id: usuario.id,
    email: usuario.email,
    rol: usuario.rol,
  });
  res.json({
    token,
    usuario: {
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol,
    },
  });
});

router.post('/logout', (req: Request, res: Response) => {
  res.json({ mensaje: 'Logout exitoso' });
});

export default router;