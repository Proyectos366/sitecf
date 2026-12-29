/**
 @fileoverview Función utilitaria para validar los datos necesarios antes de realizar una operación
 de creación de una nomina en la base de datos. @module services/nominas/validarCrearNomina
*/

import prisma from "@/config/prisma"; // Cliente Prisma para interactuar con la base de datos
import retornarRespuestaFunciones from "@/utils/respuestasValidaciones"; // Utilidad para generar respuestas estandarizadas
import obtenerDatosUsuarioToken from "@/services/obtenerDatosUsuarioToken"; // Función para obtener los datos del usuario activo
import validarCamposCrearNomina from "@/services/nominas/validarCamposCrearNomina"; // Funcion utilitaria para validar los campos del registro

/**
 Valida los campos y la lógica de negocio para crear una nueva nomina.
 @async
 @function validarCrearNomina
 @param {string} nombre - Nombre de la nomina.
 @param {string} descripcion - Descripción de la nomina.
 @param {string} codigo - Código de la nomina.
 @param {string} tipo - Tipo de la nomina.
 @param {string} frecuencia - Frecuencia de la nomina.
 @returns {Promise<Response>} Respuesta estructurada con el resultado de la validación.
*/

export default async function validarCrearNomina(datos) {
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

    // 3. Validar los campos de entrada utilizando la funcion validarCamposCrearNomina
    const validarCampos = validarCamposCrearNomina(datos);

    // 4. Si los campos no son válidos, se retorna un error.
    if (validarCampos.status === "error") {
      return retornarRespuestaFunciones(
        validarCampos.status,
        validarCampos.message,
      );
    }

    if (!validaciones.id_institucion) {
      return retornarRespuestaFunciones(
        "error",
        "Error, el usuario no pertenece a una institución",
        { id_usuario: validaciones.id_usuario },
      );
    }

    // 5. Verificar si el nombre de la nomina ya existe en la base de datos.
    const nombreRepetido = await prisma.nomina.findFirst({
      where: {
        nombre: validarCampos.nombre,
        id_institucion: validaciones.id_institucion,
      },
    });

    // 6. Si se encuentra una nomina con el mismo nombre, se retorna un error.
    if (nombreRepetido) {
      return retornarRespuestaFunciones(
        "error",
        "Error nombre de la nomina en uso",
        {
          id_usuario: validaciones.id_usuario,
        },
      );
    }

    const codigoRepetido = await prisma.nomina.findFirst({
      where: {
        codigo: validarCampos.codigo,
        id_institucion: validaciones.id_institucion,
      },
    });

    if (codigoRepetido) {
      return retornarRespuestaFunciones(
        "error",
        "Error código de la nómina en uso",
        { id_usuario: validaciones.id_usuario },
      );
    }

    // 7. Si todas las validaciones son correctas, se consolidan y retornan los datos para la creación.
    return retornarRespuestaFunciones("ok", "Validacion correcta", {
      id_usuario: validaciones.id_usuario,
      nombre: validarCampos.nombre,
      codigo: validarCampos.codigo,
      descripcion: validarCampos.descripcion,
      tipo: validarCampos.tipo,
      frecuencia: validarCampos.frecuencia,
      activa: validarCampos.activa,
      id_institucion: validaciones.id_institucion,
    });
  } catch (error) {
    // 8. Manejo de errores inesperados.
    console.log(`Error interno validar crear nomina:`, error);

    // Retorna una respuesta del error inesperado
    return retornarRespuestaFunciones(
      "error",
      "Error interno validar crear nomina",
    );
  }
}
