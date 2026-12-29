/**
 @fileoverview Función utilitaria para validar la identidad del usuario antes de realizar una consulta
 de todas las nominas disponibles. @module services/nominas/validarConsultarTodasNominas
*/

import retornarRespuestaFunciones from "@/utils/respuestasValidaciones"; // Utilidad para generar respuestas estandarizadas
import obtenerDatosUsuarioToken from "@/services/obtenerDatosUsuarioToken"; // Función para obtener los datos del usuario activo

/**
 Valida la identidad del usuario que intenta consultar todas las nominas disponibles.
 @async
 @function validarConsultarTodasNominas
 @returns {Promise<Response>} Respuesta estructurada con el resultado de la validación.
*/

export default async function validarConsultarTodasNominas() {
  try {
    // 1. Obtener y validar el correo del usuario a través del token.
    const validaciones = await obtenerDatosUsuarioToken();

    // 2. Si el token es inválido, se retorna un error.
    if (validaciones.status === "error") {
      return retornarRespuestaFunciones(
        validaciones.status,
        validaciones.message,
      );
    }

    if (validaciones.id_rol !== 1 && validaciones.id_rol !== 2) {
      return retornarRespuestaFunciones(
        "error",
        "Error, usuario no tiene permisos",
        { codigo: 403 },
      );
    }

    if (!validaciones.id_institucion) {
      return retornarRespuestaFunciones(
        "error",
        "Error, el usuario no pertenece a una institución",
        { id_usuario: validaciones.id_usuario },
      );
    }

    // 3. Si todas las validaciones son correctas, se consolidan y retornan los datos del usuario.
    return retornarRespuestaFunciones("ok", "Validacion correcta", {
      id_usuario: validaciones.id_usuario,
      correo: validaciones.correo,
      id_institucion: validaciones.id_institucion,
    });
  } catch (error) {
    // 4. Manejo de errores inesperados.
    console.log(`Error interno validar consultar todas las nominas:`, error);

    // Retorna una respuesta del error inesperado
    return retornarRespuestaFunciones(
      "error",
      "Error interno validar consultar todas las nominas",
    );
  }
}
