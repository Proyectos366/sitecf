import { crearUsuario } from "@/store/features/usuarios/thunks/crearUsuario";

const handleCrearUsuario = async (datos, acciones) => {
  try {
    const nuevoUsuario = {
      cedula: datos.cedula,
      nombre: datos.nombre,
      nombre_dos: datos.nombreDos,
      apellido: datos.apellido,
      apellido_dos: datos.apellidoDos,
      sector: datos.sector,
      direccion: datos.direccion,
      telefono: datos.telefono,
      genero: datos.genero,
      f_n: datos.fechaN,
      f_ingreso: datos.fechaI,
      profesion: datos.profesion,
      resolucion: datos.resolucion,
      correo: datos.correo,
      claveUno: datos.claveUno,
      claveDos: datos.claveDos,
      id_rol: datos.idRol,
      autorizar: datos.autorizar,
      institucion: [{ id: datos.idInstitucion }],
      departamento: [{ id: datos.idDepartamento }],
    };

   

    await acciones.dispatch(
      crearUsuario({
        nuevoUsuario: nuevoUsuario,
        notify: acciones.notify,
        cerrarModal: acciones.cerrarModal,
        setAccion: acciones.setAccion,
      }),
    ).unwrap();
  } catch (error) {
    console.log(error);
  }
};

export default handleCrearUsuario;
