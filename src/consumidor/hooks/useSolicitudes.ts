import { useState, useEffect } from 'react';
import { leerSolicitudes, guardarSolicitudes } from './almacenamiento';
import { solicitudesIniciales } from '../data/solicitudesIniciales';
import type { Solicitud } from '../types/modelos';

export function useSolicitudes() {
  // 1. Inicializador perezoso: lee del almacenamiento una sola vez
  const [solicitudes, setSolicitudes] = useState<Solicitud[]>(() =>
    leerSolicitudes(solicitudesIniciales)
  );

  // 2. Cada vez que la lista cambia, se guarda en el navegador
  useEffect(() => {
    guardarSolicitudes(solicitudes);
  }, [solicitudes]);

  // 3. Función para agregar una nueva solicitud (Igual al 'crear' de la profe)
  function agregarSolicitud(nuevaSolicitud: Solicitud) {
    setSolicitudes((actuales) => [nuevaSolicitud, ...actuales]);
  }

  function actualizarEstado(id: string, estado: Solicitud['estado']) {
    setSolicitudes((actuales) =>
      actuales.map((solicitud) =>
        solicitud.id === id
          ? { ...solicitud, estado }
          : solicitud
      )
    );
  }

  // Retornamos todo lo que App.tsx necesita
  return { solicitudes, agregarSolicitud, actualizarEstado };
} 