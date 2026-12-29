/**
 @fileoverview Función utilitaria para validar la identidad de la nomina, sus permisos
 y los parámetros necesarios antes de eliminar (desactivar) una nomina en el sistema.
 @module services/nominas/validarEliminarNomina
*/

import retornarRespuestaFunciones from "@/utils/respuestasValidaciones"; // Utilidad para generar respuestas estandarizadas
import ValidarCampos from "@/services/ValidarCampos"; // Utilidad para validar campos individuales
import obtenerDatosUsuarioToken from "@/services/obtenerDatosUsuarioToken"; // Función para obtener los datos del usuario activo a través del token de autenticación
import prisma from "@/config/prisma";

/**
 Valida la identidad de la nomina, sus permisos y los parámetros requeridos para eliminar
 (desactivar) otra nomina. Verifica que el estado sea booleano y que el ID de la nomina
 objetiva sea válido.
 @async
 @function validarEliminarNomina
 @param {boolean} estado - Estado booleano que indica si se debe eliminar.
 @param {string|number} idNomina - Identificador único de la nomina a eliminar.
 @returns {Promise<Object>} Respuesta estructurada con el resultado de la validación.
*/
export default async function validarEliminarNomina(estado, idNomina) {
  try {
    // 1. Obtener y validar los datos del usuario a través del token.
    const validaciones = await obtenerDatosUsuarioToken();

    // 2. Si el token es inválido, retornar error.
    if (validaciones.status === "error") {
      return retornarRespuestaFunciones(
        validaciones.status,
        validaciones.message,
      );
    }

    // 3. Verificar si el usuario tiene permisos.
    if (validaciones.id_rol !== 1 && validaciones.id_rol !== 2) {
      return retornarRespuestaFunciones(
        "error",
        "Error, usuario no tiene permisos",
      );
    }

    if (!validaciones.id_institucion) {
      return retornarRespuestaFunciones(
        "error",
        "Error, el usuario no pertenece a una institución",
        { id_usuario: validaciones.id_usuario },
      );
    }

    // 4. Validar que el estado proporcionado sea booleano.
    if (estado !== true && estado !== false) {
      return retornarRespuestaFunciones(
        "error",
        "Error, opcion de eliminar invalida",
      );
    }

    // 5. Validar que el ID de la nomina objetivo sea válido.
    const validarIdNomina = ValidarCampos.validarCampoId(idNomina, "nomina");

    // 6. Si el ID es inválido, retornar error.
    if (validarIdNomina.status === "error") {
      return retornarRespuestaFunciones(
        validarIdNomina.status,
        validarIdNomina.message,
      );
    }

    const nominaInstitucion = await prisma.nomina.findFirst({
      where: {
        id: validarIdNomina.id,
        id_institucion: validaciones.id_institucion,
      },
      select: { id: true },
    });

    if (!nominaInstitucion) {
      return retornarRespuestaFunciones(
        "error",
        "Error, la nómina no pertenece a su institución",
        { id_usuario: validaciones.id_usuario },
      );
    }

    // 7. Si todas las validaciones son correctas, se consolidan y retornan los datos validados.
    return retornarRespuestaFunciones("ok", "Validacion correcta", {
      id_usuario: validaciones.id_usuario,
      borrado: true,
      id_nomina: validarIdNomina.id,
      id_institucion: validaciones.id_institucion,
    });
  } catch (error) {
    // 8. Manejo de errores inesperados.
    console.log("Error interno validar eliminar nomina:", error);

    // Retorna una respuesta del error inesperado
    return retornarRespuestaFunciones(
      "error",
      "Error interno validar eliminar nomina",
    );
  }
}
