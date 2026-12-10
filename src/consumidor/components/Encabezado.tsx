interface Props {
  alNavegar: (pantalla: 'inicio' | 'catalogo' | 'solicitudes' | 'perfil') => void;
}

export function Encabezado({ alNavegar }: Props) {
  return (
    <header className="nav">
      <div className="brand" onClick={() => alNavegar('inicio')} style={{ cursor: 'pointer' }}>
        <span style={{ color: 'var(--verde)', fontSize: '24px' }}>🌱</span> AgriMarket
      </div>
      <ul>
        <li><a href="#" onClick={(e) => { e.preventDefault(); alNavegar('inicio'); }}>Inicio</a></li>
        <li><a href="#" onClick={(e) => { e.preventDefault(); alNavegar('catalogo'); }}>Catálogo</a></li>
        <li><a href="#" onClick={(e) => { e.preventDefault(); alNavegar('solicitudes'); }}>Mis solicitudes</a></li>
        <li><a href="#" onClick={(e) => { e.preventDefault(); alNavegar('perfil'); }}>Perfil</a></li>
      </ul>
    </header>
  );
}