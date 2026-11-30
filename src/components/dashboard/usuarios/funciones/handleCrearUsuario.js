import { crearUsuario } from "@/store/features/usuarios/thunks/crearUsuario";

const handleCrearUsuario = async (datos, acciones) => {
  try {
    const nuevoUsuario = {
      cedula: datos.cedula,
      nombre: datos.nombre,
      apellido: datos.apellido,
      correo: datos.correo,
      claveUno: datos.claveUno,
      claveDos: datos.claveDos,
      id_rol: datos.idRol,
      autorizar: datos.autorizar,
      institucion: [{ id: datos.idInstitucion }],
      departamento: [{ id: datos.idDepartamento }],
    };


    console.log(nuevoUsuario);
    


    // await dispatch(
    //   crearUsuario({
    //     nuevoUsuario: nuevoUsuario,
    //     notify: acciones.notify,
    //     cerrarModal: acciones.cerrarModal,
    //     setAccion: acciones.setAccion,
    //   }),
    // ).unwrap();
  } catch (error) {
    console.log(error);
  }
};

export default handleCrearUsuario;
