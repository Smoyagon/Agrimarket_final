interface Props {
  productoNombre: string;
  cantidad: number;
  unidad: string;
  productor: string;
  alVerSolicitudes: () => void;
  alSeguirComprando: () => void;
}

export const SolicitudEnviada = ({ productoNombre, cantidad, unidad, productor, alVerSolicitudes, alSeguirComprando }: Props) => {
  return (
    <div className="solicitud-exito">
      <div className="exito-icono">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12.5l4.5 4.5L19 7" /></svg>
      </div>
      <h1>¡Solicitud enviada!</h1>
      <p className="exito-subtitulo">Tu solicitud fue enviada al productor. Recibirás una respuesta pronto.</p>

      <div className="resumen-solicitud">
        <div className="resumen-fila"><strong>Producto</strong><span>{productoNombre}</span></div>
        <div className="resumen-fila"><strong>Cantidad</strong><span>{cantidad} {unidad}</span></div>
        <div className="resumen-fila"><strong>Productor</strong><span>{productor}</span></div>
        <div className="resumen-fila"><strong>Estado</strong><span className="solicitud-estado estado-pendiente">Pendiente</span></div>
      </div>

      <div className="exito-acciones">
        <button className="btn btn-primario" onClick={alVerSolicitudes}>Ver mis solicitudes</button>
        <button className="btn btn-secundario" onClick={alSeguirComprando}>Seguir comprando</button>
      </div>
    </div>
  );
};