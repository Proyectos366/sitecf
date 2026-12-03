import ValidarCampos from "@/services/ValidarCampos";
import retornarRespuestaFunciones from "@/utils/respuestasValidaciones";

/**
   Valida todos los campos necesarios para registrar un nuevo usuario. Aplica validaciones
   individuales para cada campo y retorna una respuesta consolidada.
   @function validarCamposRegistro
   @param {string|number} cedula - Cédula del usuario.
   @param {string} nombre - Nombre del usuario.
   @param {string} apellido - Apellido del usuario.
   @param {string} correo - Correo electrónico del usuario.
   @param {string} claveUno - Contraseña principal.
   @param {string} claveDos - Confirmación de la contraseña.
   @param {string|number} id_rol - ID del rol asignado al usuario.
   @param {string|number} autorizar - Valor que indica si el usuario está autorizado.
   @returns {Object} Objeto con estado, mensaje y datos validados o error.
  */
export default function validarCamposCrearUsuario(datos) {
  try {
    const {
      cedula,
      nombre,
      nombre_dos,
      apellido,
      apellido_dos,
      sector,
      direccion,
      telefono,
      genero,
      f_n,
      f_ingreso,
      profesion,
      resolucion,
      correo,
      claveUno,
      claveDos,
      id_rol,
      autorizar,
    } = datos;

    // 1. Validaciones individuales
    const validarCedula = ValidarCampos.validarCampoCedula(cedula);
    const validarNombre = ValidarCampos.validarCampoNombre(nombre);
    const validarNombreDos = ValidarCampos.validarCampoNombreApellidoDos(
      nombre_dos,
      "nombre",
    );
    const validarApellido = ValidarCampos.validarCampoNombre(apellido);
    const validarApellidoDos = ValidarCampos.validarCampoNombreApellidoDos(
      apellido_dos,
      "apellido",
    );
    const validarSector = ValidarCampos.validarCampoTexto(sector, "sector");
    const validarDireccion = ValidarCampos.validarCampoTexto(
      direccion,
      "direccion",
    );
    const validarTelefono = ValidarCampos.validarCampoTelefono(telefono);

    const validarGenero = ValidarCampos.validarCampoGenero(genero);
    const validarFechaN = ValidarCampos.validarCampoFechaIsoFlexible(
      f_n,
      "fecha de nacimiento",
    );
    const validarFechaI = ValidarCampos.validarCampoFechaIsoFlexible(
      f_ingreso,
      "fecha de ingreso",
    );
    const validarProfesion = ValidarCampos.validarCampoTexto(
      profesion,
      "profesion",
    );
    const validarResolucion = ValidarCampos.validarCampoTexto(
      resolucion,
      "resolucion",
    );
    const validarCorreo = ValidarCampos.validarCampoCorreo(correo);

    const validarClave = ValidarCampos.validarCampoClave(claveUno, claveDos);
    const validarIdRol = ValidarCampos.validarCampoId(id_rol);
    const validarAutorizar = ValidarCampos.validarCampoNumeroPasarBoolean(
      autorizar,
      "autorizar",
    );

    // 2. Retorna el primer error encontrado
    if (validarCedula.status === "error") return validarCedula;
    if (validarNombre.status === "error") return validarNombre;
    if (validarNombreDos.status === "error") return validarNombreDos;
    if (validarApellido.status === "error") return validarApellido;
    if (validarApellidoDos.status === "error") return validarApellidoDos;
    if (validarSector.status === "error") return validarSector;
    if (validarDireccion.status === "error") return validarDireccion;
    if (validarTelefono.status === "error") return validarTelefono;
    if (validarGenero.status === "error") return validarGenero;
    if (validarFechaN.status === "error") return validarFechaN;
    if (validarFechaI.status === "error") return validarFechaI;
    if (validarProfesion.status === "error") return validarProfesion;
    if (validarResolucion.status === "error") return validarResolucion;
    if (validarCorreo.status === "error") return validarCorreo;
    if (validarClave.status === "error") return validarClave;
    if (validarIdRol.status === "error") return validarIdRol;
    if (validarAutorizar.status === "error") return validarAutorizar;

    // 3. Retorna respuesta exitosa con todos los datos validados
    return retornarRespuestaFunciones("ok", "Campos validados", {
      cedula: validarCedula.cedula,
      nombre: validarNombre.nombre,
      nombre_dos: validarNombreDos.nombre_dos,
      apellido: validarApellido.nombre,
      apellido_dos: validarApellidoDos.apellido_dos,
      sector: validarSector.texto,
      direccion: validarDireccion.texto,
      telefono: validarTelefono.telefono,
      genero: validarGenero.genero,
      f_n: validarFechaN.fecha,
      f_ingreso: validarFechaI.fecha,
      profesion: validarProfesion.texto,
      resolucion: validarResolucion.texto,
      correo: validarCorreo.correo,
      claveUno: validarClave.claveUno,
      claveDos: validarClave.claveDos,
      id_rol: validarIdRol.id,
      autorizar: validarAutorizar.boolean,
    });
  } catch (error) {
    // 4. Manejo de errores inesperados
    console.log(`Error interno, campos registro usuario: ` + error);

    // Retorna una respuesta del error inesperado
    return retornarRespuestaFunciones(
      "error",
      "Error, interno campos resgistro usuario",
    );
  }
}
