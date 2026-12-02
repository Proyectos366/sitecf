"use client";

import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { ToastContainer, toast } from "react-toastify";

import FormCrearUsuario from "@/components/formularios/FormCrearUsuario";
import Modal from "@/components/modales/Modal";
import ModalDatos from "@/components/modales/ModalDatos";
import ModalDatosContenedor from "@/components/modales/ModalDatosContenedor";
import ModalPrincipal from "@/components/modales/ModalPrincipal";
import SelectOpcion from "@/components/SelectOpcion";
import BotonesModal from "@/components/botones/BotonesModal";

import { cambiarSeleccionRol } from "@/components/dashboard/usuarios/funciones/cambiarSeleccionRol";
import { cambiarSeleccionDepartamento } from "@/utils/dashboard/cambiarSeleccionDepartamento";

import { fetchRoles } from "@/store/features/roles/thunks/todosRoles";
import { fetchTodasInstituciones } from "@/store/features/instituciones/thunks/todasInstituciones";

import { cambiarDepartamentoUsuario } from "@/store/features/usuarios/thunks/cambiarDepartamentoUsuario";
import { cambiarRolUsuario } from "@/store/features/usuarios/thunks/cambiarRolUsuario";
import { abrirModal, cerrarModal } from "@/store/features/modal/slicesModal";
import { asignarDepartamentoUsuario } from "@/store/features/usuarios/thunks/asignarDepartamentoUsuario";
import { fetchTodosDepartamentosInstitucion } from "@/store/features/departamentos/thunks/todosDepartamentosInstitucion";

import handleCrearUsuario from "../funciones/handleCrearUsuario";
import titulosPorAccion from "../constants/tituloPorAccion";
import { cambiarSeleccionInstitucion } from "../funciones/cambiarSeleccionInstitucion";

