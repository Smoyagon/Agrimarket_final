import type { Producto } from '../types/modelos';

interface Props {
  producto: Producto;
  onVerProducto: (producto: Producto) => void;
}

export const ProductoCard = ({ producto, onVerProducto }: Props) => {
  return (
    <article className="producto-card">
      {/* La imagen del producto */}
      <img
        className="producto-foto"
        src={producto.imagen}
        alt={producto.nombre}
      />

      {/* La información básica */}
      <div className="producto-info">
        <h3>{producto.nombre}</h3>
        <p className="producto-precio">
          ${producto.precio.toLocaleString("es-CO")}
          <span className="producto-unidad">
            {" / "}{producto.unidad}
          </span>
        </p>
      </div>

      {/* La capa verde que aparece al pasar el mouse */}
      <div className="producto-extra">
        <h3>{producto.nombre}</h3>
        <p>Productor: {producto.productor}</p>
        <p>Ubicación: {producto.ubicacion}</p>
        <p>Disponibilidad: {producto.disponible}</p>

        <button
          className="btn"
          onClick={() => onVerProducto(producto)}
        >
          Ver producto
        </button>
      </div>
    </article>
  );
};