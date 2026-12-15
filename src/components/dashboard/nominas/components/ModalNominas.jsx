"use client";

import { useDispatch, useSelector } from "react-redux";
import { ToastContainer, toast } from "react-toastify";

import BotonesModal from "@/components/botones/BotonesModal";
import DivScroll from "@/components/DivScroll";
import InputDescripcion from "@/components/inputs/InputDescripcion";
import InputNombre from "@/components/inputs/InputNombre";
import Input from "@/components/inputs/Input";
import LabelInput from "@/components/inputs/LabelInput";
import Modal from "@/components/modales/Modal";
import ModalDatos from "@/components/modales/ModalDatos";
import ModalDatosContenedor from "@/components/modales/ModalDatosContenedor";
import ModalPrincipal from "@/components/modales/ModalPrincipal";

import { abrirModal, cerrarModal } from "@/store/features/modal/slicesModal";
import { crearNomina } from "@/store/features/nominas/thunks/crearNomina";
import { actualizarNomina } from "@/store/features/nominas/thunks/actualizarNomina";

function CampoTexto({ id, nombre, value, setValue }) {
  return (
    <LabelInput htmlFor={id} nombre={nombre}>
      <Input
        type="text"
        id={id}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder={nombre}
        autoComplete="off"
      />
    </LabelInput>
  );
}

