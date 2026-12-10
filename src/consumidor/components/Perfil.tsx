export const Perfil = () => {
  return (
    <div className="perfil-pagina">
      <h1>Mi perfil</h1>
      <div className="perfil-card">
        <div className="perfil-foto-contenedor">
          <img className="perfil-foto" src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop" alt="Perfil" />
          <span className="perfil-cambiar-foto">📷 Cambiar foto</span>
        </div>
        
        <form className="perfil-formulario">
          <div className="perfil-campo">
            <label>Nombre completo</label>
            <input type="text" defaultValue="Juan Rodríguez" />
          </div>
          <div className="perfil-campo">
            <label>Correo electrónico</label>
            <input type="email" defaultValue="juan@email.com" />
          </div>
          <div className="perfil-campo">
            <label>Teléfono</label>
            <input type="tel" defaultValue="+57 300 123 4567" />
          </div>
          <div className="perfil-campo">
            <label>Ubicación</label>
            <input type="text" defaultValue="Colombia" />
          </div>
          <div className="perfil-tipo">
            <p>Tipo de usuario</p>
            <div className="perfil-opciones">
              <label className="perfil-opcion">
                <input type="radio" name="tipo" defaultChecked /> Quiero comprar
              </label>
              <label className="perfil-opcion">
                <input type="radio" name="tipo" /> Quiero vender
              </label>
            </div>
          </div>
          <div className="perfil-acciones">
            <button type="button" className="btn btn-secundario">Cancelar</button>
            <button type="button" className="btn btn-primario">Guardar</button>
          </div>
        </form>
      </div>
    </div>
  );
};