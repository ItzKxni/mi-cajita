import { useEffect } from "react";
import { Banknote, ArrowRightLeft } from "lucide-react";

function Lista({
  items,
  formatearNumero,
  menuAbierto,
  setMenuAbierto,
  abrirEditar,
  abrirInfo,
  eliminarItem,
}) {
  useEffect(() => {
    if (menuAbierto === null) return;

    const manejarClickAfuera = (evento) => {
      if (!evento.target.closest(".menu-container")) {
        setMenuAbierto(null);
      }
    };

    document.addEventListener("click", manejarClickAfuera);

    return () => {
      document.removeEventListener("click", manejarClickAfuera);
    };
  }, [menuAbierto, setMenuAbierto]);

  return (
    <ul className="lista">
      {[...items].reverse().map((item) => (
        <li key={item.id}>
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

          <div className="menu-container">
            <button
              className="menu-btn"
              onClick={() =>
                setMenuAbierto(menuAbierto === item.id ? null : item.id)
              }>
              ⋮
            </button>

            {menuAbierto === item.id && (
              <div className="menu">
                <button
                  onClick={() => {
                    abrirEditar(item);
                    setMenuAbierto(null);
                  }}>
                  Editar
                </button>

                <button
                  onClick={() => {
                    abrirInfo(item);
                    setMenuAbierto(null);
                  }}>
                  Información
                </button>

                <button
                  onClick={() => {
                    eliminarItem(item.id);
                    setMenuAbierto(null);
                  }}>
                  Eliminar
                </button>
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default Lista;