export default function ModalUsuarios({
  acciones,
  datosUsuario,
  validaciones,
}) {
  const dispatch = useDispatch();

  const mostrarConfirmar = useSelector(
    (state) => state.modal.modales.confirmar,
  );
  const mostrarEditar = useSelector((state) => state.modal.modales.editar);
  const mostrarCrear = useSelector((state) => state.modal.modales.crear);

  const notify = (msj) => toast(msj);

  const { usuarioActivo } = useSelector((state) => state.auth);
  const { roles } = useSelector((state) => state.roles);
  const { departamentos } = useSelector((state) => state.departamentos);
  const { instituciones } = useSelector((state) => state.instituciones);

  useEffect(() => {
    dispatch(fetchRoles());
    dispatch(fetchTodosDepartamentosInstitucion());
    if (usuarioActivo.id_rol === 1) {
      dispatch(fetchTodasInstituciones());
    }
  }, [dispatch]);

  const {
    accion,
    setNombreRol,
    setNombreDepartamento,
    setIdInstitucion,
    setIdDepartamento,
    setIdRol,
    setNombreInstitucion,
    setCedula,
    setNombre,
    setApellido,
    setCorreo,
    setClaveUno,
    setClaveDos,
    setMensaje,
    setAutorizar,
    setAccion,
  } = acciones;

  const {
    cedula,
    nombre,
    apellido,
    correo,
    nombreInstitucion,
    nombreDepartamento,
    claveUno,
    claveDos,
    mensaje,
    nombreRol,
    idRol,
    idUsuario,
    idDepartamento,
    idInstitucion,
    autorizar,
  } = datosUsuario;

  const actions = {
    notify: notify,
    cerrarModal: cerrarModal,
    setAccion: setAccion,
    dispatch: dispatch,
  };

  return (
    <>
      <ToastContainer />

      <Modal
        isVisible={mostrarConfirmar}
        onClose={() => {
          dispatch(cerrarModal("confirmar"));
        }}
        titulo={"¿Crear este usuario?"}
      >
        <ModalDatosContenedor>
          <ModalDatos titulo="Cedula" descripcion={cedula} />
          <ModalDatos titulo="Nombre" descripcion={nombre} />
          <ModalDatos titulo="Apellido" descripcion={apellido} />
          <ModalDatos titulo="Correo" descripcion={correo} />
          {usuarioActivo.id_rol === 1 && (
            <ModalDatos titulo="Institución" descripcion={nombreInstitucion} />
          )}
          <ModalDatos titulo="Departamento" descripcion={nombreDepartamento} />
          <ModalDatos titulo="Clave" descripcion={claveUno} indice={1} />
          <ModalDatos
            titulo="Clave confirmar"
            descripcion={claveDos}
            indice={1}
          />
        </ModalDatosContenedor>

        <BotonesModal
          aceptar={() => handleCrearUsuario(datosUsuario, actions)}
          cancelar={() => {
            dispatch(cerrarModal("confirmar"));
            dispatch(abrirModal("crear"));
          }}
          indiceUno="crear"
          indiceDos="cancelar"
          nombreUno="Aceptar"
          nombreDos="Cancelar"
          campos={{
            cedula,
            nombre,
            apellido,
            correo,
            nombreDepartamento,
            claveUno,
            claveDos,
          }}
        />
      </Modal>

      <Modal
        isVisible={mostrarEditar}
        onClose={() => {
          dispatch(cerrarModal("editar"));
          setAccion("");
        }}
        titulo={titulosPorAccion[accion] || "¿Actualizar este usuario?"}
      >
        <ModalDatosContenedor>
          {accion === "cambiarDepartamento" && (
            <ModalDatos
              titulo="Departamento"
              descripcion={nombreDepartamento}
            />
          )}

          <ModalDatos titulo="Usuario" descripcion={nombre} />

          {accion === "cambiarRol" && (
            <ModalDatos titulo="Rol" descripcion={nombreRol} />
          )}

          {accion === "cambiarRol" && (
            <SelectOpcion
              idOpcion={idRol}
              nombre={"Cambiar a"}
              handleChange={(e) => {
                cambiarSeleccionRol(e, setIdRol);
              }}
              opciones={roles}
              seleccione="Seleccione"
              setNombre={setNombreRol}
              indice={1}
            />
          )}

          {accion === "cambiarInstitucion" && (
            <SelectOpcion
              idOpcion={idInstitucion}
              nombre={"Cambiar a"}
              handleChange={(e) => {
                cambiarSeleccionInstitucion(e, setIdInstitucion);
              }}
              opciones={instituciones}
              seleccione="Seleccione"
              setNombre={setNombreInstitucion}
              indice={1}
            />
          )}

          {(accion === "cambiarDepartamento" ||
            accion === "asignarDepartamento") && (
            <SelectOpcion
              idOpcion={idDepartamento}
              nombre={
                accion === "asignarDepartamento" ? "Departamentos" : "Cambiar a"
              }
              handleChange={(e) => {
                cambiarSeleccionDepartamento(e, setIdDepartamento);
              }}
              opciones={departamentos}
              seleccione="Seleccione"
              setNombre={setNombreDepartamento}
              indice={1}
            />
          )}
        </ModalDatosContenedor>

        <BotonesModal
          aceptar={() => {
            if (accion === "cambiarDepartamento") {
              dispatch(
                cambiarDepartamentoUsuario({
                  idUsuario: idUsuario,
                  idDepartamento: idDepartamento,
                  cerrarModal: cerrarModal,
                  notify: notify,
                  setAccion: setAccion,
                }),
              );
            }

            if (accion === "asignarDepartamento") {
              dispatch(
                asignarDepartamentoUsuario({
                  idUsuario: idUsuario,
                  idDepartamento: idDepartamento,
                  cerrarModal: cerrarModal,
                  notify: notify,
                  setAccion: setAccion,
                }),
              );
            }

            if (accion === "cambiarRol") {
              dispatch(
                cambiarRolUsuario({
                  idRol: idRol,
                  idUsuario: idUsuario,
                  cerrarModal: cerrarModal,
                  notify: notify,
                  setAccion: setAccion,
                }),
              );
            }
          }}
          cancelar={() => {
            dispatch(cerrarModal("editar"));
            setAccion("");
          }}
          indiceUno="crear"
          indiceDos="cancelar"
          nombreUno="Aceptar"
          nombreDos="Cancelar"
          campos={{ nombre, nombreDepartamento }}
        />
      </Modal>

      <ModalPrincipal
        isVisible={mostrarCrear}
        onClose={() => {
          dispatch(cerrarModal("crear"));
          setAccion("");
        }}
        titulo={"¿Crear usuario?"}
      >
        <ModalDatosContenedor>
          <FormCrearUsuario
            acciones={acciones}
            datosUsuario={datosUsuario}
            validaciones={validaciones}
          />
        </ModalDatosContenedor>
      </ModalPrincipal>
    </>
  );
}

/**
 const handleCrearUsuario = async () => {
    try {
      const nuevoUsuario = {
        cedula: cedula,
        nombre: nombre,
        apellido: apellido,
        correo: correo,
        claveUno: claveUno,
        claveDos: claveDos,
        id_rol: idRol,
        autorizar: autorizar,
        institucion: [{ id: idInstitucion }],
        departamento: [{ id: idDepartamento }],
      };
      await dispatch(
        crearUsuario({
          nuevoUsuario: nuevoUsuario,
          notify: notify,
          cerrarModal: cerrarModal,
          setAccion: setAccion,
        }),
      ).unwrap();
    } catch (error) {
      console.log(error);
    }
  };
*/
