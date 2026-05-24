function ModalEditar({
  modalEditar,
  cerrarModalEditar,
  cerrandoModal,
  nuevoMonto,
  setNuevoMonto,
  nuevaCategoria,
  setNuevaCategoria,
  nuevaDescripcion,
  setNuevaDescripcion,
  guardarEdicion,
}) {
  if (!modalEditar) return null;

  return (
    <div className="modal-overlay" onClick={cerrarModalEditar}>
      <div
        className={`modal ${cerrandoModal ? "cerrando" : ""}`}
        onClick={(e) => e.stopPropagation()}>
        <h2>Editar venta</h2>

        <input
          type="text"
          inputMode="numeric"
          placeholder="Monto"
          value={nuevoMonto}
          onChange={(e) => {
            const valor = e.target.value.replace(/\D/g, "");

            if (Number(valor) <= 1000000 || valor === "") {
              setNuevoMonto(valor);
            }
          }}
        />

        <div className="btn-categoria modal-categoria">
          <button
            className={
              nuevaCategoria === "efectivo" ? "categoria-activa" : ""
            }
            onClick={() => setNuevaCategoria("efectivo")}>
            Efectivo
          </button>

          <button
            className={
              nuevaCategoria === "transferencia" ? "categoria-activa" : ""
            }
            onClick={() => setNuevaCategoria("transferencia")}>
            Transferencia
          </button>
        </div>

        <textarea
          placeholder="Descripción"
          value={nuevaDescripcion}
          maxLength={60}
          onChange={(e) => setNuevaDescripcion(e.target.value)}
        />

        <span className="contador">
          {nuevaDescripcion.length}/60
        </span>

        <div className="modal-buttons">
          <button onClick={cerrarModalEditar}>Cancelar</button>

          <button onClick={guardarEdicion}>Guardar</button>
        </div>
      </div>
    </div>
  );
}

export default ModalEditar;