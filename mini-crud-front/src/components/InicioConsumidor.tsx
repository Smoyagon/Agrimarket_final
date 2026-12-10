import { ProductoCard } from './ProductoCard';
import type { Producto } from '../types/modelos';

interface Props {
  productos: Producto[];
  alVerProducto: (producto: Producto) => void;
  alIrACatalogo: () => void;
}

export const InicioConsumidor = ({ productos, alVerProducto, alIrACatalogo }: Props) => {
  return (
    <div>
      {/* Banner principal */}
      <div style={{
        background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1200&auto=format&fit=crop")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: '80px 24px',
        color: 'white'
      }}>
        <h1 style={{ fontSize: '36px', marginBottom: '10px' }}>Productos agrícolas frescos, directamente del productor</h1>
        <p style={{ marginBottom: '20px' }}>Conectamos pequeños productores con consumidores locales</p>
        <button className="btn btn-primario" onClick={alIrACatalogo}>Explorar productos</button>
      </div>

      {/* Sección de productos destacados */}
      <div className="catalogo">
        <h2 style={{ margin: '30px 0 10px' }}>Productos destacados del momento</h2>
        <p style={{ color: 'var(--texto-2)', marginBottom: '20px' }}>Descubre productos frescos ofrecidos directamente por productores locales</p>
        
        <div className="catalogo-grilla">
          {productos.slice(0, 3).map((prod) => (
            <ProductoCard key={prod.id} producto={prod} onVerProducto={alVerProducto} />
          ))}
        </div>
      </div>
    </div>
  );
};