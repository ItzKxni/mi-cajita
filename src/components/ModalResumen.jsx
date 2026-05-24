function ModalResumen({
  modalResumen,
  setModalResumen,
  total,
  totalEfectivo,
  totalTransferencia,
  cantidadVentas,
  formatearNumero,
}) {
  if (!modalResumen) return null;

  return (
    <div
      className="modal-overlay"
      onClick={() => setModalResumen(false)}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Resumen de ventas</h2>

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

        <button
          style={{
            marginTop: "20px",
          }}
          onClick={() => setModalResumen(false)}>
          Cerrar
        </button>
      </div>
    </div>
  );
}

export default ModalResumen;