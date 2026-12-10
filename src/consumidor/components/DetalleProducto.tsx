import { useState } from 'react';
import type { Producto } from '../types/modelos';

interface Props {
  producto: Producto;
  alVolver: () => void;
  alSolicitar: (cantidad: number) => void;
}

export const DetalleProducto = ({ producto, alVolver, alSolicitar }: Props) => {
  const [cantidad, setCantidad] = useState(1);

  return (
    <div className="contenedor">
      <button onClick={alVolver} style={{ marginBottom: '20px', background: 'none', border: 'none', color: 'var(--verde)', cursor: 'pointer', fontWeight: 'bold' }}>
        ← Volver al catálogo
      </button>

      <div className="detalle-producto">
        <img className="detalle-foto" src={producto.imagen} alt={producto.nombre} />
        
        <div className="detalle-info">
          <h1>{producto.nombre}</h1>
          <p className="precio">${producto.precio.toLocaleString("es-CO")} / {producto.unidad}</p>
          <p className="detalle-disponible">Cantidad disponible: {producto.disponible}</p>
          <p style={{ fontSize: '13px', marginBottom: '20px' }}>Productos frescos de excelente calidad y cosechados localmente.</p>
          
          <div className="detalle-productor">
            <p>👤 <strong>Productor:</strong> {producto.productor}</p>
            <p>📍 <strong>Ubicación:</strong> {producto.ubicacion}</p>
            <p>✅ <strong>Disponibilidad:</strong> En stock</p>
          </div>

          <div className="detalle-cantidad">
            <label>Cantidad ({producto.unidad}):</label>
            <input 
              type="number" 
              min="1" 
              value={cantidad} 
              onChange={(e) => setCantidad(Number(e.target.value))} 
            />
          </div>

          <button className="btn btn-primario btn-bloque" onClick={() => alSolicitar(cantidad)}>
            Solicitar
          </button>
        </div>
      </div>
    </div>
  );
};