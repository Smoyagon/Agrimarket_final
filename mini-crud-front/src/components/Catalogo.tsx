import { useState } from 'react';
import { ProductoCard } from './ProductoCard';
import type { Producto } from '../types/modelos';

interface Props {
  productos: Producto[];
  alVerProducto: (producto: Producto) => void;
}

export const Catalogo = ({ productos, alVerProducto }: Props) => {
  // 1. Estados para la búsqueda y la categoría seleccionada
  const [busqueda, setBusqueda] = useState('');
  const [categoriaActiva, setCategoriaActiva] = useState('Todas');

  // 2. Lista de categorías
  const categorias = ['Todas', 'Frutas', 'Verduras', 'Hortalizas', 'Tubérculos'];

  // 3. Lógica de filtrado (busca por nombre Y por categoría)
  const productosFiltrados = productos.filter(p => {
    const coincideBusqueda = p.nombre.toLowerCase().includes(busqueda.toLowerCase());
    const coincideCategoria = categoriaActiva === 'Todas' || p.categoria === categoriaActiva;
    return coincideBusqueda && coincideCategoria;
  });

  return (
    <div className="catalogo">
      {/* Buscador */}
      <div className="catalogo-busqueda">
        <span>🔍</span>
        <input 
          type="text" 
          placeholder="Buscar productos..." 
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      {/* Filtros Dinámicos */}
      <div className="catalogo-categorias" style={{ marginBottom: '20px' }}>
        {categorias.map((cat) => (
          <button 
            key={cat}
            // Si la categoría es la activa, le ponemos la clase "activo" (para que se vea verde)
            className={`filtro-chip ${categoriaActiva === cat ? 'activo' : ''}`}
            // Al hacer clic, actualizamos el estado
            onClick={() => setCategoriaActiva(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grilla */}
      <div className="catalogo-grilla">
        {productosFiltrados.length > 0 ? (
          productosFiltrados.map((prod) => (
            <ProductoCard key={prod.id} producto={prod} onVerProducto={alVerProducto} />
          ))
        ) : (
          <p style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px' }}>
            No se encontraron productos en esta categoría.
          </p>
        )}
      </div>
    </div>
  );
};