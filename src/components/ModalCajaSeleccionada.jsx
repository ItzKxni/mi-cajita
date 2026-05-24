import { Banknote, ArrowRightLeft } from "lucide-react";

function ModalCajaSeleccionada({
  cajaSeleccionada,
  setCajaSeleccionada,
  abrirInfo,
  formatearNumero,
}) {
  if (!cajaSeleccionada) return null;

  return (
    <div className="modal-overlay" onClick={() => setCajaSeleccionada(null)}>
      <div
        className="modal historial-detalle"
        onClick={(e) => e.stopPropagation()}>
        <h2>Caja cerrada</h2>

        <p>
          <strong>Fecha:</strong> {cajaSeleccionada.fecha}
        </p>

        <p>
          <strong>Hora:</strong> {cajaSeleccionada.hora}
        </p>

        <div className="resumen-item">
          <span>Total</span>

          <strong>${formatearNumero(cajaSeleccionada.total)}</strong>
        </div>

        <div className="resumen-item">
          <span>Efectivo</span>

          <strong>${formatearNumero(cajaSeleccionada.efectivo)}</strong>
        </div>

        <div className="resumen-item">
          <span>Transferencia</span>

          <strong>${formatearNumero(cajaSeleccionada.transferencia)}</strong>
        </div>

        <div className="resumen-item">
          <span>Ventas</span>

          <strong>{cajaSeleccionada.ventas}</strong>
        </div>

        <h3
          style={{
            marginTop: "20px",
          }}>
          Registros
        </h3>

        <ul className="lista">
          {[...cajaSeleccionada.registros].reverse().map((item) => (
            <li
              key={item.id}
              onClick={() => abrirInfo(item)}
              style={{
                cursor: "pointer",
              }}>
              <div className="info-item">
                <div className="monto-container">
                  <span className="categoria-item">
                    {item.categoria === "efectivo" ? (
                      <Banknote size={14} />
                    ) : (
                      <ArrowRightLeft size={14} />
                    )}
                  </span>

                  <span>${formatearNumero(item.monto)}</span>
                </div>

                <span>{item.hora}</span>
              </div>
            </li>
          ))}
        </ul>

        <button
          style={{
            marginTop: "20px",
          }}
          onClick={() => setCajaSeleccionada(null)}>
          Cerrar
        </button>
      </div>
    </div>
  );
}

export default ModalCajaSeleccionada;
