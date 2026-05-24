function Acciones({
  setModalReiniciar,
  setModalCerrarCaja,
  eliminarUltimo,
}) {
  return (
    <div className="acciones">
      <button
        className="btn-secundario"
        onClick={() => setModalReiniciar(true)}>
        Reiniciar
      </button>

      <button
        className="btn-cerrarCaja"
        onClick={() => setModalCerrarCaja(true)}>
        Cerrar Caja
      </button>

      <button className="btn-secundario" onClick={eliminarUltimo}>
        Deshacer
      </button>
    </div>
  );
}

export default Acciones;