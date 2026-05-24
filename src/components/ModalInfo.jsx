function ModalInfo({
  modalInfo,
  itemActual,
  cerrarModalInfo,
  cerrandoModal,
  formatearNumero,
}) {
  if (!modalInfo || !itemActual) return null;

  return (
    <div
      className="modal-overlay modal-info-overlay"
      onClick={cerrarModalInfo}>
      <div
        className={`modal ${cerrandoModal ? "cerrando" : ""}`}
        onClick={(e) => e.stopPropagation()}>
        <h2>Información</h2>

        <p>
          <strong>Monto:</strong> ${formatearNumero(itemActual.monto)}
        </p>

        <p>
          <strong>Categoría:</strong>{" "}
          {itemActual.categoria === "efectivo"
            ? "Efectivo"
            : "Transferencia"}
        </p>

        <p>
          <strong>Hora:</strong> {itemActual.hora}
        </p>

        <p>
          <strong>Descripción:</strong>{" "}
          {itemActual.descripcion || "Sin descripción"}
        </p>

        <button onClick={cerrarModalInfo}>Cerrar</button>
      </div>
    </div>
  );
}

export default ModalInfo;