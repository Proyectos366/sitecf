"use client";

import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { abrirModal } from "@/store/features/modal/slicesModal";
import { fetchNominas } from "@/store/features/nominas/thunks/todasNominas";
import { filtrarOrdenar } from "@/utils/filtrarOrdenar";

const camposBusqueda = [
  "nombre",
  "codigo",
  "descripcion",
  "tipo",
  "frecuencia",
  "partida",
  "fuente",
  "observaciones",
];

export function useNominasLogic() {
  const dispatch = useDispatch();
  const { nominas, loading } = useSelector((state) => state.nominas);

  useEffect(() => {
    dispatch(fetchNominas());
  }, [dispatch]);

  const [nombreNomina, setNombreNomina] = useState("");
  const [codigoNomina, setCodigoNomina] = useState("");
  const [descripcionNomina, setDescripcionNomina] = useState("");
  const [tipoNomina, setTipoNomina] = useState("");
  const [frecuenciaNomina, setFrecuenciaNomina] = useState("");
  const [partidaNomina, setPartidaNomina] = useState("");
  const [fuenteNomina, setFuenteNomina] = useState("");
  const [observacionesNomina, setObservacionesNomina] = useState("");
  const [idNomina, setIdNomina] = useState("");

  const [expanded, setExpanded] = useState("");
  const [validarNombreNomina, setValidarNombreNomina] = useState(false);

  const [firstActivas, setFirstActivas] = useState(0);
  const [firstInactivas, setFirstInactivas] = useState(0);
  const [rows, setRows] = useState(25);

  const [busqueda, setBusqueda] = useState("");
  const [ordenCampo, setOrdenCampo] = useState("nombre");
  const [ordenDireccion, setOrdenDireccion] = useState("asc");

  const opcionesOrden = [
    { id: "nombre", nombre: "Nombre" },
    { id: "codigo", nombre: "Código" },
    { id: "tipo", nombre: "Tipo" },
    { id: "frecuencia", nombre: "Frecuencia" },
  ];

  const nominasActivas = useMemo(
    () => nominas.filter((nomina) => nomina.borrado === false),
    [nominas],
  );

  const nominasInactivas = useMemo(
    () => nominas.filter((nomina) => nomina.borrado === true),
    [nominas],
  );

  const nominasActivasFiltradasOrdenadas = useMemo(
    () =>
      filtrarOrdenar(
        nominasActivas,
        busqueda,
        ordenCampo,
        ordenDireccion,
        camposBusqueda,
      ),
    [nominasActivas, busqueda, ordenCampo, ordenDireccion],
  );

  const nominasInactivasFiltradasOrdenadas = useMemo(
    () =>
      filtrarOrdenar(
        nominasInactivas,
        busqueda,
        ordenCampo,
        ordenDireccion,
        camposBusqueda,
      ),
    [nominasInactivas, busqueda, ordenCampo, ordenDireccion],
  );

  const nominasActivasPaginadas = useMemo(
    () =>
      nominasActivasFiltradasOrdenadas.slice(firstActivas, firstActivas + rows),
    [nominasActivasFiltradasOrdenadas, firstActivas, rows],
  );

  const nominasInactivasPaginadas = useMemo(
    () =>
      nominasInactivasFiltradasOrdenadas.slice(
        firstInactivas,
        firstInactivas + rows,
      ),
    [nominasInactivasFiltradasOrdenadas, firstInactivas, rows],
  );

  const limpiarDatosNomina = () => {
    setIdNomina("");
    setNombreNomina("");
    setCodigoNomina("");
    setDescripcionNomina("");
    setTipoNomina("");
    setFrecuenciaNomina("");
    setPartidaNomina("");
    setFuenteNomina("");
    setObservacionesNomina("");
  };

  const abrirCrearNomina = () => {
    limpiarDatosNomina();
    dispatch(abrirModal("crear"));
  };

  const setBusquedaNominas = (valor) => {
    setBusqueda(valor);
    setFirstActivas(0);
    setFirstInactivas(0);
  };

  const setOrdenCampoNominas = (valor) => {
    setOrdenCampo(valor);
    setFirstActivas(0);
    setFirstInactivas(0);
  };

  const setOrdenDireccionNominas = (valor) => {
    setOrdenDireccion(valor);
    setFirstActivas(0);
    setFirstInactivas(0);
  };

  const editarNomina = (nomina) => {
    setIdNomina(nomina.id);
    setNombreNomina(nomina.nombre);
    setCodigoNomina(nomina.codigo || "");
    setDescripcionNomina(nomina.descripcion || "");
    setTipoNomina(nomina.tipo || "");
    setFrecuenciaNomina(nomina.frecuencia || "");
    setPartidaNomina(nomina.partida || "");
    setFuenteNomina(nomina.fuente || "");
    setObservacionesNomina(nomina.observaciones || "");
    dispatch(abrirModal("editar"));
  };

  const acciones = {
    setIdNomina,
    setNombre: setNombreNomina,
    setCodigo: setCodigoNomina,
    setDescripcion: setDescripcionNomina,
    setTipo: setTipoNomina,
    setFrecuencia: setFrecuenciaNomina,
    setPartida: setPartidaNomina,
    setFuente: setFuenteNomina,
    setObservaciones: setObservacionesNomina,
  };

  const datosNomina = {
    idNomina,
    nombre: nombreNomina,
    codigo: codigoNomina,
    descripcion: descripcionNomina,
    tipo: tipoNomina,
    frecuencia: frecuenciaNomina,
    partida: partidaNomina,
    fuente: fuenteNomina,
    observaciones: observacionesNomina,
  };

  const validaciones = {
    validarNombre: validarNombreNomina,
    setValidarNombre: setValidarNombreNomina,
  };

  return {
    dispatch,
    nominas,
    loading,
    expanded,
    setExpanded,
    firstActivas,
    setFirstActivas,
    firstInactivas,
    setFirstInactivas,
    rows,
    setRows,
    busqueda,
    setBusqueda: setBusquedaNominas,
    ordenCampo,
    setOrdenCampo: setOrdenCampoNominas,
    ordenDireccion,
    setOrdenDireccion: setOrdenDireccionNominas,
    opcionesOrden,
    nominasActivasFiltradasOrdenadas,
    nominasInactivasFiltradasOrdenadas,
    nominasActivasPaginadas,
    nominasInactivasPaginadas,
    acciones,
    datosNomina,
    validaciones,
    editarNomina,
    limpiarDatosNomina,
    abrirCrearNomina,
  };
}
