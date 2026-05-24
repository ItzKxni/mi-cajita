function ModalReiniciar({
  modalReiniciar,
  setModalReiniciar,
  confirmacionReinicio,
  setConfirmacionReinicio,
  cerrarModal,
  reiniciar,
  cerrandoModal,
}) {
  if (!modalReiniciar) return null;

  return (
    <div
      className="modal-overlay"
      onClick={() => {
        setModalReiniciar(false);
        setConfirmacionReinicio(false);
      }}>
      <div
        className={`modal ${cerrandoModal ? "cerrando" : ""}`}
        onClick={(e) => e.stopPropagation()}>
        <h2>Reiniciar caja</h2>

        <p>
          Esta acción eliminará TODOS los registros guardados de esta caja.
        </p>

        <label className="check-confirmacion">
          <input
            type="checkbox"
            checked={confirmacionReinicio}
            onChange={(e) => setConfirmacionReinicio(e.target.checked)}
          />

          Entiendo esto
        </label>

        <div className="modal-buttons">
          <button
            onClick={() => {
              setModalReiniciar(false);

              setConfirmacionReinicio(false);
            }}>
            Cancelar
          </button>

          <button
            className={!confirmacionReinicio ? "disabled-btn" : ""}
            disabled={!confirmacionReinicio}
            onClick={() => {
              reiniciar();

              setModalReiniciar(false);

              setConfirmacionReinicio(false);
            }}>
            Aceptar
          </button>
        </div>
      </div>
    </div>
  );
}

export default ModalReiniciar;