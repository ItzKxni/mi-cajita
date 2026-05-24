function ModalCerrarCaja({
  modalCerrarCaja,
  setModalCerrarCaja,
  total,
  totalEfectivo,
  totalTransferencia,
  cantidadVentas,
  formatearNumero,
  cerrarCaja,
}) {
  if (!modalCerrarCaja) return null;

  return (
    <div className="modal-overlay" onClick={() => setModalCerrarCaja(false)}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Cerrar caja</h2>

        <p>Se cerrará la caja actual y se guardará en el historial.</p>

        <div className="resumen-item">
          <span>Total general</span>

          <strong>${formatearNumero(total)}</strong>
        </div>

        <div className="resumen-item">
          <span>Efectivo</span>

          <strong>${formatearNumero(totalEfectivo)}</strong>
        </div>

        <div className="resumen-item">
          <span>Transferencia</span>

          <strong>${formatearNumero(totalTransferencia)}</strong>
        </div>

        <div className="resumen-item">
          <span>Ventas</span>

          <strong>{cantidadVentas}</strong>
        </div>

        <div className="modal-buttons">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setModalCerrarCaja(false);
            }}>
            Cancelar
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              cerrarCaja();
            }}>
            Aceptar
          </button>
        </div>
      </div>
    </div>
  );
}

export default ModalCerrarCaja;
