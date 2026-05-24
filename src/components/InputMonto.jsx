import { Banknote, ArrowRightLeft } from "lucide-react";

function InputMonto({
  montoInput,
  setMontoInput,
  guardarMonto,
  categoria,
  setCategoria,
  agregarItem,
  montoFijo,
  formatearNumero,
  isAgregando,
}) {
  return (
    <div className="input-group">
      <input
        type="text"
        inputMode="numeric"
        placeholder="Monto"
        value={montoInput}
        onChange={(e) => {
          const valor = e.target.value.replace(/\D/g, "");

          if (Number(valor) <= 1000000 || valor === "") {
            setMontoInput(valor);
          }
        }}
        onBlur={guardarMonto}
        onKeyDown={(e) => {
          if (e.key === "Enter") guardarMonto();
        }}
      />

      <div className="btn-categoria">
        <button
          className={categoria === "efectivo" ? "categoria-activa" : ""}
          onClick={() => setCategoria("efectivo")}>
          <Banknote size={18} />
        </button>

        <button
          className={categoria === "transferencia" ? "categoria-activa" : ""}
          onClick={() => setCategoria("transferencia")}>
          <ArrowRightLeft size={18} />
        </button>
      </div>

      <button
        className="btn-agregar"
        onClick={agregarItem}
        disabled={isAgregando}>
        + ${formatearNumero(montoFijo || 0)}
      </button>
    </div>
  );
}

export default InputMonto;
