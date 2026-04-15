export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  rol: 'admin' | 'comercial';
}

export interface JwtPayload {
  id: string;
  email: string;
  rol: 'admin' | 'comercial';
}

export interface PotencialDistribuidor {
  id: string;
  nombreEmpresa: string;
  provincia: string;
  ciudad: string;
  contactoNombre: string;
  contactoEmail: string;
  tipoEmpresa: string;
  fuente: string;
  responsableId: string;
  responsableNombre: string;
  estado: string;
  potencial: 'Alto' | 'Medio' | 'Bajo';
  fechaAlta: string;
  ultimaGestion?: string;
  proximoPaso?: string;
}

export interface Gestion {
  id: string;
  potencialId: string;
  fecha: string;
  usuario: string;
  tipoAccion: string;
  resumen: string;
  resultado?: string;
  proximoPaso?: string;
}