export default function ModalNominas({ acciones, datosNomina, validaciones }) {
  const dispatch = useDispatch();
  const mostrarCrear = useSelector((state) => state.modal.modales.crear);
  const mostrarEditar = useSelector((state) => state.modal.modales.editar);
  const mostrarConfirmar = useSelector(
    (state) => state.modal.modales.confirmar,
  );
  const mostrarConfirmarCambios = useSelector(
    (state) => state.modal.modales.confirmarCambios,
  );

  const {
    setNombre,
    setCodigo,
    setDescripcion,
    setTipo,
    setFrecuencia,
    setPartida,
    setFuente,
    setObservaciones,
  } = acciones;

  const {
    idNomina,
    nombre,
    codigo,
    descripcion,
    tipo,
    frecuencia,
    partida,
    fuente,
    observaciones,
  } = datosNomina;

  const camposCrearEditar = {
    nombre,
    codigo,
    descripcion,
    tipo,
    frecuencia,
    partida,
    fuente,
    observaciones,
  };

  const notify = (mensaje) => toast(mensaje);

  const handleCrearNomina = async () => {
    try {
      await dispatch(
        crearNomina({
          nuevaNomina: camposCrearEditar,
          notify,
          cerrarModal,
        }),
      ).unwrap();
    } catch (error) {
      console.log(error);
    }
  };

  const handleEditarNomina = async () => {
    try {
      await dispatch(
        actualizarNomina({
          updateNomina: {
            ...camposCrearEditar,
            id_nomina: idNomina,
          },
          notify,
          cerrarModal,
        }),
      ).unwrap();
    } catch (error) {
      console.log(error);
    }
  };

  const formulario = (
    <DivScroll>
      <InputNombre
        value={nombre}
        setValue={setNombre}
        validarNombre={validaciones.validarNombre}
        setValidarNombre={validaciones.setValidarNombre}
      />

      <CampoTexto
        id="codigoNomina"
        nombre="Código"
        value={codigo}
        setValue={setCodigo}
      />

      <InputDescripcion
        value={descripcion}
        setValue={setDescripcion}
        row={3}
        max={500}
        autoComplete="off"
      />

      <CampoTexto
        id="tipoNomina"
        nombre="Tipo"
        value={tipo}
        setValue={setTipo}
      />

      <CampoTexto
        id="frecuenciaNomina"
        nombre="Frecuencia"
        value={frecuencia}
        setValue={setFrecuencia}
      />
      <CampoTexto
        id="partidaNomina"
        nombre="Partida"
        value={partida}
        setValue={setPartida}
      />

      <CampoTexto
        id="fuenteNomina"
        nombre="Fuente"
        value={fuente}
        setValue={setFuente}
      />

      <InputDescripcion
        htmlFor="observacionesNomina"
        nombre="Observaciones"
        value={observaciones}
        setValue={setObservaciones}
        row={3}
        max={500}
        autoComplete="off"
      />
    </DivScroll>
  );

  return (
    <>
      <ToastContainer />

      <ModalPrincipal
        isVisible={mostrarCrear}
        onClose={() => dispatch(cerrarModal("crear"))}
        titulo="Crear nómina"
      >
        <ModalDatosContenedor>
          {formulario}
          <BotonesModal
            aceptar={() => {
              dispatch(cerrarModal("crear"));
              dispatch(abrirModal("confirmar"));
            }}
            cancelar={() => dispatch(cerrarModal("crear"))}
            indiceUno="crear"
            indiceDos="cancelar"
            nombreUno="Crear"
            nombreDos="Cancelar"
            campos={camposCrearEditar}
          />
        </ModalDatosContenedor>
      </ModalPrincipal>

      <Modal
        isVisible={mostrarConfirmar}
        onClose={() => dispatch(cerrarModal("confirmar"))}
        titulo="¿Crear esta nómina?"
      >
        <ModalDatosContenedor>
          <ModalDatos titulo="Nombre" descripcion={nombre} />
          <ModalDatos titulo="Código" descripcion={codigo} />
          <ModalDatos titulo="Descripción" descripcion={descripcion} />
          <ModalDatos titulo="Tipo" descripcion={tipo} />
          <ModalDatos titulo="Frecuencia" descripcion={frecuencia} />
          <ModalDatos titulo="Partida" descripcion={partida} />
          <ModalDatos titulo="Fuente" descripcion={fuente} />
          <ModalDatos titulo="Observaciones" descripcion={observaciones} />
        </ModalDatosContenedor>
        <BotonesModal
          aceptar={handleCrearNomina}
          cancelar={() => {
            dispatch(cerrarModal("confirmar"));
            dispatch(abrirModal("crear"));
          }}
          indiceUno="crear"
          indiceDos="cancelar"
          nombreUno="Aceptar"
          nombreDos="Cancelar"
          campos={camposCrearEditar}
        />
      </Modal>

      <Modal
        isVisible={mostrarEditar}
        onClose={() => dispatch(cerrarModal("editar"))}
        titulo="Actualizar nómina"
      >
        <ModalDatosContenedor>
          {formulario}
          <BotonesModal
            aceptar={() => {
              dispatch(cerrarModal("editar"));
              dispatch(abrirModal("confirmarCambios"));
            }}
            cancelar={() => dispatch(cerrarModal("editar"))}
            indiceUno="aceptar"
            indiceDos="cancelar"
            nombreUno="Guardar cambios"
            nombreDos="Cancelar"
            campos={camposCrearEditar}
          />
        </ModalDatosContenedor>
      </Modal>

      <Modal
        isVisible={mostrarConfirmarCambios}
        onClose={() => dispatch(cerrarModal("confirmarCambios"))}
        titulo="¿Actualizar esta nómina?"
      >
        <ModalDatosContenedor>
          <ModalDatos titulo="Nombre" descripcion={nombre} />
          <ModalDatos titulo="Código" descripcion={codigo} />
          <ModalDatos titulo="Descripción" descripcion={descripcion} />
          <ModalDatos titulo="Tipo" descripcion={tipo} />
          <ModalDatos titulo="Frecuencia" descripcion={frecuencia} />
          <ModalDatos titulo="Partida" descripcion={partida} />
          <ModalDatos titulo="Fuente" descripcion={fuente} />
          <ModalDatos titulo="Observaciones" descripcion={observaciones} />
        </ModalDatosContenedor>
        <BotonesModal
          aceptar={handleEditarNomina}
          cancelar={() => {
            dispatch(cerrarModal("confirmarCambios"));
            dispatch(abrirModal("editar"));
          }}
          indiceUno="crear"
          indiceDos="cancelar"
          nombreUno="Guardar cambios"
          nombreDos="Cancelar"
          campos={camposCrearEditar}
        />
      </Modal>
    </>
  );
}
