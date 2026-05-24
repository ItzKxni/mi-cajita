import { useState } from "react";
import { Banknote, ArrowRightLeft } from "lucide-react";


function ModalHistorial({
  modalHistorial,
  setModalHistorial,
  historial,
  setCajaSeleccionada,
  setHistorial,
  formatearNumero,
}) {
  if (!modalHistorial) return null;

  const [menuOpenId, setMenuOpenId] = useState(null);
  const [confirmEliminarId, setConfirmEliminarId] = useState(null);
  const [confirmacionEliminar, setConfirmacionEliminar] = useState(false);

  return (
    <div className="modal-overlay" onClick={() => setModalHistorial(false)}>
      <div
        className="modal historial-modal"
        onClick={(e) => e.stopPropagation()}>
        <h2>Historial</h2>

        {historial.length === 0 ? (
          <p>No hay cajas guardadas.</p>
        ) : (
          <div className="historial-lista">
            {historial.map((caja) => (
              <div
                key={caja.id}
                className="historial-card"
                onClick={() => setCajaSeleccionada(caja)}>
                <div className="historial-header">
                  <div className="historial-total">
                    ${formatearNumero(caja.total)}
                  </div>

                  <div className="historial-fecha">{caja.fecha}</div>

                  <div className="historial-menu">
                    <button
                      className="menu-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setMenuOpenId(menuOpenId === caja.id ? null : caja.id);
                      }}>
                      ⋮
                    </button>

                    {menuOpenId === caja.id && (
                      <div
                        className="menu"
                        onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => {
                            setConfirmEliminarId(caja.id);
                            setConfirmacionEliminar(false);
                            setMenuOpenId(null);
                          }}>
                          Eliminar
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                <div className="historial-info">
                  <span className="historial-tipo">
                    <Banknote size={14} />${formatearNumero(caja.efectivo)}
                  </span>

                  <span className="historial-tipo">
                    <ArrowRightLeft size={14} />$
                    {formatearNumero(caja.transferencia)}
                  </span>

                  <span>{caja.ventas} ventas</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {confirmEliminarId && (
          <div
            className="modal-overlay"
            onClick={() => {
              setConfirmEliminarId(null);
              setConfirmacionEliminar(false);
            }}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <h2>Eliminar caja</h2>

              <p>Esta acción eliminará esta caja cerrada del historial.</p>

              <label className="check-confirmacion">
                <input
                  type="checkbox"
                  checked={confirmacionEliminar}
                  onChange={(e) => setConfirmacionEliminar(e.target.checked)}
                />
                Entiendo esto
              </label>

              <div className="modal-buttons">
                <button
                  onClick={() => {
                    setConfirmEliminarId(null);
                    setConfirmacionEliminar(false);
                  }}>
                  Cancelar
                </button>

                <button
                  className={!confirmacionEliminar ? "disabled-btn" : ""}
                  disabled={!confirmacionEliminar}
                  onClick={() => {
                    if (typeof setHistorial === "function") {
                      setHistorial((prev) =>
                        prev.filter((h) => h.id !== confirmEliminarId),
                      );
                    }

                    setConfirmEliminarId(null);
                    setConfirmacionEliminar(false);

                    if (typeof setCajaSeleccionada === "function") {
                      setCajaSeleccionada(null);
                    }
                  }}>
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        )}

        <button
          style={{
            marginTop: "20px",
          }}
          onClick={() => setModalHistorial(false)}>
          Cerrar
        </button>
      </div>
    </div>
  );
}

export default ModalHistorial;