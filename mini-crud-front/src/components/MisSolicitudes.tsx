import type { Solicitud } from '../types/modelos';

interface Props {
  solicitudes: Solicitud[];
}

export const MisSolicitudes = ({ solicitudes }: Props) => {
  return (
    <div className="mis-solicitudes">
      <h1>Mis solicitudes</h1>
      <div className="solicitudes-lista">
        {solicitudes.map((sol) => (
          <article className="solicitud-card" key={sol.id}>
            <div className="solicitud-resumen">
              <img className="solicitud-foto" src={sol.imagen} alt={sol.producto} />
              <div className="solicitud-datos">
                <h3>{sol.producto}</h3>
                <p className="solicitud-fecha">📅 {sol.fecha}</p>
              </div>
              <div className="solicitud-lateral">
                <span className={`solicitud-estado estado-${sol.estado.toLowerCase()}`}>
                  {sol.estado}
                </span>
                <button>Ver detalles</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};