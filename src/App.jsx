import { useState, useEffect } from "react";

import Lista from "./components/Lista";
import InputMonto from "./components/InputMonto.jsx";
import Acciones from "./components/Acciones.jsx";
import ModalEditar from "./components/ModalEditar.jsx";
import ModalInfo from "./components/ModalInfo.jsx";
import ModalResumen from "./components/ModalResumen.jsx";
import ModalCerrarCaja from "./components/ModalCerrarCaja.jsx";
import ModalHistorial from "./components/ModalHistorial.jsx";
import ModalCajaSeleccionada from "./components/ModalCajaSeleccionada.jsx";
import ModalReiniciar from "./components/ModalReiniciar";

function App() {
  const [montoInput, setMontoInput] = useState("");
  const [montoFijo, setMontoFijo] = useState(0);
  const [items, setItems] = useState([]);
  const [menuAbierto, setMenuAbierto] = useState(null);

  const [modalEditar, setModalEditar] = useState(false);
  const [modalInfo, setModalInfo] = useState(false);
  const [modalResumen, setModalResumen] = useState(false);
  const [modalCerrarCaja, setModalCerrarCaja] = useState(false);
  const [modalHistorial, setModalHistorial] = useState(false);
  const [modalReiniciar, setModalReiniciar] = useState(false);

  const [itemActual, setItemActual] = useState(null);

  const [nuevoMonto, setNuevoMonto] = useState("");
  const [nuevaDescripcion, setNuevaDescripcion] = useState("");
  const [nuevaCategoria, setNuevaCategoria] = useState("efectivo");

  const [cerrandoModal, setCerrandoModal] = useState(false);

  const [confirmacionReinicio, setConfirmacionReinicio] = useState(false);

  const [categoria, setCategoria] = useState("efectivo");
  const [isAgregando, setIsAgregando] = useState(false);

  const [historial, setHistorial] = useState([]);
  const [cajaSeleccionada, setCajaSeleccionada] = useState(null);

  const [datosCargados, setDatosCargados] = useState(false);

  // 🧠 FUNCION MÁGICA (ESTO REEMPLAZA TODO EL pushState)
  const openModal = (setter) => {
    window.history.pushState({ modal: true }, "");
    setter(true);
  };

  // 📥 CARGAR DATOS
  useEffect(() => {
    const dataCaja = localStorage.getItem("caja");
    const dataHistorial = localStorage.getItem("historialCajas");

    if (dataCaja) {
      const parsedCaja = JSON.parse(dataCaja);
      if (parsedCaja.length > 0) setItems(parsedCaja);
    }

    if (dataHistorial) {
      setHistorial(JSON.parse(dataHistorial));
    }

    setDatosCargados(true);
  }, []);

  // 💾 GUARDAR
  useEffect(() => {
    if (!datosCargados) return;
    localStorage.setItem("caja", JSON.stringify(items));
  }, [items, datosCargados]);

  useEffect(() => {
    if (!datosCargados) return;
    localStorage.setItem("historialCajas", JSON.stringify(historial));
  }, [historial, datosCargados]);

  // 📱 BOTÓN ATRÁS (ÚNICO CONTROL)
  useEffect(() => {
    const handleBackButton = () => {
      if (modalEditar) return cerrarModalEditar();
      if (modalInfo) return cerrarModalInfo();
      if (modalResumen) return setModalResumen(false);
      if (modalCerrarCaja) return setModalCerrarCaja(false);
      if (modalHistorial) return setModalHistorial(false);
      if (cajaSeleccionada) return setCajaSeleccionada(null);
      if (modalReiniciar) {
        setModalReiniciar(false);
        setConfirmacionReinicio(false);
      }
    };

    window.addEventListener("popstate", handleBackButton);

    return () => window.removeEventListener("popstate", handleBackButton);
  }, [
    modalEditar,
    modalInfo,
    modalResumen,
    modalCerrarCaja,
    modalHistorial,
    cajaSeleccionada,
    modalReiniciar,
  ]);

  // 🔢 FORMATEO
  const formatearNumero = (numero) =>
    Number(numero).toLocaleString("es-AR");

  // ➕ ITEMS
  const guardarMonto = () => {
    if (!montoInput) return;
    setMontoFijo(Number(montoInput));
  };

  const agregarItem = () => {
    if (!montoFijo || isAgregando) return;

    setIsAgregando(true);
    setTimeout(() => {
      const nuevo = {
        id: Date.now(),
        monto: montoFijo,
        categoria,
        descripcion: "",
        hora: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setItems((prev) => [...prev, nuevo]);
      setIsAgregando(false);
    }, 300);
  };

  const eliminarUltimo = () => {
    setItems((prev) => prev.slice(0, -1));
  };

  const reiniciar = () => {
    setItems([]);
    localStorage.removeItem("caja");
  };

  // 🧾 CERRAR CAJA
  const cerrarCaja = () => {
    const nuevaCaja = {
      id: Date.now(),
      fecha: new Date().toLocaleDateString("es-AR", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      hora: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      total,
      efectivo: totalEfectivo,
      transferencia: totalTransferencia,
      ventas: cantidadVentas,
      registros: [...items],
    };

    setHistorial((prev) => [nuevaCaja, ...prev]);
    setItems([]);
    setModalCerrarCaja(false);
  };

  const eliminarItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const abrirEditar = (item) => {
    setItemActual(item);
    setNuevoMonto(item.monto.toString());
    setNuevaDescripcion(item.descripcion || "");
    setNuevaCategoria(item.categoria || "efectivo");
    openModal(setModalEditar);
  };

  const guardarEdicion = () => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === itemActual.id
          ? {
              ...item,
              monto: Number(nuevoMonto),
              descripcion: nuevaDescripcion,
              categoria: nuevaCategoria,
            }
          : item
      )
    );

    cerrarModalEditar();
  };

  const abrirInfo = (item) => {
    setItemActual(item);
    openModal(setModalInfo);
  };

  const cerrarModalEditar = () => {
    setCerrandoModal(true);
    setTimeout(() => {
      setModalEditar(false);
      setCerrandoModal(false);
    }, 300);
  };

  const cerrarModalInfo = () => {
    setCerrandoModal(true);
    setTimeout(() => {
      setModalInfo(false);
      setCerrandoModal(false);
    }, 300);
  };

  // 💰 TOTALES
  const total = items.reduce((acc, item) => acc + item.monto, 0);

  const totalEfectivo = items
    .filter((i) => i.categoria === "efectivo")
    .reduce((acc, i) => acc + i.monto, 0);

  const totalTransferencia = items
    .filter((i) => i.categoria === "transferencia")
    .reduce((acc, i) => acc + i.monto, 0);

  const cantidadVentas = items.length;

  return (
    <div className="container">
      <div className="fecha">
        {new Date().toLocaleDateString("es-AR", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </div>

      {/* HISTORIAL */}
      <button
        className="btn-historial"
        onClick={() => openModal(setModalHistorial)}
      >
        Historial
      </button>

      <Lista
        items={items}
        formatearNumero={formatearNumero}
        menuAbierto={menuAbierto}
        setMenuAbierto={setMenuAbierto}
        abrirEditar={abrirEditar}
        abrirInfo={abrirInfo}
        eliminarItem={eliminarItem}
      />

      <div className="cajaTotal" onClick={() => openModal(setModalResumen)}>
        <span>Total:</span>
        <h2>${formatearNumero(total)}</h2>
      </div>

      <InputMonto
        montoInput={montoInput}
        setMontoInput={setMontoInput}
        guardarMonto={guardarMonto}
        categoria={categoria}
        setCategoria={setCategoria}
        agregarItem={agregarItem}
        montoFijo={montoFijo}
        formatearNumero={formatearNumero}
        isAgregando={isAgregando}
      />

      <Acciones
        setModalReiniciar={setModalReiniciar}
        setModalCerrarCaja={setModalCerrarCaja}
        eliminarUltimo={eliminarUltimo}
      />

      <ModalEditar
        modalEditar={modalEditar}
        cerrarModalEditar={cerrarModalEditar}
        cerrandoModal={cerrandoModal}
        nuevoMonto={nuevoMonto}
        setNuevoMonto={setNuevoMonto}
        nuevaCategoria={nuevaCategoria}
        setNuevaCategoria={setNuevaCategoria}
        nuevaDescripcion={nuevaDescripcion}
        setNuevaDescripcion={setNuevaDescripcion}
        guardarEdicion={guardarEdicion}
      />

      <ModalInfo
        modalInfo={modalInfo}
        itemActual={itemActual}
        cerrarModalInfo={cerrarModalInfo}
        cerrandoModal={cerrandoModal}
        formatearNumero={formatearNumero}
      />

      <ModalResumen
        modalResumen={modalResumen}
        setModalResumen={setModalResumen}
        total={total}
        totalEfectivo={totalEfectivo}
        totalTransferencia={totalTransferencia}
        cantidadVentas={cantidadVentas}
        formatearNumero={formatearNumero}
      />

      <ModalCerrarCaja
        modalCerrarCaja={modalCerrarCaja}
        setModalCerrarCaja={setModalCerrarCaja}
        total={total}
        totalEfectivo={totalEfectivo}
        totalTransferencia={totalTransferencia}
        cantidadVentas={cantidadVentas}
        formatearNumero={formatearNumero}
        cerrarCaja={cerrarCaja}
      />

      <ModalHistorial
        modalHistorial={modalHistorial}
        setModalHistorial={setModalHistorial}
        historial={historial}
        setHistorial={setHistorial}
        setCajaSeleccionada={setCajaSeleccionada}
        formatearNumero={formatearNumero}
      />

      <ModalCajaSeleccionada
        cajaSeleccionada={cajaSeleccionada}
        setCajaSeleccionada={setCajaSeleccionada}
        abrirInfo={abrirInfo}
        formatearNumero={formatearNumero}
      />

      <ModalReiniciar
        modalReiniciar={modalReiniciar}
        setModalReiniciar={setModalReiniciar}
        confirmacionReinicio={confirmacionReinicio}
        setConfirmacionReinicio={setConfirmacionReinicio}
        reiniciar={reiniciar}
        cerrandoModal={cerrandoModal}
      />
    </div>
  );
}

export default App;