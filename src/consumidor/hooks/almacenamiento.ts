import type { Solicitud } from '../types/modelos';

const CLAVE = 'agrimarket:solicitudes';

/** Lee las solicitudes del navegador */
export function leerSolicitudes(defecto: Solicitud[]): Solicitud[] {
  try {
    const guardado = localStorage.getItem(CLAVE);
    return guardado ? JSON.parse(guardado) : defecto;
  } catch {
    return defecto;
  }
}

/** Guarda las solicitudes en el navegador */
export function guardarSolicitudes(solicitudes: Solicitud[]): void {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(solicitudes));
  } catch (error) {
    console.error('Error guardando en localStorage', error);
  }
}