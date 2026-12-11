
export type ProductoId = number | string;

/** Esta es nuestra entidad principal: Un Producto Agrícola */
export interface Producto {
  id: ProductoId;
  nombre: string;
  precio: number;
  unidad: string;
  productor: string;
  ubicacion: string;
  disponible: string;
  imagen: string;
  categoria: string;
  comprador: string;
}

/** Lo que se puede modificar de un producto con un PATCH (por si el agricultor lo edita) */
export type CambiosProducto = Partial<Pick<Producto, 'nombre' | 'precio' | 'disponible'>>;

/** Las categorías que usaremos para los filtros del catálogo */
export type FiltroCategoria = 'Todas' | 'Frutas' | 'Verduras' | 'Hortalizas' | 'Tubérculos' | 'Otros';

/** Entidad para las Solicitudes del Consumidor */
export interface Solicitud {
  id: string;
  producto: string;
  imagen: string;
  fecha: string;
  cantidad: string;
  comprador: string;
  productor: string;
  ubicacion: string;
  // Usamos un tipo estricto para que solo acepte estos estados
  estado: 'Pendiente' | 'Aceptada' | 'Rechazada' | 'Cerrada';
}

/** Lo que se puede modificar de una solicitud (generalmente solo el estado) */
export type CambiosSolicitud = Partial<Pick<Solicitud, 'estado'>>;