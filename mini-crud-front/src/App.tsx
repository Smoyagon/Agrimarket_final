import { useState } from 'react';
import { Encabezado } from './components/Encabezado';
import { InicioConsumidor } from './components/InicioConsumidor';
import { Catalogo } from './components/Catalogo';
import { DetalleProducto } from './components/DetalleProducto';
import { SolicitudEnviada } from './components/SolicitudEnviada';
import { MisSolicitudes } from './components/MisSolicitudes';
import { Perfil } from './components/Perfil';

// Datos iniciales de productos
import { productosIniciales } from './data/productosIniciales';

// Hook personalizado para el almacenamiento
import { useSolicitudes } from './hooks/useSolicitudes';

// Tipos
import type { Producto, Solicitud } from './types/modelos';

export default function App() {
  // 1. ESTADO DE NAVEGACIÓN
  const [pantalla, setPantalla] = useState<'inicio' | 'catalogo' | 'detalle' | 'exito' | 'solicitudes' | 'perfil'>('inicio');
  
  // 2. ESTADOS LOCALES
  const [productoSeleccionado, setProductoSeleccionado] = useState<Producto | null>(null);
  const [ultimaSolicitud, setUltimaSolicitud] = useState({ nombre: '', cantidad: 0, unidad: '', productor: '' });

  // 3. AQUÍ USAS EL HOOK (Reemplaza al useState de solicitudes)
  const { solicitudes, agregarSolicitud } = useSolicitudes();

  // 4. FUNCIONES DE ACCIÓN
  const verProducto = (producto: Producto) => {
    setProductoSeleccionado(producto);
    setPantalla('detalle');
  };

  const enviarSolicitud = (cantidad: number) => {
    if (!productoSeleccionado) return;
    
    // Creamos la nueva solicitud
    const nuevaSolicitud: Solicitud = {
      id: Date.now().toString(),
      producto: productoSeleccionado.nombre,
      imagen: productoSeleccionado.imagen,
      fecha: new Date().toLocaleDateString(),
      cantidad: `${cantidad} ${productoSeleccionado.unidad}`,
      productor: productoSeleccionado.productor,
      ubicacion: productoSeleccionado.ubicacion,
      estado: 'Pendiente'
    };
    
    // ¡Usamos la función de tu Hook! (Guarda en el localStorage automáticamente)
    agregarSolicitud(nuevaSolicitud);
    
    setUltimaSolicitud({ 
      nombre: productoSeleccionado.nombre, 
      cantidad, 
      unidad: productoSeleccionado.unidad, 
      productor: productoSeleccionado.productor 
    });
    
    setPantalla('exito');
  };

  return (
    <div>
      <Encabezado alNavegar={setPantalla} />

      {pantalla === 'inicio' && (
        <InicioConsumidor 
          productos={productosIniciales} 
          alVerProducto={verProducto} 
          alIrACatalogo={() => setPantalla('catalogo')} 
        />
      )}

      {pantalla === 'catalogo' && (
        <Catalogo productos={productosIniciales} alVerProducto={verProducto} />
      )}

      {pantalla === 'detalle' && productoSeleccionado && (
        <DetalleProducto 
          producto={productoSeleccionado} 
          alVolver={() => setPantalla('catalogo')} 
          alSolicitar={enviarSolicitud} 
        />
      )}

      {pantalla === 'exito' && (
        <SolicitudEnviada 
          productoNombre={ultimaSolicitud.nombre}
          cantidad={ultimaSolicitud.cantidad}
          unidad={ultimaSolicitud.unidad}
          productor={ultimaSolicitud.productor}
          alVerSolicitudes={() => setPantalla('solicitudes')}
          alSeguirComprando={() => setPantalla('catalogo')}
        />
      )}

      {pantalla === 'solicitudes' && (
        <MisSolicitudes solicitudes={solicitudes} />
      )}

      {pantalla === 'perfil' && (
        <Perfil />
      )}
    </div>
  );
}